<template>
  <div class="upload-modal-toolbar">
    <Alert :message="getHelpText" type="info" banner class="upload-modal-toolbar__text" />

    <Upload
      @change="handleChange"
      :accept="getStringAccept"
      :multiple="multiple"
      :before-upload="beforeUpload"
      :show-upload-list="false"
      class="upload-modal-toolbar__btn"
    >
      <a-button type="primary">
        <template #icon>
          <CloudUploadOutlined />
        </template>
        {{ btnTitle || t('component.upload.choose') }}
      </a-button>
    </Upload>
    <Loading :loading="compState.loading" :absolute="compState.absolute" :tip="compState.tip" />
  </div>
</template>
<script lang="ts" setup>
  import { toRefs, PropType, reactive } from 'vue';
  import { CloudUploadOutlined } from '@ant-design/icons-vue';
  import { Upload, Alert } from 'ant-design-vue';
  // hooks
  import { useUploadType } from '../hooks/useUpload';
  import { useMessage } from '@/hooks/web/useMessage';
  //   types
  import { FileItem, UploadResultStatus } from '../types/typing';
  import { basicProps } from '../props';
  // utils
  import { isFunction } from '@/utils/is';
  import { warn } from '@/utils/log';
  import { useI18n } from '@/hooks/web/useI18n';
  import { Loading } from '@/components/Loading';

  const props = defineProps({
    ...basicProps,
    previewFileList: {
      type: Array as PropType<string[]>,
      default: () => [],
    },
  });
  const emit = defineEmits(['success']);

  const { accept, helpText, maxNumber, maxSize } = toRefs(props);

  const { t } = useI18n();

  const compState = reactive({
    absolute: true,
    loading: false,
    tip: '上传中...',
  });

  const { getStringAccept, getHelpText } = useUploadType({
    acceptRef: accept,
    helpTextRef: helpText,
    maxNumberRef: maxNumber,
    maxSizeRef: maxSize,
  });

  const { createMessage } = useMessage();

  // 上传前校验
  function beforeUpload(file: File) {
    const { maxSize } = props;
    // 设置最大值，则判断
    if (maxSize && file.size / 1024 / 1024 >= maxSize) {
      createMessage.error(t('component.upload.maxSizeMultiple', [maxSize]));
      return false;
    }

    return false;
  }

  async function handleChange(item: FileItem) {
    const { api } = props;
    if (!api || !isFunction(api)) {
      return warn('upload api must exist and be a function');
    }
    try {
      compState.loading = true;
      item.status = UploadResultStatus.UPLOADING;
      const ret = await props.api?.(
        {
          data: {
            ...(props.uploadParams || {}),
            ...(props.data || {}),
          },
          file: item.file,
          name: props.name,
          filename: props.filename,
        },
        function onUploadProgress(progressEvent: ProgressEvent) {
          const complete = ((progressEvent.loaded / progressEvent.total) * 100) | 0;
          item.percent = complete;
        },
      );
      const { data } = ret;
      item.status = UploadResultStatus.SUCCESS;
      item.response = data;
      if (data.code == 200) {
        createMessage.success('上传成功');
        emit('success', item.response);
      } else {
        createMessage.error('上传失败');
      }
      compState.loading = false;
    } catch (e) {
      console.log(e);
      item.status = UploadResultStatus.ERROR;
      compState.loading = false;
      createMessage.error('上传文件异常');
    }
  }
</script>
<style lang="less">
  .upload-modal {
    .ant-upload-list {
      display: none;
    }

    .ant-table-wrapper .ant-spin-nested-loading {
      padding: 0;
    }

    &-toolbar {
      display: flex;
      align-items: center;
      margin-bottom: 8px;

      &__btn {
        flex: 1;
        margin-left: 8px;
        text-align: right;
      }
    }
  }
</style>
