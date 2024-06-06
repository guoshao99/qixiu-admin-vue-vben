<template>
  <BasicModal
    v-bind="$attrs"
    @register="register"
    :defaultFullscreen="false"
    :canFullscreen="true"
    :destroyOnClose="true"
    :showCancelBtn="false"
    :showOkBtn="false"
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
      <FormItem ref="sceneName" label="场景名称" name="sceneName" :label-col="labelCol">
        <a-input v-model:value="panoInfoData.sceneName" maxlength="50" />
      </FormItem>
      <FormItem ref="sceneCover" label="封面图" name="sceneCover" :label-col="labelCol">
        <a-input v-model:value="panoInfoData.sceneCover" />
      </FormItem>
      <FormItem ref="sceneImage" label="场景图" name="sceneImage" :label-col="labelCol">
        <a-input v-model:value="panoInfoData.sceneImage" />
      </FormItem>
      <FormItem ref="audio" label="背景音乐" name="audio" :label-col="labelCol">
        <a-input v-model:value="panoInfoData.audio" />
      </FormItem>

      <FormItem :wrapper-col="{ span: 14, offset: 14 }">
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
    sceneName: [{ required: true, message: '场景名称不能为空', trigger: 'change' }],
    sceneImage: [{ required: true, message: '场景图不能为空', trigger: 'change' }],
    sceneCover: [{ required: true, message: '场景封面图不能为空', trigger: 'change' }],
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
