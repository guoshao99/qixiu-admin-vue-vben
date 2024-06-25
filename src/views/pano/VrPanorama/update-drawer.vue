<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerDrawer"
    showFooter
    :title="getTitle"
    width="40%"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicDrawer>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { BasicDrawer, useDrawerInner } from '@/components/Drawer';
  import { insertOrUpdateFormSchema } from '@/views/pano/VrPanorama/data';
  import { insertVrPanoramaApi, updateVrPanoramaApi } from '@/api/pano/VrPanoramaApi';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';

  const isUpdateView = ref(true);
  let recordId: string;
  const getTitle = computed(() => (!unref(isUpdateView) ? '新增' : '编辑'));

  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    labelCol: {
      span: 4,
    },
    wrapperCol: {
      span: 24 - 4,
    },
    baseColProps: { span: 24 },
    schemas: insertOrUpdateFormSchema,
    showActionButtonGroup: false,
  });

  const vrCategoryIdoptions = ref({});

  const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner(async (data) => {
    resetFields();
    setDrawerProps({ confirmLoading: false });
    isUpdateView.value = !!data?.isUpdateView;

    if (unref(isUpdateView)) {
      setFieldsValue({
        ...data.record,
      });
    }

    // 主键ID
    recordId = data.record?.id || null;

    //查询分类数据
    vrCategoryIdoptions.value = await retrieveVrCategoryAllApi();
    // 文件分类
    updateSchema({
      field: 'categoryId',
      componentProps: {
        options: vrCategoryIdoptions.value,
        fieldNames: { label: 'categoryName', value: 'id' },
      },
    });
  });

  const emit = defineEmits(['success', 'register']);

  async function handleSubmit() {
    try {
      // values 的字段定义见 ./data.ts 的 insertOrUpdateFormSchema
      const values = await validate();

      setDrawerProps({ confirmLoading: true });

      if (recordId) {
        await updateVrPanoramaApi(recordId, values);
      } else {
        await insertVrPanoramaApi(values);
      }

      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>
