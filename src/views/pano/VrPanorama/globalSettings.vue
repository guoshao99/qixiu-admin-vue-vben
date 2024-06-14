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
        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            class="flex cursor-pointer select-none items-center justify-between"
            @click="rightOpenOrShrink($event)"
          >
            <div class="flex-direction flex">
              <div>基础信息</div>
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
            <button
              @click.stop="rightCloseFormInfoSwitchClick('workInfo', '作品信息')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              作品信息
              <div class="flex-direction ml-auto flex">
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            class="flex cursor-pointer select-none items-center justify-between"
            @click="rightOpenOrShrink($event)"
          >
            <div class="flex-direction flex">
              <div>开场设置</div>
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
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              页面加载样式<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">系统默认</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              开场封面<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">未设置</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              开场沙盘<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">未设置</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              开场动画
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">开启</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              开场提示
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">开启</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
        <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            class="flex cursor-pointer select-none items-center justify-between"
            @click="rightOpenOrShrink($event)"
          >
            <div class="flex-direction flex">
              <div>界面设置</div>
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
            <button
              @click.stop="rightCloseFormInfoSwitchClick('customLogo', '自定义LOGO')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              自定义LOGO<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">系统默认</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              场景选择
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">开启</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              @click.stop="rightCloseFormInfoSwitchClick('globalSwitch', '全局开关')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              全局开关
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">10开4关</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              @click.stop="rightCloseFormInfoSwitchClick('interaction', '互动功能')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              互动功能
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">3开0关</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              搜索设置<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">关闭</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              界面语言<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">中文</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              界面配色<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">自定义</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
        <!-- <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            class="flex cursor-pointer select-none items-center justify-between"
            @click="rightOpenOrShrink($event)"
          >
            <div class="flex-direction flex">
              <div>营销设置</div>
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
            <button
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              付费观看设置<img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              />
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">未设置</div>
                <svg
                  width="16"
                  height="16"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  class="cursor-pointer select-none IconArrow-iORbpK hYTnFv -rotate-90 transform"
                  viewBox="0 0 1024 1024"
                >
                  <defs />
                  <path
                    fill="#909090"
                    d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div> -->
        <!-- <div class="mb-10 rounded bg-black-#28 p-15">
          <div
            class="flex cursor-pointer select-none items-center justify-between"
            @click="rightOpenOrShrink($event)"
          >
            <div class="flex-direction flex">
              <div>
                <div class="flex items-center"
                  >自定义按钮设置<img
                    :src="getImageUrl('vip.png')"
                    alt=""
                    class="mx-5 h-16 w-16 flex-shrink-0 self-center"
                  />
                  <div class="ml-5 text-black-gray">0/3</div>
                </div>
              </div>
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
            <div class="relative">
              <button
                class="fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                id="downshift-5-toggle-button"
                aria-haspopup="listbox"
                aria-expanded="false"
                aria-labelledby="downshift-5-label downshift-5-toggle-button"
                >创建
              </button>
              <div
                class="absolute z-30 mt-5 w-full select-none overflow-hidden rounded bg-white text-black focus:outline-none"
                id="downshift-5-menu"
                role="listbox"
                aria-labelledby="downshift-5-label"
                tabindex="-1"
              ></div>
            </div>
            <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray"
              >注：可添加3个按钮或分组, 每个分组最多可添加5个子按钮
            </div>
            <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
              添加后支持上下拖拽调整按钮/子按钮的先后顺序。
            </div>
            <div></div>
          </div>
        </div> -->

        <!-- 基础信息表单 benig-->
        <div
          v-if="rightFormInfoSwitchStatus"
          class="PanelBase__Panel-gCZqgp eDdtcx z-40 flex flex-col bg-black text-base text-white"
        >
          <div class="flex h-50 items-center px-10">
            <div class="Title-fiRxjo kysLRI text-xl font-medium">
              {{ rightFormInfoSwitchTitle }}
            </div>
            <div class="inline-block ml-10">
              <div @click.stop="rightFormInfoOpenOrFold">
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
                </svg>
              </div> </div
            ><svg
              @click.stop="rightCloseFormInfoSwitchClick"
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none IconClose-cPStkx NjMdy ml-auto"
            >
              <defs>
                <path
                  d="M10.59 0L12 1.41 7.409 5.998 12 10.591 10.59 12 6 7.409 1.409 12 0 10.59 4.59 6 0 1.41 1.41 0 6 4.59 10.59 0z"
                  id="close_svg__a"
                />
              </defs>
              <g transform="translate(2 2)" fill="none" fill-rule="evenodd">
                <mask id="close_svg__b" fill="#fff">
                  <use xlink:href="#close_svg__a" />
                </mask>
                <use fill="#FFF" xlink:href="#close_svg__a" />
                <path fill="#909090" mask="url(#close_svg__b)" d="M-7-6h25v25H-7z" />
              </g>
            </svg>
          </div>
          <!--基本信息-->
          <div class="flex-grow" v-if="rightFormInfoSwitchType == 'workInfo'">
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
                <div class="p-10">
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作者信息</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div class="mt-20">作者昵称</div>
                      <div class="relative mt-10">
                        <div class="relative flex items-center h-30 w-full">
                          <input
                            v-model="panoramaData.vrPanorama.author"
                            class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                            placeholder="为空默认获取邮箱或手机号作为昵称"
                            id="headlessui-combobox-input-19"
                            role="combobox"
                            type="text"
                            aria-expanded="false"
                          />
                          <div class="absolute right-0 flex items-center"> </div>
                        </div>
                      </div>
                      <div class="mt-20">作者头像(为空默认使用系统图标)</div>
                      <div
                        class="relative mt-10 w-full bg-black text-black-gray text-sm border border-dark rounded h-115"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                            type="1"
                            :src="panoramaData.vrPanorama.authorAvatar"
                            draggable="false"
                        /></div>
                      </div>
                      <div class="mt-10 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                          建议尺寸：256x256</div
                        ><button
                          @click="handleModalMaterial('avatar', 'USER')"
                          class="fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                          >设置头像</button
                        >
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作品封面</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded h-115"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                            type="1"
                            :src="panoramaData.vrPanorama.coverImage"
                            draggable="false"
                        /></div>
                      </div>
                      <div class="mt-10 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                          建议尺寸：512x512</div
                        ><button
                          @click="handleModalMaterial('cover', 'USER')"
                          class="fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                          >设置封面</button
                        >
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作品标题</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div class="relative h-115">
                        <textarea
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          maxlength="500"
                          placeholder="请输入作品标题"
                          v-model="panoramaData.vrPanorama.title"
                        ></textarea>
                        <div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                        >
                          0/500</div
                        >
                      </div>
                    </div>
                  </div>
                  <!-- <div class="mb-10 rounded bg-black-#28 p-15">
                            <div
                              class="flex cursor-pointer select-none items-center justify-between"
                              @click.stop="rightOpenOrShrink($event)"
                            >
                              <div class="flex-direction flex"> <div>对内标题</div> </div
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
                                />
                              </svg>
                            </div>
                            <div class="mt-20">
                              <div class="relative h-115">
                                <textarea
                                  class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                                  maxlength="500"
                                  placeholder="请输入对内标题"
                                ></textarea>
                                <div
                                  class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                                >
                                  0/500</div
                                >
                              </div>
                            </div>
                          </div> -->
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex">
                        <div @click.stop="rightOpenOrShrink($event)">作品分类</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div class="relative">
                        <Select
                          v-model:value="panoramaData.vrPanorama.categoryId"
                          placeholder="请选择作品分类"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option
                            :value="item.id"
                            v-for="(item, index) in vrCategoryIdOptions"
                            >{{ item.categoryName }}</Select.Option
                          >
                        </Select>
                      </div>
                      <!-- <div class="mt-20">所在城市</div>
                              <div class="relative mt-10">
                                <div class="relative flex items-center h-30 w-full">
                                  <input
                                    class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                                    placeholder="请输入所在城市"
                                    id="headlessui-combobox-input-19"
                                    role="combobox"
                                    type="text"
                                    aria-expanded="false"
                                  />
                                  <div class="absolute right-0 flex items-center"> </div>
                                </div>
                              </div> -->
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作品关键词</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div class="relative h-100">
                        <textarea
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          placeholder="请输入作品关键词，准确的关键词将利于搜索引擎搜索和收录，关键词间使用“,“分割，例：关键词1,关键词2"
                          maxlength="500"
                          v-model="panoramaData.vrPanorama.keyword"
                        ></textarea>
                        <div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                        >
                          0/500</div
                        >
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作品简介</div> </div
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
                        />
                      </svg>
                    </div>
                    <div class="mt-20">
                      <div class="relative h-300">
                        <textarea
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          placeholder="请输入作品简介"
                          maxlength="4000"
                          v-model="panoramaData.vrPanorama.introduction"
                        ></textarea>
                        <div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                        >
                          0/4000</div
                        >
                      </div>
                    </div>
                  </div>
                  <!-- <div class="mb-10 rounded bg-black-#28 p-15">
                            <div
                              class="flex cursor-pointer select-none items-center justify-between"
                              @click.stop="rightOpenOrShrink($event)"
                            >
                              <div class="flex-direction flex"> <div>第3方ID</div> </div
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
                                />
                              </svg>
                            </div>
                            <div class="mt-20">
                              <div class="relative flex items-center h-30"
                                ><input
                                  class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-55"
                                  maxlength="50"
                                  placeholder="请输入第3方平台对应ID"
                                  value=""
                                />
                                <div class="absolute right-0 flex items-center">
                                  <div class="mr-10 text-black-gray">0/50</div>
                                </div>
                              </div>
                              <div class="mt-10 text-sm text-orange">
                                注：通过第3方平台ID（如：房源ID，楼盘ID，项目ID等等）可以更方便地将720漫游作品与第3方平台内容的ID快速关联起来，用于企业用户播放器SDK接入或API接口调用等应用场景
                              </div>
                            </div>
                          </div> -->
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  height: 6px;
                  right: 2px;
                  bottom: 2px;
                  left: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    height: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    width: 0px;
                  "
                >
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  width: 6px;
                  right: 2px;
                  bottom: 2px;
                  top: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    width: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    height: 436px;
                    transform: translateY(0px);
                  "
                >
                </div>
              </div>
            </div>
          </div>

          <!--自定义LOGO-->
          <div class="flex-grow" v-if="rightFormInfoSwitchType == 'customLogo'">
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
                <div class="p-10">
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>LOGO类型选择</div>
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
                      <div class="relative">
                        <Select
                          v-model:value="customLogoConfig.logoType"
                          placeholder="LOGO类型选择"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option value="DEFAULT_LOGO">系统默认LOGO</Select.Option>
                          <Select.Option value="CUSTOM_LOGO">自定义LOGO</Select.Option>
                          <Select.Option value="NOT_DISPLAY">不显示LOGO</Select.Option>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div
                    class="mb-10 rounded bg-black-#28 p-15"
                    v-show="customLogoConfig.logoType == 'CUSTOM_LOGO'"
                  >
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>自定义LOGO</div>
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
                      <div
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded h-115"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            v-if="customLogoConfig.cusLogo"
                            :src="customLogoConfig.cusLogo"
                            alt="请先添加一张图片"
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                          />
                          <span v-else>请先添加一张图片</span>
                          <img
                            v-if="customLogoConfig.cusLogo"
                            @click.stop="handleRemoveCustomLogo"
                            :src="getImageUrl('remove.png')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div class="mt-10 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                          尺寸不超过：200px
                        </div>
                        <button
                          @click.stop="handleModalMaterial('customLogo', 'USER')"
                          class="fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          添加图片
                        </button>
                      </div>
                      <div class="mt-20">
                        <div class="mb-10 flex justify-between">缩放比例(%)</div>
                        <div class="px-5">
                          <div class="relative flex items-center h-30 w-full">
                            <InputNumber
                              :max="200"
                              :min="50"
                              :defaultValue="50"
                              v-model:value="customLogoConfig.scaleRatio"
                              placeholder="请输入缩放比例"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="mb-10 rounded bg-black-#28 p-15"
                    v-show="customLogoConfig.logoType == 'CUSTOM_LOGO'"
                  >
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>LOGO点击操作</div>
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
                      <div class="relative">
                        <Select
                          v-model:value="customLogoConfig.logoClickOperation"
                          placeholder="LOGO点击操作"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option value="NO_OPERATION">无操作</Select.Option>
                          <Select.Option value="OPEN_LINK">打开超链接网址</Select.Option>
                        </Select>
                      </div>
                      <div class="mt-20" v-show="customLogoConfig.logoClickOperation == 'OPEN_LINK'"
                        >网址：</div
                      >
                      <div
                        class="mt-10"
                        v-show="customLogoConfig.logoClickOperation == 'OPEN_LINK'"
                      >
                        <div class="relative h-115">
                          <a-textarea
                            @change="linkChange"
                            v-model:value="customLogoConfig.link"
                            class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                            placeholder="请输入链接地址"
                            :maxlength="500"
                          />
                          <div
                            class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                          >
                            {{ linkLength }}/500
                          </div>
                        </div>
                        <div class="mt-20 mb-10">链接打开方式：</div>
                        <div class="relative">
                          <Select
                            v-model:value="customLogoConfig.linkOpenType"
                            placeholder="链接打开方式"
                            class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                            allowClear
                          >
                            <Select.Option value="NEW_WINDOW">新窗口打开</Select.Option>
                            <Select.Option value="THIS_WINDOW">本窗口打开</Select.Option>
                            <!-- <Select.Option value="POPUP_WINDOW">弹出层打开</Select.Option> -->
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  height: 6px;
                  right: 2px;
                  bottom: 2px;
                  left: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    height: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    width: 0px;
                  "
                ></div>
              </div>
              <div
                style="
                  position: absolute;
                  width: 6px;
                  right: 2px;
                  bottom: 2px;
                  top: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    width: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    height: 757px;
                    transform: translateY(0px);
                  "
                ></div>
              </div>
            </div>
          </div>

          <!--全局开关设置-->
          <div class="flex-grow" v-if="rightFormInfoSwitchType == 'globalSwitch'">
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
                <div class="p-10">
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>信息展示</div>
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
                      <div class="mt-20 flex items-center justify-between"
                        >创作者昵称
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.showCreatorNickname ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.showCreatorNickname"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="mt-20 flex items-center justify-between"
                        >作品访问数
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.pageViewSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.pageViewSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="mt-20 flex items-center justify-between"
                        >作品简介
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.introductionSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.introductionSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div
                        v-if="panoramaData.vrPanoramaSetting.introductionSwitch"
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            :src="panoramaData.vrPanoramaSetting.introductionLogo"
                          />
                          <img
                            @click.stop="restDefaultLogoData('INTRODUCE')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                            :src="getImageUrl('rest.png')"
                          />
                        </div>
                      </div>
                      <div
                        v-if="panoramaData.vrPanoramaSetting.introductionSwitch"
                        class="mt-20 flex items-center justify-between"
                      >
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                      </div>
                      <div
                        v-if="panoramaData.vrPanoramaSetting.introductionSwitch"
                        class="mt-20 flex justify-between"
                      >
                        <button
                          @click="handleModalMaterial('jianjieIcon', 'SYSTEM')"
                          class="ml-60 rounded focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          系统图标
                        </button>
                        <button
                          @click="handleModalMaterial('jianjieIcon', 'USER')"
                          class="rounded focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          自定义图标
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>辅助功能设置</div>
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
                      <div class="mt-20 flex items-center justify-between">
                        <div
                          >全屏<span class="Tip-wfKVt cLnSgJ ml-5 text-sm text-black-gray"
                            >(仅PC和安卓端有效）</span
                          >
                        </div>
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.fullScreenSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.fullScreenSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <!-- <div class="mt-20 flex items-center justify-between"
                        >注：VR模式
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.vrModeSwitch ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.vrModeSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div> -->
                      <!-- <div class="mt-20 flex items-center justify-between">
                        视角切换选择
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.viewpointSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.viewpointSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div> -->
                      <!-- <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        开启后场景放到最大时会有回弹效果
                      </div> -->
                      <!-- <div class="mt-20 flex items-center justify-between">
                        <div
                          >手机横屏播放<span class="Tip-wfKVt cLnSgJ ml-5 text-sm text-black-gray"
                            >(仅手机端有效）</span
                          >
                        </div>
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.showLandscapeScreen ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.showLandscapeScreen"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div> -->
                      <!-- <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        开启后手机端打开作品时会引导用户横屏观看作品，非横屏无法观看
                      </div> -->
                    </div>
                  </div>
                  <!-- <div class="mb-10 rounded bg-black-#28 p-15">
                    <div class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>PC端操作模式设置</div>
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
                      <div class="relative">
                        <button
                          class="fToPnQ w-full select-none flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
                          id="downshift-308-toggle-button"
                          aria-haspopup="listbox"
                          aria-expanded="false"
                          aria-labelledby="downshift-308-label downshift-308-toggle-button"
                        >
                          <div class="flex truncate">正向拖拽观看</div>
                          <svg
                            width="16"
                            height="16"
                            xmlns:xlink="http://www.w3.org/1999/xlink"
                            class="cursor-pointer select-none IconExpand-hcXrkN chLCIF ml-auto flex-shrink-0"
                          >
                            <path
                              d="M8 3 4 7h8L8 3Zm0 10L4 9h8l-4 4Z"
                              fill-rule="evenodd"
                              fill="#909090"
                            />
                          </svg>
                        </button>
                        <div
                          class="absolute z-30 mt-5 w-full select-none overflow-hidden rounded bg-white text-black focus:outline-none top-35"
                          id="downshift-308-menu"
                          role="listbox"
                          aria-labelledby="downshift-308-label"
                          tabindex="-1"
                        ></div>
                      </div>
                    </div>
                  </div> -->
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>页面背景</div>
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
                      <div class="mt-20">
                        <div class="mb-10 flex items-center">
                          <div>背景颜色：</div>
                          <!-- <svg
                            width="16"
                            height="16"
                            xmlns:xlink="http://www.w3.org/1999/xlink"
                            class="cursor-pointer select-none IconReset-bflkAe eYNwEF ml-auto"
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
                          </svg> -->
                        </div>
                        <div class="relative">
                          <div
                            class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                          >
                            <div
                              class="h-16 w-16"
                              style="background-color: rgb(204, 154, 154)"
                            ></div>
                            <div class="ml-10">#cc9a9a</div>
                          </div>
                        </div>
                      </div>
                      <div class="Tip-wfKVt cLnSgJ mt-10 text-orange text-sm text-black-gray">
                        注：提示信息
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  height: 6px;
                  right: 2px;
                  bottom: 2px;
                  left: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    height: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    width: 0px;
                  "
                ></div>
              </div>
              <div
                style="
                  position: absolute;
                  width: 6px;
                  right: 2px;
                  bottom: 2px;
                  top: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    width: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    height: 426px;
                    transform: translateY(354px);
                  "
                ></div>
              </div>
            </div>
          </div>

          <!--互动功能-->
          <div class="flex-grow" v-if="rightFormInfoSwitchType == 'interaction'">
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
                <div class="p-10">
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>分享设置</div>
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
                      <div class="mt-20 flex items-center justify-between"
                        >启用功能<img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                          class="ToggleButton-kowEnY eQmkvG"
                      /></div>
                      <div
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            src="./720漫游编辑-MrGuo_files/prev.210693fd89fedc0a0783fbe79a7b1092.png"
                            type="3"
                            draggable="false"
                          /><img
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAgRJREFUWEflV9FVAkEMnKlArQCtQK1ArUCtQKhAqUCpQK1ArECtQKlA7QA7wAriG1+Odyx7t7u8Qz7Me/fFbjKbZCaB2LBxw/HxPwCYWR/AEYB7kh/1rBdlwMwOAFwAOAOwG5RvCuAZwGM9iJnp7JOfnZLcKwbggW8BHGf2zBuAoYCY2Q2A6+oeyYVHJzPg6XvIDBweG3imVgMQoq95/wSgWlb1VGn07UeAzgBsr5QBM7PA4QRAn6TqvWRmpr4Ye8NFk1ZUAjNToJ57GpFUPZPWkjmUAtCLRKFx06ub0DSBKAKQfGrigJmpRxb64q8BqDHfF3hfSsMOslDvo3QPuHJdimIkhx0AkDqeZtPQzMTbLb9wTlIOVrZiJQy4n029FjZIvl/99y+SCzNkSYoDABOSufrfmCWX81+RCumcAjAjubNy/jMupgDIxQlJTbe1WA4A0eiQpJqzc8sBoKDaZK5KovsO0SP50nYvF4B8iI6DVCbMTKNX+4M2IZk2JM2TqJUAkAOVQSCi2uAipuDz+Q+glUkpAFo8YkuGwMQWktgrW8UsBWDkqRcLKnXMbYVv7ZDhFhxeTgLQEuJ1VRPOd7sWFAp8py/VL/IRA1Cf4aLffI93IGouqaOUraq1ekN0VaaecwJXD4gBkFN1rabh2gSoEUBugbs6l/xf0FWgbB1Yd8DQ/w+sDdMhDFU4TgAAAABJRU5ErkJggg=="
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          编辑图标
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>点赞设置</div>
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
                      <div class="mt-20 flex items-center justify-between"
                        >启用功能<img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                          class="ToggleButton-kowEnY eQmkvG"
                      /></div>
                      <div
                        class="flex h-35 w-full select-none items-center rounded border border-dark bg-black p-2 mt-20"
                      >
                        <div
                          class="flex h-full flex-1 cursor-pointer items-center justify-center rounded bg-blue text-white hover:bg-blue-active"
                        >
                          未点赞状态
                        </div>
                        <div
                          class="flex h-full flex-1 cursor-pointer items-center justify-center rounded text-black-gray hover:text-white"
                        >
                          已点赞状态
                        </div>
                      </div>
                      <div
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            src="./720漫游编辑-MrGuo_files/like.a062dd954f8a772a798d4c53d676c9fe.png"
                            type="3"
                            draggable="false"
                        /></div>
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          编辑图标
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>留言设置</div>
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
                      <div class="mt-20 flex items-center justify-between"
                        >启用功能<img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                          class="ToggleButton-kowEnY eQmkvG"
                      /></div>
                      <div
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            src="./720漫游编辑-MrGuo_files/comment.11cf0c7b2bc225875a2ed4a96004937b.png"
                            type="3"
                            draggable="false"
                        /></div>
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          编辑图标
                        </button>
                      </div>
                      <div class="mt-20 flex items-center justify-between"
                        >场景中默认显示留言内容<img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                          class="ToggleButton-kowEnY eQmkvG"
                      /></div>
                      <div class="mt-20 flex items-center justify-between"
                        >留言审核<img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                          class="ToggleButton-kowEnY eQmkvG"
                      /></div>
                      <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        系统已进行自动审核，开启后需要创作者二次手动审核后方可显示。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  height: 6px;
                  right: 2px;
                  bottom: 2px;
                  left: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    height: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    width: 0px;
                  "
                ></div>
              </div>
              <div
                style="
                  position: absolute;
                  width: 6px;
                  right: 2px;
                  bottom: 2px;
                  top: 2px;
                  border-radius: 3px;
                "
              >
                <div
                  style="
                    position: relative;
                    display: block;
                    width: 100%;
                    cursor: pointer;
                    border-radius: inherit;
                    background-color: rgba(0, 0, 0, 0.2);
                    height: 675px;
                    transform: translateY(0px);
                  "
                ></div>
              </div>
            </div>
          </div>

          <div class="p-10"
            ><button
              @click.stop="savePanoramaInfoClick"
              class="fToPnQ block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
              >保存设置</button
            ><button
              @click.stop="rightCloseFormInfoSwitchClick"
              class="fToPnQ mt-5 block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
              >取消设置</button
            >
          </div>
        </div>

        <!-- 基础信息表单 end-->
      </div>
      <div
        style="
          position: absolute;
          height: 6px;
          right: 2px;
          bottom: 2px;
          left: 2px;
          border-radius: 3px;
        "
      >
        <div
          style="
            position: relative;
            display: block;
            height: 100%;
            cursor: pointer;
            border-radius: inherit;
            background-color: rgba(0, 0, 0, 0.2);
            width: 0px;
          "
        ></div>
      </div>
      <div
        style="
          position: absolute;
          width: 6px;
          right: 2px;
          bottom: 2px;
          top: 2px;
          border-radius: 3px;
        "
      >
        <div
          style="
            position: relative;
            display: block;
            width: 100%;
            cursor: pointer;
            border-radius: inherit;
            background-color: rgba(0, 0, 0, 0.2);
            height: 670px;
            transform: translateY(0px);
          "
        ></div>
      </div>
    </div>
  </div>
  <!--素材库组件-->
  <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
</template>
<script lang="ts" setup>
  import { ref, nextTick, h, reactive, defineProps } from 'vue';
  import MaterialIndex from '@/views/material/index.vue';
  import { useModal } from '/@/components/Modal';
  import {
    Tooltip,
    Select,
    Modal,
    Input,
    Popover,
    Image,
    InputNumber,
    Textarea,
    Switch,
  } from 'ant-design-vue';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';
  import { savePanoramaInfoApi } from '@/api/pano/VrPanoramaApi';
  import { listAllVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { ConsoleSqlOutlined } from '@ant-design/icons-vue';

  const { createMessage } = useMessage();
  //接受父组件传递的数据
  const props = defineProps(['data']);
  const emit = defineEmits(['success']);
  let saveBtnFlag = ref(false);
  const panoramaData = ref({});

  const vrCategoryIdOptions = ref([]);
  //右侧表单显隐控制状态
  const rightFormInfoSwitchStatus = ref(false);
  const rightFormInfoSwitchTitle = ref('作品信息');
  const rightFormInfoSwitchType = ref('workInfo');
  const selectMaterType = ref('');
  //自定义logo对象
  let customLogoConfig = reactive({});
  let linkLength = ref(0);
  //默认图标列表
  let vrDefaultLogos = reactive([]);

  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();

  //所有需要显示高亮色的元素class
  const iconClasss = [
    '.IconMore-iIkDoK',
    '.IconPlus-hmSMER',
    '.IconArrow-iORbpK',
    '.IconOff-gOYnoh',
    '.IconOn-hohULD',
    '.IconClose-cPStkx',
  ];

  //开关显示文本
  const checkedChildren = ref('开');
  const unCheckedChildren = ref('关');


  init();
  async function init() {
    console.log('收到数据', props);
    console.log('收到数据', props.data);
    retrieveVrCategoryAllApi().then((result) => {
      vrCategoryIdOptions.value = result;
    });
    listAllVrDefaultLogoApi().then((result) => {
      vrDefaultLogos = result;
    });

    Object.assign(panoramaData.value, JSON.parse(JSON.stringify(props.data)));
    customLogoConfig = panoramaData.value.vrPanoramaSetting?.customLogoConfig;
    initDefaultLogoData();
  }

  //获取本地图片
  function getImageUrl(url) {
    if (url.startsWith('http') || url.startsWith('https')) {
      return url;
    }
    const path = new URL(`../../../assets/images/pano/design/${url}`, import.meta.url);
    return path.href;
  }

  function redSceneGroupSvgEvent() {
    // 图标鼠标进入进出事件，显示高亮
    iconClasss.forEach((iconItem) => {
      sceneGroupSvgEvent(iconItem);
    });
  }

  //底部-场景分组，加号左右箭头 svg ...鼠标进出事件
  function sceneGroupSvgEvent(className: String) {
    const groupSvgs = document.querySelectorAll(className);
    const originalFillColor = ref('#909090');
    const newFillColor = ref('#FFF');
    groupSvgs.forEach((svg) => {
      svg.addEventListener('mouseenter', () => {
        const path = svg.querySelector('path[fill]');
        path.setAttribute('fill', newFillColor.value);
      });

      svg.addEventListener('mouseleave', () => {
        const path = svg.querySelector('path[fill]');
        path.setAttribute('fill', originalFillColor.value);
      });
    });
  }

  //右侧-相关信息展开收缩事件, 通过点击事件查找上级 .p-15然后在查找所有的.mt-20
  function rightOpenOrShrink(event) {
    const target = event.target;
    // 获取当前点击元素的父元素
    const parentElement = target.closest('.p-15');
    //const parentElement = target.parentNode;
    const elements = parentElement.querySelectorAll('.mt-20');
    //隐藏元素
    elements.forEach((element) => {
      element.classList.toggle('hidden');
    });
    //箭头翻转 rotate-180 transform
    if (target.tagName === 'SVG' || target.tagName === 'svg') {
      target.classList.toggle('rotate-180');
      target.classList.toggle('transform');
    } else if (target.tagName === 'PATH' || target.tagName === 'path') {
      const parentSvg = target.parentElement;
      parentSvg.classList.toggle('transform');
      parentSvg.classList.toggle('rotate-180');
    } else {
      const svgElements = target.getElementsByTagName('svg');
      for (let i = 0; i < svgElements.length; i++) {
        svgElements[i].classList.toggle('rotate-180');
        svgElements[i].classList.toggle('transform');
      }
    }
  }

  //点击相关按钮 展示|隐藏表单
  function rightCloseFormInfoSwitchClick(type: string, title: string) {
    rightFormInfoSwitchStatus.value = rightFormInfoSwitchStatus.value ? false : true;
    rightFormInfoSwitchTitle.value = title;
    rightFormInfoSwitchType.value = type;
    init();
    nextTick(() => {
      redSceneGroupSvgEvent();
    });
  }

  //右侧-相关信息 表单上下箭头点击,需要优化
  function rightFormInfoOpenOrFold() {
    const eDdtcxElements = document.querySelectorAll('.eDdtcx');

    eDdtcxElements.forEach((element) => {
      const mt20Elements = element.querySelectorAll('.mt-20');
      mt20Elements.forEach((mt20Element) => {
        mt20Element.classList.toggle('hidden');
      });
    });

    const topSvgElement = document.querySelector('.IconOff-gOYnoh');
    topSvgElement.classList.toggle('hidden');

    const downSvgElement = document.querySelector('.IconOn-hohULD');
    downSvgElement.classList.toggle('hidden');
  }

  /**
   * 初始化数据默认图标
   */
  function initDefaultLogoData() {
    if (!panoramaData.value.vrPanoramaSetting.introductionLogo) {
      const dataIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'INTRODUCE');
      if (dataIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.introductionLogo = vrDefaultLogos[dataIndex].logoUrl;
      }
    }
  }

  /**
   * 重置图标
   */
  function restDefaultLogoData(logoType: string) {
    const dataIndex = vrDefaultLogos.findIndex((item) => item.logoType === logoType);
    if (dataIndex >= 0) {
      //简介logo
      if (logoType === 'INTRODUCE') {
        panoramaData.value.vrPanoramaSetting.introductionLogo = vrDefaultLogos[dataIndex].logoUrl;
      }
    }
  }

  /**
   * 打开素材库
   */
  function handleModalMaterial(materialType: string, categoryType: string) {
    selectMaterType.value = materialType;
    openModalMaterialIndex(true, {
      data: {
        queryClassified: 'image',
        rowSelectType: 'radio',
        categoryType: categoryType || 'USER',
      },
    });
  }

  /**
   * 确定选择素材
   */
  function handleSelectMateriaSuccess(rowsData) {
    let thumbnail = rowsData[0].thumbnail;
    if (selectMaterType.value == 'avatar') {
      panoramaData.value.vrPanorama.authorAvatar = thumbnail;
    } else if (selectMaterType.value == 'cover') {
      panoramaData.value.vrPanorama.coverImage = thumbnail;
    } else if (selectMaterType.value == 'customLogo') {
      customLogoConfig.cusLogo = thumbnail;
    } else if (selectMaterType.value == 'jianjieIcon') {
      panoramaData.value.vrPanoramaSetting.introductionLogo = thumbnail;
    }
  }

  //自定义logo begin
  function handleRemoveCustomLogo() {
    customLogoConfig.cusLogo = null;
  }
  function linkChange(e) {
    linkLength.value = e.target.value.length;
  }
  function validateCustomLogo() {
    if (customLogoConfig.logoType == 'CUSTOM_LOGO') {
      if (!customLogoConfig.cusLogo) {
        createMessage.error('请选择LOGO图片');
        return false;
      }
      if (customLogoConfig.logoClickOperation == 'OPEN_LINK') {
        if (!customLogoConfig.link) {
          createMessage.error('请输入链接网址');
          return false;
        }
        if (!/^https?:\/\//.test(customLogoConfig.link)) {
          createMessage.error('网址输入有误');
          return false;
        }
      }
    }
    return true;
  }
  //自定义logo end

  /**
   * 全景-保存编辑
   */
  function savePanoramaInfoClick() {
    if (saveBtnFlag.value) {
      return;
    }
    if (!validateCustomLogo()) {
      return;
    }
    saveBtnFlag.value = true;
    savePanoramaInfoApi(panoramaData.value)
      .then((data) => {
        if (data.code == 200) {
          createMessage.success('保存成功');
        }
        saveBtnFlag.value = false;
        emit('success', panoramaData.value);
      })
      .catch(() => {
        createMessage.error('保存失败');
        saveBtnFlag.value = false;
      });
    //closeModal();
    //emit('success');
  }
</script>
<style scoped>
  @import './pano-design.scss';
</style>
