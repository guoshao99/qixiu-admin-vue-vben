<template>
  <BasicModal
    v-bind="$attrs"
    @register="register"
    :defaultFullscreen="false"
    :canFullscreen="true"
    :destroyOnClose="true"
    title="修改场景"
    z-index="1031"
  >
    <a-form
      layout="horizontal"
      ref="formRef"
      :model="panoInfoData"
      :rules="rules"
      :label-col="labelCol"
      :wrapper-col="wrapperCol"
    >
      <a-form-item ref="sceneName" label="Activity name" name="sceneName">
        <a-input :value="panoInfoData.sceneName"/>
      </a-form-item>

      <a-form-item :wrapper-col="{ span: 14, offset: 4 }">
        <a-button type="primary" @click="onSubmit">Create</a-button>
        <a-button style="margin-left: 10px" @click="resetForm">Reset</a-button>
      </a-form-item>
    </a-form>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, reactive } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import type { Rule, FormItem } from 'ant-design-vue/es/form';
  import { useMessage } from '@/hooks/web/useMessage';

  const { createMessage } = useMessage();

  const emit = defineEmits(['success']);

  let panoInfoData = reactive({});
  const labelCol = { span: 4 };
  const wrapperCol = { span: 14 };
  const formRef = ref();

  //数据初始化
  const [register, { closeModal }] = useModalInner(async (data) => {
    console.log(data.data);
    panoInfoData = data.data;
    console.log(panoInfoData);
  });

  const rules: Record<string, Rule[]> = {
    sceneName: [
      { required: true, message: 'Please input Activity name', trigger: 'change' },
      { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' },
    ],
  };

  const onSubmit = () => {
    console.log(formRef.value)
    formRef.value
      .validate()
      .then(() => {})
      .catch((error) => {
        console.log('error', error);
      });
  };
  const resetForm = () => {
    formRef.value.resetFields();
  };
</script>
<style scoped></style>
