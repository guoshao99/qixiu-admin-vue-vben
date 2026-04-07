<template>
  <BasicModal
    v-bind="$attrs"
    @register="register"
    width="60%"
    :title="categoryType == 'SYSTEM' ? '系统素材库' : '用户素材库'"
    :centered="true"
    :destroyOnClose="true"
    :maskClosable="false"
    @ok="handleSceneSelectRows"
    :defaultFullscreen="false"
    :canFullscreen="false"
  >
    <div class="container">
      <div class="left-pane">
        <!-- 左侧内容 -->
        <button
          v-if="categoryType == 'USER'"
          @click.stop="showCategoryModal"
          style="width: 80%"
          class="flex items-center justify-center rounded outline-none focus:outline-none mx-20 text-white bg-blue hover:bg-blue-active h-35 text-base"
          >新增分类</button
        >
        <div class="pl-20 category-div" style="width: 220px">
          <div class="pt-20 pb-20 pr-20">
            <div
              v-if="categoryType == 'USER'"
              @click.stop="handleCategoryClick(-1)"
              :class="categoryIndex == -1 ? 'bg-blue text-white' : ''"
              class="flex h-40 cursor-pointer items-center rounded px-10"
              >全部 <img :src="getImageUrl('right_arrow.png')" class="Icon-dCXBMr bFdKfA ml-auto"
            /></div>
            <div
              @click.stop="handleCategoryClick(index)"
              v-for="(item, index) in ossFileCategorys"
              :key="index"
              :class="categoryIndex == index ? 'bg-blue text-white' : ''"
              class="flex h-40 cursor-pointer items-center rounded px-10"
              >{{ item.categoryName }}
              <img
                v-if="
                  categoryType === 'ALL' && item.categoryType === 'SYSTEM' && categoryIndex == index
                "
                :src="getImageUrl('right_arrow_green.png')"
                class="Icon-dCXBMr bFdKfA ml-auto"
              />
              <img
                v-else
                :src="getImageUrl('right_arrow.png')"
                class="Icon-dCXBMr bFdKfA ml-auto"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="right-pane mr-15 ml-15">
        <!-- 右侧内容 -->
        <BasicTable
          @register="registerTable"
          rowKey="id"
          ref="tableSceneRef"
          :rowSelection="rowSelection"
        >
          <template #toolbar>
            <!--    上传-两个上传组件，一个是分片上传一个是普通组件    -->
            <div
              class="global-upload-container"
              v-if="
                uploadParams.classified === FileClassified.PANORAMA ||
                uploadParams.classified === FileClassified.VIDEO
              "
            >
              <GlobalUploader
                :params="{
                  classified: uploadParams.classified,
                  fileCategoryId: uploadParams.fileCategoryId || '',
                }"
                :options="{ accept: fileAccept }"
                @file-success="uploadSuccess"
              />
            </div>
            <div v-else>
              <UploadFile
                v-if="categoryType == 'USER' || categoryType == 'ALL'"
                btnTitle="上传文件"
                :accept="fileAccept"
                :api="uploadApi"
                :maxSize="maxSize"
                :uploadParams="uploadParams"
                :multiple="rowSelection.type === RowSelectType.CHECKBOX"
                :maxNumber="rowSelection.type === RowSelectType.CHECKBOX ? 9 : 1"
                @success="uploadSuccess"
              />
            </div>
          </template>
          <template #bodyCell="{ record, column }">
            <!-- 自定义显示模板 -->
            <div v-if="column.dataIndex === 'originalFilename'">
              <Image
                :width="40"
                :src="record.thUrl || record.url"
                v-if="record.contentType == 'image'"
              />
              <Image
                :width="40"
                :src="getImageUrl('mp3.png')"
                v-else-if="record.contentType == 'audio'"
              />
              <span class="ml-15">{{ record.originalFilename }}</span>
            </div>
          </template>
        </BasicTable>
      </div>
    </div>
    <Modal
      title="新增分类"
      v-model:open="categoryOpenModalStatus"
      :centered="true"
      :destroyOnClose="true"
      :maskClosable="false"
      @ok="handleOkOrCancelCategory(true)"
      @cancel="handleOkOrCancelCategory(false)"
      :z-index="modalZindex"
    >
      <div class="modalParts__Content-jilZIC gCyZNG">
        <div class="flex h-full items-center">
          <div class="relative flex items-center h-40 w-full">
            <Input
              v-model:value="categoryForm.categoryName"
              allowClear
              maxlength="15"
              showCount
              class="group-input w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black"
              placeholder="请输入分类名称"
            />
            <Input type="hidden" v-model:value="categoryForm.id" placeholder="请输入分类名称ID" />
          </div>
        </div>
      </div>
    </Modal>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, h, reactive } from 'vue';
  import { BasicModal, useModalInner, useModal } from '/@/components/Modal';
  import { Modal, Input, Image } from 'ant-design-vue';
  import { columnsMate, queryFormSchemaMate } from '@/views/oss/OssFileInfo/data.ts';
  import { BasicTable, useTable } from '@/components/Table';
  import { UploadFile, GlobalUploader } from '@/components/Upload';
  import { uploadApi } from '@/api/sys/upload';
  import {
    insertCategoryOssFileCategoryApi,
    listAllOssFileCategoryApi,
  } from '@/api/oss/OssFileCategoryApi';
  import { fileListOssFileInfoApi } from '@/api/oss/OssFileInfoApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { FileClassified, RowSelectType } from '@/modules/pano/enum/panoramaEnum';

  const { createMessage } = useMessage();
  //文件格式
  const fileAccept = ref(['.jpg', '.jpeg', '.png', '.gif', '.mp3', '.mp4', '.doc', '.pdf']);

  const maxSize = ref(40);

  //获取本地图片
  function getImageUrl(url: string) {
    if (url.startsWith('http') || url.startsWith('https')) {
      return url;
    }
    const path = new URL(`../../assets/images/pano/design/${url}`, import.meta.url);
    return path.href;
  }

  const emit = defineEmits(['success', 'register']);
  const modalZindex = 1031;
  const categoryOpenModalStatus = ref(false);
  const ossFileCategorys = ref([]);
  const categoryIndex = ref(-1);
  //默认USER 数据，可传入SYSTEM查询系统数据
  const categoryType = ref('USER');
  const categoryForm = ref({});
  //表格默认多选，可传入rowType = radio 修改为单选
  const rowSelection = reactive({ type: 'checkbox' });
  const tableSearchInfo = ref({
    classified: '',
  });
  const queryClassified = ref('');
  //文件上传参数
  const uploadParams = reactive({
    fileCategoryId: null,
    classified: null,
  });

  const [registerTable, { reload, getSelectRows }] = useTable({
    title: '素材列表',
    //dataSource: data,
    api: fileListOssFileInfoApi,
    columns: columnsMate,
    formConfig: {
      /*
      列表查询条件
       */
      // 输入框左侧标题的宽度
      labelWidth: 100,
      // 查询条件配置
      schemas: queryFormSchemaMate,
    },
    //额外的请求参数
    searchInfo: tableSearchInfo.value,
    useSearchForm: true,
    showTableSetting: false,
    bordered: true,
    showIndexColumn: false,
  });

  //数据初始化
  const [register, { closeModal, setModalProps }] = useModalInner(
    async (data: {
      data: {
        rowSelectType: string;
        queryClassified: string | null;
        categoryType: string;
        maxSize: number;
      };
    }) => {
      console.log(data.data);

      if (data.data.rowSelectType) {
        rowSelection.type = data.data.rowSelectType;
      }
      //文件搜索参数
      tableSearchInfo.value.classified = data.data.queryClassified;
      queryClassified.value = data.data.queryClassified;
      //文件分类搜索参数
      categoryType.value = data.data.categoryType || categoryType.value;
      uploadParams.classified = data.data.queryClassified;
      categoryIndex.value = categoryType.value == 'USER' ? -1 : 0;
      if (data.data.maxSize) {
        maxSize.value = data.data.maxSize;
      } else {
        switch (data.data.queryClassified) {
          case FileClassified.IMAGE:
            maxSize.value = 2;
            break;
          case FileClassified.PANORAMA:
            maxSize.value = 150;
            break;
          case FileClassified.AUDIO:
            maxSize.value = 20;
            break;
          case FileClassified.VIDEO:
            maxSize.value = 60;
            break;
          default:
            maxSize.value = 5;
            break;
        }
      }

      // 主键ID
      await initData();
      updateFileAccept();
    },
  );

  //初始化数据
  async function initData() {
    listAllOssFileCategoryApi(categoryType.value).then((result) => {
      ossFileCategorys.value = result;
    });
  }

  /**
   * 修改可上传的文件格式
   */
  function updateFileAccept() {
    let classified = uploadParams.classified;
    if (classified == 'image') {
      fileAccept.value = ['.jpg', '.jpeg', '.png', '.gif'];
    } else if (classified == 'panorama') {
      fileAccept.value = ['.jpg', '.jpeg'];
    } else if (classified == 'audio') {
      fileAccept.value = ['.mp3'];
    } else if (classified == 'video') {
      fileAccept.value = ['.mp4'];
    }
  }
  /**
   * 显示新增分类模态框
   */
  function showCategoryModal() {
    categoryOpenModalStatus.value = true;
  }

  /**
   * 新增分类确定或取消
   */
  function handleOkOrCancelCategory(flag: boolean) {
    if (flag) {
      categoryForm.value.categoryType = categoryType.value;
      insertCategoryOssFileCategoryApi(categoryForm.value).then((ofc) => {
        createMessage.success('新增成功');
        listAllOssFileCategoryApi(categoryType.value).then((result) => {
          ossFileCategorys.value = result;
        });
      });
    }
    categoryOpenModalStatus.value = false;
    categoryForm.value = {};
  }

  /**
   * 文件分类点击事件
   */
  function handleCategoryClick(index: number) {
    categoryIndex.value = index;
    if (index > -1) {
      let categoryId = ossFileCategorys.value[index].id;
      tableSearchInfo.value.fileCategoryId = index > -1 ? categoryId : null;
      uploadParams.fileCategoryId = categoryId;
    } else {
      tableSearchInfo.value.fileCategoryId = null;
      uploadParams.fileCategoryId = null;
    }
    //查询分类文件
    reload();
  }

  /**
   * 文件上传成功
   */
  function uploadSuccess() {
    reload();
  }

  /**
   * 确定场景选择
   */
  function handleSceneSelectRows() {
    const selRecords = getSelectRows();
    if (selRecords.length < 1) {
      createMessage.error('请选择一条数据');
      return;
    }
    emit('success', selRecords);
    closeModal();
  }
</script>
<style scoped>
  @import './index.scss';
</style>
@/modules/pano/enum/panoramaEnum