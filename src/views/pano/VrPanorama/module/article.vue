<template>
  <div>
    <Modal
      title="编辑文章"
      v-model:open="bottomGroupOpenModalStatus"
      :centered="true"
      :destroyOnClose="true"
      :maskClosable="false"
      @ok="bottomGroupOpenModalOkClick"
      @cancel="bottomGroupOpenModalCancelClick"
    >
      <div class="modalParts__Content-jilZIC gCyZNG">
        <div class="flex h-full items-center">
          <div class="relative flex items-center h-40 w-full">
            <Input
              v-model:value="operGroupName"
              allowClear
              :maxlength="50"
              showCount
              class="group-input w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black"
              placeholder="请输入分组名称"
            />
            <Input type="hidden" v-model:value="panoramaGroupForm.id" placeholder="请输入分组id" />
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script lang="ts" setup>
  import {
    ref,
    nextTick,
    h,
    reactive,
    defineProps,
    computed,
    watchEffect,
    watch,
    defineExpose,
  } from 'vue';
  import { Tooltip, Select, Modal, Input, Popover, Image } from 'ant-design-vue';
  
</script>
<style scoped></style>
