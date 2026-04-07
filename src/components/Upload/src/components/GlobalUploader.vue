<template>
  <div id="global-uploader" :class="{ 'global-uploader-single': global }">
    <!-- 上传 -->
    <uploader
      ref="uploaderRef"
      class="uploader-app"
      :options="initOptions"
      :file-status-text="fileStatusText"
      :auto-start="false"
      @file-added="onFileAdded"
      @file-success="onFileSuccess"
      @file-progress="onFileProgress"
      @file-removed="onFileRemoved"
      @file-error="onFileError"
    >
      <uploader-unsupport />

      <uploader-btn id="global-uploader-btn" ref="uploadBtnRef" :attrs="{ accept: acceptConfig }"
        >上传文件</uploader-btn
      >

      <div class="uploader-list-container">
        <uploader-list v-show="panelShow">
          <template #default="{ fileList }">
            <div class="file-panel" :class="{ collapse: collapse }">
              <div class="file-title">
                <div class="title">文件列表</div>
                <div class="operate">
                  <a-button class="button" type="link" @click="collapse = !collapse">
                    <template #icon>
                      <Icon
                        :icon="collapse ? 'ri:fullscreen-fill' : 'ri:subtract-fill'"
                        width="18"
                      />
                    </template>
                  </a-button>
                  <a-button class="button" type="link" @click="close">
                    <template #icon>
                      <Icon icon="ri:close-fill" width="20" />
                    </template>
                  </a-button>
                </div>
              </div>

              <ul class="file-list">
                <li v-for="file in fileList" :key="file.id" class="file-item">
                  <uploader-file
                    ref="files"
                    :class="['file_' + file.id, customStatus]"
                    :file="file"
                    :list="true"
                  />
                </li>
                <div v-if="!fileList.length" class="no-file">
                  <Icon icon="ri:file-3-line" width="16" /> 暂无待上传文件
                </div>
              </ul>
            </div>
          </template>
        </uploader-list>
      </div>
    </uploader>
  </div>
</template>

<script>
  /**
   *  全局上传插件，两种调用方式
   *   1. 作为全局页面的组件，使用event bus
   *   调用方法：Bus.emit('openUploader', {params: {}, options: {}})
   *               params: 发送给服务器的额外参数；
   *               options：上传选项，目前支持 target、testChunks、mergeFn、accept
   *
   *   监听函数：Bus.on('fileAdded', fn); 文件选择后的回调
   *           Bus.on('fileSuccess', fn); 文件上传成功的回调，监听后记得释放
   *
   *   2. 作为普通组件在单个页面中调用，使用props
   */
  import { ref, watch, computed, nextTick, onMounted, reactive, onBeforeUnmount } from 'vue';
  import Icon from '@/components/Icon/Icon.vue';
  import { useMessage } from '@/hooks/web/useMessage';
  import { getToken } from '@/utils/auth';
  import { getAppEnvConfig } from '@/utils/env';
  import { ossPartMergeChunkApi } from '@/api/oss/OssFilePartUploadApi';
  import { deleteOssFilePartInfoApi } from '@/api/oss/OssFilePartInfoApi';
  import { ossFileInfoQueryTaskApi } from '@/api/oss/OssFileInfoApi';
  import { ACCEPT_CONFIG } from '@/utils/accept';
  import { generateMD5 } from '@/utils/file/md5';
  import Bus from '@/utils/bus';

  const { createMessage } = useMessage();

  const { VITE_GLOB_UPLOAD_URL } = getAppEnvConfig();

  export default {
    name: 'GlobalUploader',
    components: {
      Icon,
    },
    props: {
      global: {
        type: Boolean,
        default: true,
      },
      // 发送给服务器的额外参数
      params: {
        type: Object,
      },
      options: {
        type: Object,
      },
      //上传时业务参数
      busParams: {
        type: Object,
      },
    },
    emits: ['fileAdded', 'fileSuccess'],

    setup(props, { emit }) {
      const initOptions = {
        target: VITE_GLOB_UPLOAD_URL + '/partUpload/uploader/chunk',
        chunkSize: '2048000',
        fileParameterName: 'file',
        maxChunkRetries: 1,
        // 是否开启服务器分片校验
        testChunks: true,
        //只能选择单个文件
        singleFile: true,
        // 并发上传数，默认 3。
        simultaneousUploads: 2,
        headers: {
          // 需要携带token信息，当然看各项目情况具体定义
          Authorization: getToken(),
        },
        // 服务器分片校验函数，秒传及断点续传基础
        checkChunkUploadedByResponse: function (chunk, message) {
          let skip = false;
          try {
            let objMessage = JSON.parse(message);
            //自定义属性，没想到放哪先放这
            chunk.fileInfo = objMessage;
            skip = (objMessage.uploadedChunks || []).indexOf(chunk.offset + 1) >= 0;
          } catch (e) {
            /* empty */
          }

          return skip;
        },
        processParams: function (params, file, chunk, isTest) {
          if (!params.url) {
            params.url = chunk.fileInfo?.url || null;
          }
          if (!params.fileId) {
            params.fileId = chunk.fileInfo?.id || null;
          }
          if (!params.objectId) {
            params.objectId = chunk.fileInfo?.objectId || null;
          }
          return params;
        },
        query: (file, chunk) => {
          return {
            ...file.params,
          };
        },
        // query: props.params,
      };

      //允许上传文件的格式
      const acceptConfig = ACCEPT_CONFIG.getAll();

      const fileStatusText = {
        success: '上传成功',
        error: '上传失败',
        uploading: '上传中',
        paused: '已暂停',
        waiting: '等待上传',
      };
      const customStatus = ref('');
      const panelShow = ref(false);
      const collapse = ref(false);
      const uploaderRef = ref();
      const uploadBtnRef = ref();
      let mergeFn = ossPartMergeChunkApi;

      const uploader = computed(() => uploaderRef.value?.uploader);

      let intervalId;
      let customParams = {};
      let busParamsObj = {};
      watch(
        () => props.params,
        (data) => {
          if (data) {
            customParams = Object.assign(customParams, data);
          }
        },
      );
      watch(
        () => props.options,
        (data) => {
          if (data) {
            setTimeout(() => {
              customizeOptions(data);
            }, 0);
          }
        },
      );
      watch(
        () => props.busParams,
        (data) => {
          if (data) {
            setTimeout(() => {
              busParamsObj = Object.assign(busParamsObj, data);
            }, 0);
          }
        },
      );

      // 自定义options
      function customizeOptions(opts) {
        // 自定义上传url
        if (opts.target) {
          uploader.value.opts.target = opts.target;
        }
        // 是否可以秒传、断点续传
        if (opts.testChunks !== undefined) {
          uploader.value.opts.testChunks = opts.testChunks;
        }
        // merge 的方法，类型为Function，返回Promise
        if (opts.mergeFn) {
          mergeFn = opts.mergeFn;
        }
        // 自定义文件上传类型
        if (opts.accept) {
          let input = document.querySelector('#global-uploader-btn input');
          input.setAttribute('accept', opts.accept.join());
        }
      }
      async function onFileAdded(file) {
        //文件类别对象
        const fileClassified = ACCEPT_CONFIG.getFileClassified(customParams?.classified);
        const fileSize =
          busParamsObj?.fileSize > 0
            ? busParamsObj.fileSize * 1024 * 1024
            : fileClassified.byteSize;
        const msgSize = busParamsObj?.fileSize > 0 ? busParamsObj.fileSize : fileClassified.size;
        if (file.getSize() > fileSize) {
          createMessage.error(`文件不能超出${msgSize}M`);
          return false;
        }

        const fileType = file.file.type;
        customParams.contentType = fileType;
        const dimensions = await getImageDimensions(file);
        customParams.width = dimensions?.width;
        customParams.height = dimensions?.height;

        //全景图 2:1
        if (customParams?.classified === 'panorama') {
          if (dimensions?.width / dimensions?.height != 2) {
            createMessage.error(`请上传2:1的全景图`);
            return false;
          }
        }

        panelShow.value = true;
        trigger('fileAdded');

        // 将额外的参数赋值到每个文件上，以不同文件使用不同params的需求
        file.params = customParams;

        // 计算MD5
        const md5 = await computeMD5(file);
        startUpload(file, md5);
      }
      function getImageDimensions(file) {
        const fileType = file.file.type;
        if (!fileType.startsWith('image/')) {
          return;
        }
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              resolve({ width: img.width, height: img.height });
            };
            img.onerror = () => {
              reject(new Error('无法加载图片'));
            };
            img.src = e.target.result;
          };
          reader.onerror = reject;
          reader.readAsDataURL(file.file);
        });
      }
      function computeMD5(file) {
        // 文件状态设为"计算MD5"
        statusSet(file.id, 'md5');
        // 暂停文件
        file.pause();
        // 计算MD5时隐藏”开始“按钮
        // nextTick(() => {
        //   console.log(file.id);
        //   document.querySelector(`.file_${file.id} .uploader-file-resume`).style.display = 'none';
        // });
        // 开始计算MD5
        return new Promise((resolve, reject) => {
          generateMD5(file, {
            onProgress(currentChunk, chunks) {
              // 实时展示MD5的计算进度
              nextTick(() => {
                const md5ProgressText =
                  '校验MD5 ' + ((currentChunk / chunks) * 100).toFixed(0) + '%';
                const customStatusDom = document.querySelector(`.custom-status-${file.id}`);
                if (customStatusDom) {
                  customStatusDom.innerText = md5ProgressText;
                }
              });
            },
            onSuccess(md5) {
              statusRemove(file.id);
              resolve(md5);
            },
            onError() {
              error(`文件${file.name}读取出错，请检查该文件`);
              file.cancel();
              statusRemove(file.id);
              reject();
            },
          });
        });
      }
      // md5计算完毕，开始上传
      function startUpload(file, md5) {
        file.uniqueIdentifier = md5;
        file.resume();
      }
      function onFileSuccess(rootFile, file, response, chunk) {
        statusSet(file.id, 'merging');

        chunk.fileInfo.totalChunks = file.chunks.length;
        chunk.fileInfo.totalSize = file.size;

        mergeFn({
          ...chunk.fileInfo,
          classified: customParams.classified,
          fileCategoryId: customParams.fileCategoryId,
        })
          .then(async (responseData) => {
            statusRemove(file.id);
            if (responseData.code === 200) {
              if ('panorama' === customParams?.classified?.toLowerCase()) {
                statusSet(file.id, 'makeIn');
                await queryTaskRequest(responseData.data, file.id);
              } else {
                // 文件合并成功
                trigger('fileSuccess');
                statusRemove(file.id);
              }
            } else {
              createMessage.error('上传异常');
              statusSet(file.id, 'failed');
            }
          })
          .catch(function (error) {
            console.log('合并后捕获的未知异常：' + error);
            statusSet(file.id, 'failed');
          });
      }

      /**
       * 查询制作任务
       */
      async function queryTaskRequest(id, fileId) {
        let requestCount = 0;
        const requestFunction = async () => {
          try {
            const result = await ossFileInfoQueryTaskApi(id);
            if (result) {
              statusSet(fileId, 'makeComplete');
              // 成功则停止循环请求
              clearInterval(intervalId);
              createMessage.success('制作完成');
              close();
              // 文件合并成功
              trigger('fileSuccess');
              statusRemove(fileId);
              return result;
            }
            requestCount++;
            if (requestCount === 100) {
              statusSet(fileId, 'timeout');
              clearInterval(intervalId);
              createMessage.success('制作超时,请刷新重试');
              return;
            }
          } catch (error) {
            console.error('请求出错', error);
          }
        };
        // 固定 x 秒间隔请求
        intervalId = setInterval(requestFunction, 5000);
      }

      async function onFileRemoved(file) {
        file.pause();
        if (intervalId) {
          clearInterval(intervalId);
        }
        setTimeout(() => {
          if (file.chunks.length > 0) {
            const uploadId = file.chunks[0]?.fileInfo?.uploadId;
            if (uploadId) {
              deleteOssFilePartInfoApi(uploadId);
            }
          }
        }, 3000);
      }

      function onFileProgress(rootFile, file, chunk) {
        // console.log(
        //   `上传中 ${file.name}，chunk：${chunk.startByte / 1024 / 1024} ~ ${
        //     chunk.endByte / 1024 / 1024
        //   }`,
        // );
      }
      function onFileError(rootFile, file, response, chunk) {
        error(response);
      }
      function close() {
        uploader.value.cancel();
        panelShow.value = false;
      }
      /**
       * 新增的自定义的状态: 'md5'、'merging'、'transcoding'、'failed'
       * @param id
       * @param status
       */
      function statusSet(id, status) {
        const statusMap = {
          md5: {
            text: '校验MD5',
            bgc: '#fff',
          },
          merging: {
            text: '合并中',
            bgc: '#e2eeff',
          },
          mergingFailed: {
            text: '合并异常',
            bgc: '#e2eeff',
          },
          transcoding: {
            text: '转码中',
            bgc: '#e2eeff',
          },
          failed: {
            text: '上传失败',
            bgc: '#e2eeff',
          },
          makeIn: {
            text: '制作中',
            bgc: '#e2eeff',
          },
          makeComplete: {
            text: '制作完成',
            bgc: '#e2eeff',
            color: 'green',
          },
          timeout: {
            text: '制作超时',
            bgc: '#e2eeff',
            color: 'green',
          },
        };

        customStatus.value = status;
        nextTick(() => {
          const statusTag = document.createElement('p');
          statusTag.className = `custom-status-${id} custom-status`;
          statusTag.innerText = statusMap[status].text;
          statusTag.style.backgroundColor = statusMap[status].bgc;
          // statusTag.style.color = statusMap[status].color;

          const statusWrap = document.querySelector(`.file_${id} .uploader-file-status`);
          if (statusWrap) {
            statusWrap.appendChild(statusTag);
          }
        });
      }
      function statusRemove(id) {
        customStatus.value = '';
        nextTick(() => {
          const statusTag = document.querySelector(`.custom-status-${id}`);
          if (statusTag) {
            statusTag.remove();
          }
        });
      }
      function trigger(e) {
        Bus.emit(e);
        emit(e);
      }
      function error(msg) {
        createMessage.error('上传失败');
      }

      onMounted(() => {
        Bus.on('openUploader', ({ params = {}, options = {}, busParams = {} }) => {
          customParams = params;
          busParamsObj = busParams;

          customizeOptions(options);

          if (uploadBtnRef.value) {
            uploadBtnRef.value.$el.click();
          }
        });
      });
      onBeforeUnmount(() => {
        if (intervalId) {
          clearInterval(intervalId);
        }
      });

      return {
        initOptions,
        fileStatusText,
        acceptConfig,
        customStatus,
        panelShow,
        collapse,
        uploaderRef,
        uploadBtnRef,
        onFileAdded,
        onFileSuccess,
        onFileProgress,
        onFileRemoved,
        onFileError,
        close,
      };
    },
  };
</script>

<style lang="scss">
  #global-uploader {
    &:not(.global-uploader-single) {
      position: fixed;
      z-index: 20;
      right: 15px;
      bottom: 15px;
      box-sizing: border-box;
    }

    .uploader-app {
      width: 520px;
    }

    .uploader-list-container {
      position: fixed;
      z-index: 20;
      right: 15px;
      bottom: 15px;
      box-sizing: border-box;
    }

    .file-panel {
      background-color: #fff;
      border: 1px solid #e2e2e2;
      border-radius: 7px 7px 0 0;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);

      .file-title {
        display: flex;
        height: 40px;
        line-height: 40px;
        padding: 0 15px;
        border-bottom: 1px solid #ddd;

        .operate {
          flex: 1;
          text-align: right;

          .button {
            + .button {
              margin-left: 8px;
            }
          }
        }
      }

      .file-list {
        position: relative;
        height: 240px;
        overflow-x: hidden;
        overflow-y: auto;
        background-color: #fff;
        transition: all 0.3s;

        .file-item {
          background-color: #fff;
        }
      }

      &.collapse {
        .file-title {
          background-color: #e7ecf2;
        }
        .file-list {
          height: 0;
        }
      }
    }

    .no-file {
      position: absolute;
      top: 45%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #999;

      svg {
        vertical-align: text-bottom;
      }
    }

    .uploader-file {
      &.md5 {
        .uploader-file-resume {
          display: none;
        }
      }
    }

    .uploader-file-icon {
      &:before {
        content: '' !important;
      }

      &[icon='image'] {
        background: url(@/assets/images/fileTYpe/image-icon.png);
      }
      &[icon='audio'] {
        background: url(@/assets/images/fileTYpe/audio-icon.png);
        background-size: contain;
      }
      &[icon='video'] {
        background: url(@/assets/images/fileTYpe//video-icon.png);
      }
      &[icon='document'] {
        background: url(@/assets/images/fileTYpe/text-icon.png);
      }
      &[icon='unknown'] {
        background: url(@/assets/images/fileTYpe//zip.png) no-repeat center;
        background-size: contain;
      }
    }

    .uploader-file-actions > span {
      margin-right: 6px;
    }

    .custom-status {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
    }
  }

  /* 隐藏上传按钮 */
  #global-uploader-btn {
    position: absolute;
    clip: rect(0, 0, 0, 0);
    background-color: #0960bd;
    color: #fff;
    border-radius: 6px;
    border: 1px solid #0960bd;
    height: 32px;
  }

  .global-uploader-single {
    #global-uploader-btn {
      position: relative;
    }
  }
</style>
