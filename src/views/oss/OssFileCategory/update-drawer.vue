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
  import { insertOrUpdateFormSchema } from '@/views/oss/OssFileCategory/data';
  import { insertOssFileCategoryApi, updateOssFileCategoryApi } from '@/api/oss/OssFileCategoryApi';

  const isUpdateView = ref(true);
  const isSuperBtn = ref(false);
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

  const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner(async (data) => {
    resetFields();
    setDrawerProps({ confirmLoading: false });
    isUpdateView.value = !!data?.isUpdateView;
    isSuperBtn.value = !!data?.isSuperBtn;
    if (unref(isUpdateView)) {
      setFieldsValue({
        ...data.record,
      });
    }
    if (!isUpdateView.value) {
      // 分类类型动态变更，通过列表页面的按钮变化
      updateSchema({
        field: 'categoryType',
        defaultValue: !isSuperBtn.value ? 'USER' : 'SYSTEM',
      });
    }
    // 主键ID
    recordId = data.record?.id || null;
  });

  const emit = defineEmits(['success']);

  async function handleSubmit() {
    try {
      // values 的字段定义见 ./data.ts 的 insertOrUpdateFormSchema
      const values = await validate();
      setDrawerProps({ confirmLoading: true });

      if (recordId) {
        await updateOssFileCategoryApi(recordId, values);
      } else {
        await insertOssFileCategoryApi(values);
      }

      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>
