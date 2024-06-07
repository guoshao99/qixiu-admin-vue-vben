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
      :model="sceneInfoData"
      :rules="rules"
      :wrapper-col="wrapperCol"
    >
      <FormItem ref="sceneName" label="场景名称" name="sceneName" :label-col="labelCol">
        <a-input v-model:value="sceneInfoData.sceneName" maxlength="50" />
      </FormItem>
      <FormItem ref="sceneCover" label="封面图" name="sceneCover" :label-col="labelCol">
        <a-input v-model:value="sceneInfoData.sceneCover" />
      </FormItem>
      <FormItem ref="sceneImage" label="场景图" name="sceneImage" :label-col="labelCol">
        <a-input v-model:value="sceneInfoData.sceneImage" />
      </FormItem>
      <FormItem ref="audio" label="背景音乐" name="audio" :label-col="labelCol">
        <a-input type="hidden" v-model:value="sceneInfoData.audio" />
      </FormItem>

      <FormItem :wrapper-col="{ span: 14, offset: 14 }">
        <a-button type="primary" @click="onSubmit">确定</a-button>
        <a-button style="margin-left: 10px" @click="onCancel">取消</a-button>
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

  let sceneInfoData = reactive({});
  const wrapperCol = { span: 14 };
  const labelCol = { style: { width: '120px' } };
  const formRef = ref();

  //数据初始化
  const [register, { closeModal }] = useModalInner(async (data) => {
    //sceneInfoData = Object.assign(sceneInfoData, data.data);
    sceneInfoData = JSON.parse(JSON.stringify(data.data));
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
      .then(() => {
        emit('success', sceneInfoData);
        closeModal();
      })
      .catch((error) => {
        console.log('error', error);
      });
  };
  // const resetForm = () => {
  //   formRef.value.resetFields();
  // };
  const onCancel = () => {
    closeModal();
  };
</script>
<style scoped></style>
