<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!--    新增按钮    -->
        <a-button
          v-if="hasPermission('OssFileCategory:superAdmin:insert')"
          type="primary"
          @click="handleInsert(true)"
        >
          超级租户新增
        </a-button>
        <a-button
          v-if="hasPermission('OssFileCategory:create')"
          type="primary"
          @click="handleInsert(false)"
        >
          新增
        </a-button>
      </template>
      <template #action="{ record }">
        <!--   每行最右侧一列的工具栏   -->
        <TableAction
          :actions="[
            {
              tooltip: '详情',
              ifShow: hasPermission('OssFileCategory:retrieve'),
              icon: 'ant-design:eye-outlined',
              onClick: handleRetrieveDetail.bind(null, record),
            },
            {
              tooltip: '编辑',
              ifShow: hasPermission('OssFileCategory:update'),
              icon: 'clarity:note-edit-line',
              onClick: handleUpdate.bind(null, record, false),
            },
            {
              tooltip: '删除',
              ifShow: hasPermission('OssFileCategory:delete'),
              icon: 'ant-design:delete-outlined',
              color: 'error',
              popConfirm: {
                title: '是否确认删除',
                confirm: handleDelete.bind(null, record),
              },
            },
          ]"
        />
      </template>
    </BasicTable>
    <!--  详情侧边抽屉  -->
    <OssFileCategoryDetailDrawer @register="registerDetailDrawer" />
    <!--  编辑侧边抽屉  -->
    <OssFileCategoryUpdateDrawer @register="registerUpdateDrawer" @success="handleSuccess" />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { useDrawer } from '@/components/Drawer';
  import { hasPermission } from '@/utils/auth';
  import { columns, queryFormSchema } from './data';
  import { deleteOssFileCategoryApi, listOssFileCategoryApi } from '@/api/oss/OssFileCategoryApi';
  import OssFileCategoryDetailDrawer from './detail-drawer.vue';
  import OssFileCategoryUpdateDrawer from './update-drawer.vue';

  // 查看详情
  const [registerDetailDrawer, { openDrawer: openDetailDrawer }] = useDrawer();
  // 新增/编辑
  const [registerUpdateDrawer, { openDrawer: openUpdateDrawer }] = useDrawer();
  const [registerTable, { reload }] = useTable({
    title: '文件分类',
    api: listOssFileCategoryApi,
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
  function handleInsert(isSuperBtn: boolean) {
    openUpdateDrawer(true, {
      isUpdateView: false,
      isSuperBtn: isSuperBtn,
    });
  }

  /**
   * 单击编辑按钮事件
   */
  function handleUpdate(record: Recordable, isSuperBtn: boolean) {
    openUpdateDrawer(true, {
      record,
      isUpdateView: true,
      isSuperBtn: isSuperBtn,
    });
  }

  /**
   * 单击删除按钮事件
   */
  async function handleDelete(record: Recordable) {
    await deleteOssFileCategoryApi([record.id]);
    await reload();
  }

  /**
   * 编辑成功后事件
   */
  function handleSuccess() {
    reload();
  }
</script>
