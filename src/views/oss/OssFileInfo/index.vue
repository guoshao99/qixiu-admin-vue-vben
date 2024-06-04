<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!--    不允许新增    -->
        <!--    新增按钮    -->
        <!-- <a-button v-if="hasPermission('OssFileInfo:create')" type="primary" >
          上传
        </a-button> -->
        <UploadFile
          btnTitle="上传文件"
          :api="uploadApi"
          :maxSize="10"
          v-if="hasPermission('OssFileInfo:create')"
          @success="uploadSuccess"
        />
      </template>
      <template #action="{ record }">
        <!--   每行最右侧一列的工具栏   -->
        <TableAction
          :actions="[
            {
              tooltip: '详情',
              ifShow: hasPermission('OssFileInfo:retrieve'),
              icon: 'ant-design:eye-outlined',
              onClick: handleRetrieveDetail.bind(null, record),
            },
            // 不允许编辑
            {
              tooltip: '编辑',
              ifShow: hasPermission('OssFileInfo:update'),
              icon: 'clarity:note-edit-line',
              onClick: handleUpdate.bind(null, record),
            },
            {
              tooltip: '删除',
              ifShow: hasPermission('OssFileInfo:delete'),
              icon: 'ant-design:delete-outlined',
              color: 'error',
              popConfirm: {
                title: '是否确认删除',
                confirm: handleDelete.bind(null, record),
              },
            },
            {
              tooltip: '下载',
              ifShow: hasPermission('OssFileInfo:retrieve'),
              icon: 'ant-design:download-outlined',
              onClick: handleDownload.bind(null, record),
            },
          ]"
        />
      </template>
    </BasicTable>
    <!--  详情侧边抽屉  -->
    <OssFileInfoDetailDrawer @register="registerDetailDrawer" />
    <!--  编辑侧边抽屉  -->
    <OssFileInfoUpdateDrawer @register="registerUpdateDrawer" @success="handleSuccess" />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { UploadFile } from '@/components/Upload';
  import { uploadApi } from '@/api/sys/upload';
  import { useDrawer } from '@/components/Drawer';
  import { hasPermission } from '@/utils/auth';
  import { columns, queryFormSchema } from './data';
  import {
    deleteOssFileInfoApi,
    downloadOssFileApi,
    listOssFileInfoApi,
  } from '@/api/oss/OssFileInfoApi';
  import OssFileInfoDetailDrawer from './detail-drawer.vue';
  import OssFileInfoUpdateDrawer from './update-drawer.vue';

  // 查看详情
  const [registerDetailDrawer, { openDrawer: openDetailDrawer }] = useDrawer();
  const [registerUpdateDrawer, { openDrawer: openUpdateDrawer }] = useDrawer();
  const [registerTable, { reload }] = useTable({
    title: '上传文件信息',
    api: listOssFileInfoApi,
    columns,
    formConfig: {
      /*
    列表查询条件
     */
      // 输入框左侧标题的宽度
      labelWidth: 100,
      // 查询条件配置
      schemas: queryFormSchema,
    },
    useSearchForm: true,
    showTableSetting: true,
    bordered: true,
    showIndexColumn: false,
    actionColumn: {
      width: 80,
      title: '操作',
      dataIndex: 'action',
      slots: { customRender: 'action' },
      fixed: undefined,
    },
  });

  /**
   * 单击详情按钮事件
   */
  function handleRetrieveDetail(record: Recordable) {
    openDetailDrawer(true, { record });
  }

  /**
   * 单击新增按钮事件
   */
  function handleInsert() {
    openUpdateDrawer(true, {
      isUpdateView: false,
    });
  }

  /**
   * 文件上传成功事件
   */
  function uploadSuccess(data) {
    reload();
  }

  /**
   * 编辑成功后事件
   */
  function handleSuccess() {
    reload();
  }

  /**
   * 单击编辑按钮事件
   */
  function handleUpdate(record: Recordable) {
    openUpdateDrawer(true, {
      record,
      isUpdateView: true,
    });
  }

  /**
   * 单击删除按钮事件
   */
  async function handleDelete(record: Recordable) {
    await deleteOssFileInfoApi([record.id]);
    await reload();
  }

  /**
   * 单击下载按钮事件
   */
  function handleDownload(record: Recordable) {
    downloadOssFileApi(record.id);
  }
</script>
