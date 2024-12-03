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
          ><div class="flex"
            ><div class="Title-fiRxjo kysLRI text-xl font-medium">密码设置</div></div
          ><div class="flex items-center"
            ><div class="ml-10"></div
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
                </svg> </div></div></div
        ></div>

        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            @click.stop="rightOpenOrShrink($event)"
            class="flex cursor-pointer select-none items-center justify-between"
          >
            <div class="flex-direction flex">
              <div>密码设置</div>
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
            <div class="flex items-center justify-between mt-20">
              密码开关
              <Switch
                @change="passwordSwitchChange"
                :class="panoramaSetting.passwordSwitch ? 'switch-blue' : ''"
                v-model:checked="panoramaSetting.passwordSwitch"
                :checked-children="checkedChildren"
                :un-checked-children="unCheckedChildren"
              />
            </div>

            <div class="relative mt-10" v-show="panoramaSetting.passwordSwitch">
              <div class="mt-20">访问密码</div>
              <div class="relative mt-10">
                <div class="relative flex items-center h-30 w-full">
                  <input
                    v-model="panoramaSetting.accessPassword"
                    class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                    placeholder="请输入访问密码"
                    maxLength="15"
                    type="text"
                  />
                  <div class="absolute right-0 flex items-center"> </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-10 Tip-wfKVt cLnSgJ text-sm text-black-gray">
            每次关闭会保留上一次密码，如果关闭在开启则使用上一次旧密码
          </div>
        </div>

        <!-- <div class="p-10"
          ><button
            @click.stop="savePanoramaInfoClick"
            class="fToPnQ block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
            >保存设置</button
          ><button
            @click.stop="rightCloseFormInfoSwitchClick"
            class="fToPnQ mt-5 block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >取消设置</button
          >
        </div> -->
        
      </div></div
    >
  </div>
</template>
<script lang="ts" setup>
  import { ref, nextTick, watch } from 'vue';
  import { Switch } from 'ant-design-vue';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import {
    redSceneGroupSvgEvent,
    rightOpenOrShrink,
    checkedChildren,
    unCheckedChildren,
    hideOrShowForm,
  } from '../minix/common';

  const emit = defineEmits(['change']);

  const panoramaStore = usePanoramaStoreWithOut();

  const panoramaSetting = ref();
  panoramaSetting.value = panoramaStore.getPanoramaData.vrPanoramaSetting;

  nextTick(() => {
    redSceneGroupSvgEvent();
  });

  function passwordSwitchChange(val) {
    if (val) {
      const min = 1000;
      const max = 9999;
      let password = Math.floor(Math.random() * (max - min + 1) + min);
      panoramaSetting.value.accessPassword = panoramaSetting.value.accessPassword
        ? panoramaSetting.value.accessPassword
        : password;
    }
  }

</script>
<style scoped>
  @import '../css/pano-design.scss';
</style>
