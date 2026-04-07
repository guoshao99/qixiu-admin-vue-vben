<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!--    新增按钮    -->
        <!-- <a-button
          v-if="hasPermission('VrPanorama:create')"
          type="primary"
          @click="handlePanoDesign"
        >
          设计
        </a-button> -->
        <!--    新增按钮    -->
        <a-button v-if="hasPermission('VrPanorama:create')" type="primary" @click="handleInsert">
          新增
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'categoryId'">
          {{ getCategoryName(record.categoryId) }}
        </template>
      </template>
      <template #action="{ record }">
        <!--   每行最右侧一列的工具栏   -->
        <TableAction
          :actions="[
            {
              tooltip: '预览',
              ifShow: hasPermission('VrPanorama:retrieve'),
              icon: 'ant-design:eye-outlined',
              onClick: handleRetrieveView.bind(null, record),
            },
            {
              tooltip: record.siftWork ? '取消精选' : '设为精选',
              ifShow: hasPermission('VrPanorama:siftWork'),
              icon: 'ant-design:setting-outlined',
              onClick: handleSiftWork.bind(null, record),
            },
            {
              tooltip: '编辑',
              ifShow: hasPermission('VrPanorama:update'),
              icon: 'clarity:note-edit-line',
              onClick: handleUpdate.bind(null, record),
            },
            {
              tooltip: '设计',
              ifShow: hasPermission('VrPanorama:update'),
              icon: 'ant-design:ant-design-outlined',
              onClick: handlePanoDesign.bind(null, record),
            },
            {
              tooltip: '删除',
              ifShow: hasPermission('VrPanorama:delete'),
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
    <VrPanoramaDetailDrawer @register="registerDetailDrawer" />
    <!--  编辑侧边抽屉  -->
    <VrPanoramaUpdateDrawer @register="registerUpdateDrawer" @success="handleSuccess" />
    <!--  全景设计  -->
    <VrPanoDesign @register="registerDesign" @success="handleSuccess" />
  </div>
</template>
<script lang="ts" setup>
  import { h, onMounted, ref } from 'vue';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { useDrawer } from '@/components/Drawer';
  // 设计弹窗
  import { useModal } from '@/components/Modal';
  import { hasPermission } from '@/utils/auth';
  import { columns, queryFormSchema } from './data';
  import {
    deleteVrPanoramaApi,
    listVrPanoramaApi,
    updateSiftWorkApi,
  } from '@/api/pano/VrPanoramaApi';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';
  import VrPanoramaDetailDrawer from './detail-drawer.vue';
  import VrPanoramaUpdateDrawer from './update-drawer.vue';
  import VrPanoDesign from './pano-design.vue';
  import { notification } from 'ant-design-vue';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { DictUnderline } from '@/modules/pano/enum/panoramaEnum';
  import { useMessage } from '@/hooks/web/useMessage';

  const { createMessage } = useMessage();

  // 全景设计弹窗
  const [registerDesign, { openModal }] = useModal();

  // 查看详情
  const [registerDetailDrawer, { openDrawer: openDetailDrawer }] = useDrawer();
  // 新增/编辑
  const [registerUpdateDrawer, { openDrawer: openUpdateDrawer }] = useDrawer();
  const [registerTable, { reload }] = useTable({
    title: '全景漫游',
    api: listVrPanoramaApi,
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

  const vrCategorys = ref();

  getVrCategorys();

  /**
   * 单击详情按钮事件
   */
  function handleRetrieveDetail(record: Recordable) {
    openDetailDrawer(true, { record });
  }

  /**
   * 单击预览按钮事件
   */
  async function handleRetrieveView(record: Recordable) {
    let panoLink = null;
    let siteDomain = null;
    const dictList = await listByUnderCaseKeySysDataDictApi([
      DictUnderline.pano_link,
      DictUnderline.site_domain,
    ]);
    dictList.forEach((item) => {
      if (item.underCaseKey === 'pano_link') {
        panoLink = item.value.replace('{recordId}', record.id);
      }
      if (item.underCaseKey === 'site_domain') {
        siteDomain = item.value;
      }
    });
    panoLink = siteDomain + panoLink;
    window.open(panoLink, '_blank');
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
   * 单击编辑按钮事件
   */
  function handleUpdate(record: Recordable) {
    openUpdateDrawer(true, {
      record,
      isUpdateView: true,
    });
  }

  /**
   * 设置精选
   */
  async function handleSiftWork(record: Recordable) {
    await updateSiftWorkApi(record.id, { siftWork: record.siftWork });
    createMessage.success('设置成功');
    await reload();
  }

  /**
   * 单击删除按钮事件
   */
  async function handleDelete(record: Recordable) {
    await deleteVrPanoramaApi([record.id]);
    await reload();
  }

  /**
   * 编辑成功后事件
   */
  function handleSuccess() {
    reload();
  }

  /**
   * 单击设计按钮事件
   */
  function handlePanoDesign(record: Recordable) {
    openModal(true, {
      data: record,
    });
  }

  /**
   * 获取分类
   */
  function getVrCategorys() {
    retrieveVrCategoryAllApi().then((result) => {
      vrCategorys.value = result;
    });
  }

  function getCategoryName(id) {
    const obj = vrCategorys.value.find((item) => item.id === id);
    return obj.categoryName;
  }
</script>
@/modules/pano/enum/panoramaEnum