<template>
  <div class="relative w-250 flex-shrink-0 bg-black"
    ><div style="position: relative; overflow: hidden; width: 100%; height: 100%"
      ><div
        style="
          position: absolute;
          inset: 0px;
          overflow: scroll;
          margin-right: -17px;
          margin-bottom: -17px;
        "
        ><div class="mb-10 flex h-50 items-center justify-between rounded bg-black-#28 px-10"
          ><div class="Title-fiRxjo kysLRI text-xl font-medium">背景音乐</div
          ><div class="flex items-center"
            ><div class="inline-block ml-10"
              ><div @click.stop="hideOrShowForm">
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none CollapseToggle__IconOff-gOYnoh IconOff-gOYnoh knPbOB hidden"
                >
                  <defs>
                    <path
                      d="M12.975 12v2h-6v-2h6zm-8-12v14h-2L2.974 3.914l-1.56 1.56L0 4.062l2.974-2.975V0h2zm10 8v2h-8V8h8zm-4-4v2h-4V4h4zm5-4v2h-9V0h9z"
                      id="collapse-off_svg__a"
                    />
                  </defs>
                  <g transform="translate(0 1)" fill="none" fill-rule="evenodd">
                    <mask id="collapse-off_svg__b" fill="#fff">
                      <use xlink:href="#collapse-off_svg__a" />
                    </mask>
                    <use fill="#FFF" xlink:href="#collapse-off_svg__a" />
                    <path fill="#909090" mask="url(#collapse-off_svg__b)" d="M-5-5h25v25H-5z" />
                  </g>
                </svg>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none CollapseToggle__IconOn-hohULD IconOn-hohULD eLvBmp"
                >
                  <defs>
                    <path
                      d="M12.975 12v2h-6v-2h6zm-8-12v14h-2l-.001-1.086L0 9.939l1.414-1.414 1.56 1.561V0h2zm10 8v2h-8V8h8zm-4-4v2h-4V4h4zm5-4v2h-9V0h9z"
                      id="collapse-on_svg__a"
                    />
                  </defs>
                  <g transform="translate(0 1)" fill="none" fill-rule="evenodd">
                    <mask id="collapse-on_svg__b" fill="#fff">
                      <use xlink:href="#collapse-on_svg__a" />
                    </mask>
                    <use fill="#FFF" xlink:href="#collapse-on_svg__a" />
                    <path fill="#909090" mask="url(#collapse-on_svg__b)" d="M-5-5h25v25H-5z" />
                  </g>
                </svg> </div></div></div></div
        ><div class="mb-10 rounded bg-black-#28 p-15"
          ><div
            @click.stop="rightOpenOrShrink($event)"
            class="flex cursor-pointer select-none items-center justify-between"
            ><div class="flex-direction flex"><div>音乐设置</div></div
            ><svg
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none IconArrow-iORbpK hYTnFv"
              viewBox="0 0 1024 1024"
            >
              <defs />
              <path
                fill="#909090"
                d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
              /></svg></div
          ><div class="mt-20"
            ><div
              class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-10 h-70"
            >
              <div
                v-if="currScene.audioName"
                class="absolute inset-3 flex items-center justify-center"
                ><div class="flex"
                  ><img
                    class="h-40 w-40 cursor-pointer"
                    src="@/assets/images/pano/design/bofang.png" /><div class="ml-10"
                    ><div class="w-140 truncate text-base text-white">{{ currScene.audioName }}</div
                    ><svg
                      @click.stop="handerRemoveAudio"
                      width="16"
                      height="16"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      class="cursor-pointer select-none IconTrash-bMGXOv leawnS"
                    >
                      <g>
                        <rect width="16" height="16" rx="0" fill="none" />
                        <path
                          d="M12 14H4V6H2V4h4V2h4v2h4v2h-2v8Zm-2-2V6H9v6h1ZM7 6H6v6h1V6Z"
                          fill="#909090"
                        />
                      </g></svg></div></div
              ></div>
              <div
                v-else="currScene.audioName"
                class="absolute inset-3 flex items-center justify-center"
                >支持格式：MP3</div
              ></div
            >

            <div class="mt-10 flex items-center justify-between"
              ><div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">文件体积不超过20MB</div
              ><button
                @click.stop="handerOpenModalMaterial"
                class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                >选择音频</button
              ></div
            ><div v-if="currScene.audioName" class="mt-20 flex items-center justify-between"
              >自动播放
              <Switch
                :class="currScene.audioAutoPlay ? 'switch-blue' : ''"
                v-model:checked="currScene.audioAutoPlay"
                :checked-children="checkedChildren"
                :un-checked-children="unCheckedChildren"
              /> </div
            ><div v-if="currScene.audioName" class="mt-20 flex items-center justify-between"
              >循环播放
              <Switch
                :class="currScene.audioLoopPlay ? 'switch-blue' : ''"
                v-model:checked="currScene.audioLoopPlay"
                :checked-children="checkedChildren"
                :un-checked-children="unCheckedChildren"
              /> </div></div
        ></div>
        <!-- <button
          class="Button-jTjrsS fToPnQ w-full mt-10 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
          >把背景音乐应用到...</button
        > -->
      </div></div
    >
    <!--素材库组件-->
    <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
  </div>
</template>
<script lang="ts" setup>
  import { ref, nextTick } from 'vue';
  import { Switch } from 'ant-design-vue';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { FileClassified, MateriaUserType, RowSelectType } from '@/modules/pano/enum/panoramaEnum';
  import { storeToRefs } from 'pinia';
  import {
    redSceneGroupSvgEvent,
    rightOpenOrShrink,
    checkedChildren,
    unCheckedChildren,
    hideOrShowForm,
  } from '../minix/common';
  import MaterialIndex from '@/views/material/index.vue';
  import { useModal } from '@/components/Modal';

  const panoramaStore = usePanoramaStoreWithOut();
  const { scene } = storeToRefs(panoramaStore);

  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();

  nextTick(() => {
    redSceneGroupSvgEvent();
  });

  const currScene = ref(scene);

  function handerRemoveAudio() {
    // 设置为 空字符串，因为mybatis plus 原因不会修改值，临时解决
    currScene.value.audio = '';
    currScene.value.audioName = '';
  }

  function handerOpenModalMaterial() {
    const data = {
      queryClassified: FileClassified.AUDIO,
      rowSelectType: RowSelectType.RADIO,
      categoryType: MateriaUserType.USER,
    };
    openModalMaterialIndex(true, {
      data: data,
    });
  }

  /**
   * 确定选择素材
   */
  function handleSelectMateriaSuccess(rowsData) {
    currScene.value.audio = rowsData[0].url;
    currScene.value.audioName = rowsData[0].originalFilename;
  }
</script>
<style scoped>
  @import '../css/pano-design.scss';
</style>
@/modules/pano/enum/panoramaEnum