<template>
  <div class="relative w-250 flex-shrink-0 bg-black">
    <div style="position: relative; overflow: hidden; width: 100%; height: 100%">
      <div
        style="
          position: absolute;
          inset: 0px;
          overflow: scroll;
          margin-right: -17px;
          margin-bottom: -17px;
        "
      >
        <div class="mb-10 flex h-50 items-center justify-between rounded bg-black-#28 px-10">
          <div class="flex">
            <div class="Title-fiRxjo kysLRI text-xl font-medium">视角设置</div>
            <!-- <span class="ml-5 self-end">（图片）</span> -->
          </div>
          <div class="flex items-center">
            <div class="ml-10">
              <svg
                @click="restVisualAngle"
                width="16"
                height="16"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                class="cursor-pointer select-none IconReset-bflkAe eYNwEF"
              >
                <defs>
                  <path
                    d="M16 8a8 8 0 01-15 3.875V14H0V9h5v1H2.342A6 6 0 0014 8zm-1-8v5h-5V4h4v-.001L12.472 4A6.002 6.002 0 002.341 6H.251A8.003 8.003 0 0114 2.709V0h1z"
                    id="reset_svg__a"
                  />
                </defs>
                <g fill="none" fill-rule="evenodd">
                  <mask id="reset_svg__b" fill="#fff">
                    <use xlink:href="#reset_svg__a" />
                  </mask>
                  <use fill="#FFF" xlink:href="#reset_svg__a" />
                  <path fill="#909090" mask="url(#reset_svg__b)" d="M-5-4h25v25H-5z" />
                </g>
              </svg>
            </div>
            <div class="inline-block ml-10">
              <div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none CollapseToggle__IconOff-gOYnoh knPbOB"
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
              </div>
            </div>
          </div>
        </div>
        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            @click.stop="rightOpenOrShrink($event)"
            class="flex cursor-pointer select-none items-center justify-between"
          >
            <div class="flex-direction flex">
              <div>当前初始视角</div>
            </div>
            <svg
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
              />
            </svg>
          </div>
          <div class="mt-20">
            <div class="relative flex h-100 w-full items-center justify-center">
              <div id="pano-view" class="h-full w-full">
                <div class="visual-angle-img">
                  <img :src="currScene.visualAnglePic" />
                </div>
              </div>
            </div>
            <button
              v-if="scene.visualAnglePic"
              @click="viewerRotate"
              class="Button-jTjrsS fToPnQ w-full mt-20 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              定位到初始视角
            </button>
            <!-- <button
              class="Button-jTjrsS fToPnQ w-full mt-20 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              把初始视角应用到...
            </button> -->
          </div>
        </div>
        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            @click.stop="rightOpenOrShrink($event)"
            class="flex cursor-pointer select-none items-center justify-between"
          >
            <div class="flex-direction flex">
              <div>视角（FOV）范围</div>
            </div>
            <svg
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
              />
            </svg>
          </div>
          <div class="mt-20">
            <div>
              <div class="px-5">
                <div class="ViewSlider__Bar-fDgtct ikUFlE">
                  <div
                    class="ViewSlider__ValueBar-jCvgzm liZRlo"
                    style="left: 38.85%; right: 33.35%"
                  ></div>
                  <div id="headlessui-menu-button-37">
                    最小视野
                    <Slider
                      class="custom-slider"
                      v-model:value="currScene.minFov"
                      :min="1"
                      :max="currScene.maxFov - 5"
                    />
                  </div>
                  <div id="headlessui-menu-button-37">
                    初始缩放
                    <Slider
                      class="custom-slider"
                      v-model:value="currScene.defaultZoomLvl"
                      :min="0"
                      :max="100"
                    />
                  </div>
                  <div id="headlessui-menu-button-37">
                    最大视野
                    <Slider
                      class="custom-slider"
                      v-model:value="currScene.maxFov"
                      :min="currScene.minFov + 5"
                      :max="180"
                    />
                  </div>
                </div>
              </div>
              <div class="mt-20 flex items-center justify-between text-sm">
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    {{ currScene.minFov }}
                  </div>
                  <div class="mt-4">最小视野</div>
                </div>
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    {{ currScene.defaultZoomLvl }}
                  </div>
                  <div class="mt-4">初始缩放</div>
                </div>
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    {{ currScene.maxFov }}
                  </div>
                  <div class="mt-4">最大视野</div>
                </div>
              </div>
            </div>
            <!-- <button
              class="Button-jTjrsS fToPnQ w-full mt-20 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              把视角FOV应用到...
            </button> -->
          </div>
          <div class="mt-10 Tip-wfKVt cLnSgJ text-sm text-black-gray">
            设置完成可通过鼠标滑轮查看效果
          </div>
        </div>
        <!-- <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            @click.stop="rightOpenOrShrink($event)"
            class="flex cursor-pointer select-none items-center justify-between"
          >
            <div class="flex-direction flex">
              <div>初始视角</div>
            </div>
            <svg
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
              />
            </svg>
          </div>
          <div class="mt-20">
            <div>水平视角</div>
            <div>
              <div class="px-5">
                <div class="ViewSlider__Bar-fDgtct ikUFlE">
                  <div class="ViewSlider__ValueBar-jCvgzm liZRlo" style="left: 0%; right: 0%"></div>
                  <div id="headlessui-menu-button-37">
                    <Slider
                      class="custom-slider"
                      v-model:value="currScene.defaultYaw"
                      :min="-180"
                      :max="180"
                    />
                  </div>
                </div>
              </div>
              <div class="mt-20 flex items-center justify-between text-sm">
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    -180
                  </div>
                  <div class="mt-4">最左</div>
                </div>
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    180
                  </div>
                  <div class="mt-4">最右</div>
                </div>
              </div>
            </div>
            <div class="mt-20">垂直视角</div>
            <div>
              <div class="px-5">
                <div class="ViewSlider__Bar-fDgtct ikUFlE">
                  <div class="ViewSlider__ValueBar-jCvgzm liZRlo" style="left: 0%; right: 0%"></div>
                  <div id="headlessui-menu-button-37">
                    <Slider
                      class="custom-slider"
                      v-model:value="currScene.defaultPitch"
                      :min="-90"
                      :max="90"
                    />
                  </div>
                </div>
              </div>
              <div class="mt-20 flex items-center justify-between text-sm">
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    -90
                  </div>
                  <div class="mt-4">最低</div>
                </div>
                <div class="flex flex-col items-center">
                  <div
                    class="flex h-20 w-40 items-center justify-center rounded border border-dark bg-black text-sm"
                  >
                    90
                  </div>
                  <div class="mt-4">最高</div>
                </div>
              </div>
            </div>
            <button
              class="Button-jTjrsS fToPnQ w-full mt-20 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              把视角限制应用到...
            </button>
          </div>
        </div> -->
        <!-- <button
          class="Button-jTjrsS fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
        >
          把全部视角设置应用到...
        </button> -->
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref, nextTick, watch } from 'vue';
  import { Slider } from 'ant-design-vue';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import {
    redSceneGroupSvgEvent,
    rightOpenOrShrink,
    checkedChildren,
    unCheckedChildren,
    hideOrShowForm,
  } from '../minix/common';

  const emit = defineEmits(['change', 'rotate']);

  const panoramaStore = usePanoramaStoreWithOut();
  const { scene } = storeToRefs(panoramaStore);

  nextTick(() => {
    redSceneGroupSvgEvent();
  });

  const currScene = ref(scene);

  watch(
    currScene,
    (newValue, oldValue) => {
      emit('change');
    },
    { deep: true },
  );

  function restVisualAngle() {
    scene.value.defaultZoomLvl = 50;
    scene.value.minFov = 30;
    scene.value.maxFov = 90;
    scene.value.defaultYaw = 0;
    scene.value.defaultPitch = 0;
    scene.value.visualAnglePic = null;
  }

  /**
   * 定位视角
   */
  function viewerRotate() {
    emit('rotate');
  }
</script>
<style scoped>
  @import '../css/pano-design.scss';
  @import '../css/visualAngle.scss';
</style>
