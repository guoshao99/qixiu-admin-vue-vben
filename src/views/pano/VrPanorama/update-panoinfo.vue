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
    <Form
      layout="horizontal"
      ref="formRef"
      :model="panoInfoData"
      :rules="rules"
      :wrapper-col="wrapperCol"
    >
      <FormItem ref="sceneName" label="Activity name" name="sceneName" :label-col="labelCol">
        <a-input v-model:value="panoInfoData.sceneName" />
      </FormItem>

      <FormItem :wrapper-col="{ span: 14, offset: 4 }">
        <a-button type="primary" @click="onSubmit">Create</a-button>
        <a-button style="margin-left: 10px" @click="resetForm">Reset</a-button>
      </FormItem>
    </Form>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, reactive, defineComponent } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import type { Rule } from 'ant-design-vue/es/form';
  import { Form, FormItem } from 'ant-design-vue';
  import { useMessage } from '@/hooks/web/useMessage';

  defineComponent({
    components: {
      Form,
      FormItem, // 局部注册
    },
  });
  const { createMessage } = useMessage();

  const emit = defineEmits(['success']);

  let panoInfoData = reactive({});
  const wrapperCol = { span: 14 };
  const labelCol = { style: { width: '150px' } };
  const formRef = ref();

  //数据初始化
  const [register, { closeModal }] = useModalInner(async (data) => {
    panoInfoData = data.data;
  });

  const rules: Record<string, Rule[]> = {
    sceneName: [
      { required: true, message: 'Please input Activity name', trigger: 'change' },
      { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' },
    ],
  };

  const onSubmit = () => {
    console.log(formRef.value);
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
