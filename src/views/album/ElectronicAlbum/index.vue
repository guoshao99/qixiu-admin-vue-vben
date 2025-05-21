<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!--    新增按钮    -->
        <a-button
          v-if="hasPermission('ElectronicAlbum:create')"
          type="primary"
          @click="handleInsert"
        >
          新增
        </a-button>
      </template>
      <template #action="{ record }">
        <!--   每行最右侧一列的工具栏   -->
        <TableAction
          :actions="[
            {
              tooltip: '预览',
              ifShow: hasPermission('ElectronicAlbum:retrieve'),
              icon: 'ant-design:eye-outlined',
              onClick: handlePreview.bind(null, record),
            },
            {
              tooltip: '编辑',
              ifShow: hasPermission('ElectronicAlbum:update'),
              icon: 'clarity:note-edit-line',
              onClick: handleUpdate.bind(null, record),
            },
            {
              tooltip: '删除',
              ifShow: hasPermission('ElectronicAlbum:delete'),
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
    <ElectronicAlbumDetailDrawer @register="registerDetailDrawer" />
    <!--  编辑侧边抽屉  -->
    <ElectronicAlbumUpdateDrawer
      v-if="showModal"
      :show="showModal"
      :recordId="recordId"
      @success="handleSuccess"
      @cancel="handleCancel"
    />
  </div>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { useDrawer } from '@/components/Drawer';
  import { hasPermission } from '@/utils/auth';
  import { columns, queryFormSchema } from './data';
  import { deleteElectronicAlbumApi, listElectronicAlbumApi } from '@/api/album/ElectronicAlbumApi';
  import ElectronicAlbumDetailDrawer from './detail-drawer.vue';
  import ElectronicAlbumUpdateDrawer from './update-drawer.vue';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { DictUnderline } from '@/modules/pano/enum/panoramaEnum';

  // 查看详情
  const [registerDetailDrawer, { openDrawer: openDetailDrawer }] = useDrawer();
  // 新增/编辑
  const [registerUpdateDrawer, { openDrawer: openUpdateDrawer }] = useDrawer();
  const [registerTable, { reload }] = useTable({
    title: '电子画册',
    api: listElectronicAlbumApi,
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

  const recordId = ref(null);
  const showModal = ref(false);

  /**
   * 单击预览按钮事件
   */
  async function handlePreview(record: Recordable) {
    let viewLink = null;
    let siteDomain = null;
    const dictList = await listByUnderCaseKeySysDataDictApi([
      DictUnderline.electron_album,
      DictUnderline.site_domain,
    ]);
    dictList.forEach((item) => {
      if (item.underCaseKey === 'electron_album') {
        viewLink = item.value.replace('{recordId}', record.id);
      }
      if (item.underCaseKey === 'site_domain') {
        siteDomain = item.value;
      }
    });
    viewLink = siteDomain + viewLink;
    window.open(viewLink, '_blank');
  }

  /**
   * 单击新增按钮事件
   */
  function handleInsert() {
    showModal.value = true;
  }

  /**
   * 单击编辑按钮事件
   */
  function handleUpdate(record: Recordable) {
    recordId.value = record.id;
    showModal.value = true;
  }

  /**
   * 单击删除按钮事件
   */
  async function handleDelete(record: Recordable) {
    await deleteElectronicAlbumApi([record.id]);
    await reload();
  }

  /**
   * 编辑成功后事件
   */
  function handleSuccess() {
    showModal.value = false;
    recordId.value = null;
    reload();
  }

  function handleCancel() {
    showModal.value = false;
    recordId.value = null;
  }
</script>
@/modules/pano/enum/panoramaEnum