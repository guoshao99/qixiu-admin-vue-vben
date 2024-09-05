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
            ><div class="Title-fiRxjo kysLRI text-xl font-medium">字幕公告</div></div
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
              <div>字幕设置</div>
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
            <div class="relative h-300">
              <a-textarea
                v-model:value="currScene.captions"
                class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                placeholder="请输入字幕"
                :maxlength="1000"
              />
              <div class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28">
                {{ currScene.captions?.length || 0 }} /1000
              </div>
            </div>
            <div class="mt-20 flex items-center justify-between mt-20">
              显示字幕
              <Switch
                :class="currScene.showCaptions ? 'switch-blue' : ''"
                v-model:checked="currScene.showCaptions"
                :checked-children="checkedChildren"
                :un-checked-children="unCheckedChildren"
              />
            </div>
          </div>
        </div>
        <!-- <button
          class="Button-jTjrsS fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
          >把字幕设置到其它场景</button
        > -->
      </div></div
    >
    <!---对话框 Modal-->
    <modalContextHolder />
  </div>
</template>
<script lang="ts" setup>
  import { ref, nextTick, h, reactive, watch } from 'vue';
  import { Modal, Switch } from 'ant-design-vue';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import {
    redSceneGroupSvgEvent,
    rightOpenOrShrink,
    checkedChildren,
    unCheckedChildren,
    hideOrShowForm,
  } from '../minix/common';

  const { createMessage } = useMessage();
  const [modal, modalContextHolder] = Modal.useModal();
  const panoramaStore = usePanoramaStoreWithOut();
  const { scene } = storeToRefs(panoramaStore);

  const emit = defineEmits(['success']);

  nextTick(() => {
    redSceneGroupSvgEvent();
  });

  const currScene = ref(scene);
</script>
<style scoped>
  @import '../css/pano-design.scss';
  @import '../css/hotSetting.scss';
</style>
