<template>
  <div class="p-4">
    <GrowCard :loading="loading" class="enter-y" />
    <SiteAnalysis class="!my-4 enter-y" :loading="loading" />
    <div class="md:flex enter-y">
      <VisitRadar class="md:w-1/3 w-full" :loading="loading" />
      <VisitSource class="md:w-1/3 !md:mx-4 !md:my-0 !my-4 w-full" :loading="loading" />
      <SalesProductPie class="md:w-1/3 w-full" :loading="loading" />
    </div>
    <Modal
      title="温馨提示"
      v-model:open="openModalStatus"
      :centered="true"
      :destroyOnClose="true"
      :maskClosable="false"
      okText="确定"
      @ok="openModalStatus = false"
    >
      <div style="padding: 20px; text-align: center">
        <div>
          <h3 style="color: red">提示：服务器配置低，请勿暴力测试，上传大文件</h3>
          <h3>联系微信：18175760278</h3>
          <h3>联系电话：18175760278</h3>
          <h3
            >新版星光云全景系统已升级，请前往新版系统.
            <a href="https://720.ailemon.cc" target="_blank">去体验新版</a>
          </h3>
        </div>
        <div>
          <img class="h-80 w-80 cursor-pointer" src="@/assets/images/wx-code.jpg" />
        </div>
      </div>
    </Modal>
  </div>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import GrowCard from './components/GrowCard.vue';
  import SiteAnalysis from './components/SiteAnalysis.vue';
  import VisitSource from './components/VisitSource.vue';
  import VisitRadar from './components/VisitRadar.vue';
  import SalesProductPie from './components/SalesProductPie.vue';
  import { Modal, Image } from 'ant-design-vue';

  const loading = ref(true);

  const openModalStatus = ref(true);

  setTimeout(() => {
    loading.value = false;
  }, 1500);
</script>
