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
              @click.stop="rightOpenForm('workInfo', '作品信息')"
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
        <div class="mb-10 rounded bg-black-#28 p-15" v-if="false">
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
                <div
                  class="mr-5 text-black-gray"
                  v-show="
                    panoramaData.vrPanoramaSetting?.customLogoConfig.customLogoConfig.logoType ==
                    'DEFAULT_LOGO'
                  "
                >
                  系统默认
                </div>
                <div
                  class="mr-5 text-black-gray"
                  v-show="
                    panoramaData.vrPanoramaSetting?.customLogoConfig.customLogoConfig.logoType ==
                    'CUSTOM_LOGO'
                  "
                >
                  自定义LOGO
                </div>
                <div
                  class="mr-5 text-black-gray"
                  v-show="
                    panoramaData.vrPanoramaSetting?.customLogoConfig.customLogoConfig.logoType ==
                    'NOT_DISPLAY'
                  "
                >
                  不显示LOGO
                </div>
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
              @click.stop="rightOpenForm('customLogo', '自定义LOGO')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              自定义LOGO
              <!-- <img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              /> -->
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
              @click.stop="rightOpenForm('sceneSelect', '场景选择')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              场景选择
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">{{
                  panoramaData.vrPanoramaSetting?.sceneSelectionSwitch ? '开启' : '关闭'
                }}</div>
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
              @click.stop="rightOpenForm('globalSwitch', '全局开关')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              全局开关
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">设置</div>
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
              @click.stop="rightOpenForm('interaction', '互动功能')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              互动功能
              <div class="flex-direction ml-auto flex">
                <div class="mr-5 text-black-gray">设置</div>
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
              @click.stop="rightOpenForm('pageColor', '界面配色')"
              class="fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
            >
              界面配色
              <!-- <img
                :src="getImageUrl('vip.png')"
                alt=""
                class="mx-5 h-16 w-16 flex-shrink-0 self-center"
              /> -->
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
          v-show="rightFormInfoSwitchStatus"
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
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'workInfo'">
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
                            maxLength="20"
                            role="combobox"
                            type="text"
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
                            v-if="panoramaData.vrPanorama.authorAvatar"
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                            :src="panoramaData.vrPanorama.authorAvatar"
                          />
                          <span v-else>先添加一张图片</span>
                        </div>
                      </div>
                      <div class="mt-10 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                          建议尺寸：256x256</div
                        ><button
                          @click="handleModalMaterial('avatar', 'ALL')"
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
                            :src="panoramaData.vrPanorama.coverImage"
                        /></div>
                      </div>
                      <div class="mt-10 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                          建议尺寸：512x512</div
                        ><button
                          @click="handleModalMaterial('cover', 'ALL')"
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
                          {{ panoramaData.vrPanorama.title.length }}/500</div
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
                          {{ panoramaData.vrPanorama.keyword.length }}/500</div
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
                          {{ panoramaData.vrPanorama.introduction.length }}/4000</div
                        >
                      </div>
                    </div>
                  </div>
                  <div class="mb-10 rounded bg-black-#28 p-15">
                    <div
                      class="flex cursor-pointer select-none items-center justify-between"
                      @click.stop="rightOpenOrShrink($event)"
                    >
                      <div class="flex-direction flex"> <div>作品摘要</div> </div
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
                      <div class="relative h-200">
                        <textarea
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          placeholder="请输入作品摘要，默认从作品简介开头提取200个字"
                          maxlength="255"
                          v-model="panoramaData.vrPanorama.workAbstract"
                        ></textarea>
                        <div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                        >
                          {{ panoramaData.vrPanorama.workAbstract.length }}/255</div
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
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'customLogo'">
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
                          v-model:value="panoramaData.vrPanoramaSetting.customLogoConfig.logoType"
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
                    v-show="panoramaData.vrPanoramaSetting?.customLogoConfig.logoType == 'CUSTOM_LOGO'"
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
                            v-if="panoramaData.vrPanoramaSetting?.customLogoConfig.cusLogo"
                            :src="panoramaData.vrPanoramaSetting?.customLogoConfig.cusLogo"
                            alt="请先添加一张图片"
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                          />
                          <span v-else>请先添加一张图片</span>
                          <img
                            v-if="panoramaData.vrPanoramaSetting?.customLogoConfig.cusLogo"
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
                          @click.stop="handleModalMaterial('customLogo', 'ALL')"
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
                              v-model:value="panoramaData.vrPanoramaSetting.customLogoConfig.scaleRatio"
                              placeholder="请输入缩放比例"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="mb-10 rounded bg-black-#28 p-15"
                    v-show="panoramaData.vrPanoramaSetting.customLogoConfig.logoType == 'CUSTOM_LOGO'"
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
                          v-model:value="panoramaData.vrPanoramaSetting.customLogoConfig.logoClickOperation"
                          placeholder="LOGO点击操作"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option value="NO_OPERATION">无操作</Select.Option>
                          <Select.Option value="OPEN_LINK">打开超链接网址</Select.Option>
                        </Select>
                      </div>
                      <div class="mt-20" v-show="panoramaData.vrPanoramaSetting.customLogoConfig.logoClickOperation == 'OPEN_LINK'"
                        >网址：</div
                      >
                      <div
                        class="mt-10"
                        v-show="panoramaData.vrPanoramaSetting.customLogoConfig.logoClickOperation == 'OPEN_LINK'"
                      >
                        <div class="relative h-115">
                          <a-textarea
                            @change="linkChange"
                            v-model:value="panoramaData.vrPanoramaSetting.customLogoConfig.link"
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
                            v-model:value="panoramaData.vrPanoramaSetting.customLogoConfig.linkOpenType"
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
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'globalSwitch'">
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
                        >公开作品
                        <Switch
                          :class="
                            panoramaData.vrPanorama.openWork ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanorama.openWork"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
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
                        v-show="panoramaData.vrPanoramaSetting.introductionSwitch"
                        class="mt-20 flex items-center justify-between"
                      >
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          @click="handleModalMaterial('jianjieIcon', 'ALL')"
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
                      <div class="mt-20 flex items-center justify-between"
                        >VR模式
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.vrModeSwitch ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.vrModeSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        视角切换选择
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.viewpointSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.viewpointSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div
                          >陀螺仪图标<span class="Tip-wfKVt cLnSgJ ml-5 text-sm text-black-gray"
                            >(仅手机端有效）</span
                          >
                        </div>
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.showGyroscopeIcon ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.showGyroscopeIcon"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div
                          >陀螺仪开关<span class="Tip-wfKVt cLnSgJ ml-5 text-sm text-black-gray"
                            >(仅手机端有效）</span
                          >
                        </div>
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.gyroscopeSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.gyroscopeSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        开启后打开作品时默认启用陀螺仪功能
                      </div>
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
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.bgColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="panoramaData.vrPanoramaSetting.backgroundColor"
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('bgColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.backgroundColor
                                "
                              ></div>
                              <div class="ml-10">{{
                                panoramaData.vrPanoramaSetting.backgroundColor
                              }}</div>
                            </div>
                          </Popover>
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
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'interaction'">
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
                        >启用功能
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.shareSwitch ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.shareSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.shareSwitch"
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            :src="panoramaData.vrPanoramaSetting.shareLogo"
                          /><img
                            @click.stop="restDefaultLogoData('SHARE')"
                            :src="getImageUrl('rest.png')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.shareSwitch"
                        class="mt-20 flex items-center justify-between"
                      >
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          @click="handleModalMaterial('shareLogo', 'ALL')"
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
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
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
                        >启用功能
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.likeSwitch ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.likeSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>

                      <div
                        v-show="panoramaData.vrPanoramaSetting.likeSwitch"
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            :src="panoramaData.vrPanoramaSetting.likeLogo"
                          />
                          <img
                            @click.stop="restDefaultLogoData('LIKE')"
                            :src="getImageUrl('rest.png')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.likeSwitch"
                        class="mt-20 flex items-center justify-between"
                      >
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          @click="handleModalMaterial('likeLogo', 'ALL')"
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
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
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
                        >启用功能
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.messageSwitch ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.messageSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.messageSwitch"
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded mt-20 h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            class="Image-bQSkvr hyFyhU h-40 w-40"
                            :src="panoramaData.vrPanoramaSetting.messageLogo"
                          />
                          <img
                            @click.stop="restDefaultLogoData('MESSAGE')"
                            :src="getImageUrl('rest.png')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.messageSwitch"
                        class="mt-20 flex items-center justify-between"
                      >
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          @click="handleModalMaterial('messageLogo', 'ALL')"
                          class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          编辑图标
                        </button>
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.messageSwitch"
                        class="mt-20 flex items-center justify-between"
                        >场景中默认显示留言内容
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.displayMessageSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.displayMessageSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                      <div
                        v-show="panoramaData.vrPanoramaSetting.messageSwitch"
                        class="mt-20 flex items-center justify-between"
                        >留言审核
                        <Switch
                          :class="panoramaData.vrPanoramaSetting.messageReview ? 'switch-blue' : ''"
                          v-model:checked="panoramaData.vrPanoramaSetting.messageReview"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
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

          <!--场景设置-->
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'sceneSelect'">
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
                  <div
                    class="mb-10 flex h-50 items-center justify-between rounded bg-black-#28 px-10"
                  >
                    <div>启用功能</div>
                    <Switch
                      :class="
                        panoramaData.vrPanoramaSetting.sceneSelectionSwitch ? 'switch-blue' : ''
                      "
                      v-model:checked="panoramaData.vrPanoramaSetting.sceneSelectionSwitch"
                      :checked-children="checkedChildren"
                      :un-checked-children="unCheckedChildren"
                    />
                  </div>
                  <div
                    v-show="panoramaData.vrPanoramaSetting.sceneSelectionSwitch"
                    class="mb-10 rounded bg-black-#28 p-15"
                  >
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>图标设置</div>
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
                        class="relative w-full bg-black text-black-gray text-sm border border-dark rounded h-70"
                      >
                        <div class="absolute inset-3 flex items-center justify-center">
                          <img
                            :src="
                              panoramaData.vrPanoramaSetting.sceneSelectionLogo ||
                              getImageUrl('scene.png')
                            "
                            class="Image-bQSkvr hyFyhU max-h-full max-w-full"
                          /><img
                            @click.stop="restDefaultLogoData('SCENE')"
                            :src="getImageUrl('rest.png')"
                            class="Icon-dCXBMr bFdKfA absolute right-2 top-2 cursor-pointer rounded-xs hover:bg-blue"
                          />
                        </div>
                      </div>
                      <div class="mt-20 flex items-center justify-between">
                        <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                          >建议尺寸：80 X 80
                        </div>
                        <button
                          @click="handleModalMaterial('sceneSelectionLogo', 'ALL')"
                          class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                        >
                          编辑图标
                        </button>
                      </div>
                    </div>
                  </div>
                  <div
                    v-show="panoramaData.vrPanoramaSetting.sceneSelectionSwitch"
                    class="mb-10 rounded bg-black-#28 p-15"
                  >
                    <div
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between"
                    >
                      <div class="flex-direction flex">
                        <div>选择栏设置</div>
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
                      <!-- <div class="mt-20 flex items-center justify-between"
                        >切换分组时选中第一个场景
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.sceneSelectionSwitch ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.sceneSelectionSwitch"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div> -->
                      <div class="mt-20 flex items-center justify-between"
                        >打开作品时显示场景选择栏
                        <Switch
                          :class="
                            panoramaData.vrPanoramaSetting.sceneSelectionBar ? 'switch-blue' : ''
                          "
                          v-model:checked="panoramaData.vrPanoramaSetting.sceneSelectionBar"
                          :checked-children="checkedChildren"
                          :un-checked-children="unCheckedChildren"
                        />
                      </div>
                    </div>
                  </div>
                  <!-- <div 
                    v-show="panoramaData.vrPanoramaSetting.sceneSelectionSwitch"
                    class="mb-10 rounded bg-black-#28 p-15">
                    <div 
                      @click.stop="rightOpenOrShrink($event)"
                      class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>场景设置</div>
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
                        <div class="flex">
                          <div>初始场景</div>
                          <div
                            class="Tip-wfKVt cLnSgJ ml-5 self-end text-sm text-sm text-black-gray"
                          >
                            打开作品时，默认展示的场景
                          </div>
                        </div>
                        <div
                          class="relative w-full bg-black text-black-gray text-sm border border-dark rounded h-70 mt-10"
                        >
                          <div class="absolute inset-3 flex items-center justify-center">
                            <img
                              class="Image-bQSkvr hyFyhU h-50 w-50"
                              size="50"
                              src="./720漫游编辑-MrGuo_files/thumb(2).jpg"
                              type="1"
                              draggable="false"
                            />
                            <div class="ml-10 flex flex-col items-start">
                              <div class="w-140 truncate"> 6a744e7e1e860e56d876be9e61e928d2 </div>
                              <div class="mt-5 flex items-center">
                                <button
                                  class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                                >
                                  选择场景
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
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
                    height: 712px;
                    transform: translateY(0px);
                  "
                ></div>
              </div>
            </div>
          </div>
          <!-- 界面配色-->
          <div class="flex-grow" v-show="rightFormInfoSwitchType == 'pageColor'">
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
                        <div>整体界面配色</div>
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
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>字体默认颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('fontDefaultColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.fontDefaultColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontDefaultColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('fontDefaultColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color:' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontDefaultColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontDefaultColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>字体选中颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('fontSelectColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.fontSelectColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontSelectColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('fontSelectColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontSelectColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.fontSelectColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>图标默认颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('iconDefaultColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.iconDefaultColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconDefaultColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('iconDefaultColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconDefaultColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconDefaultColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>图标选中颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('iconSelectColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.iconSelectColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconSelectColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('iconSelectColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconSelectColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.iconSelectColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>

                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>按钮默认颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('buttonDefaultColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.buttonDefaultColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonDefaultColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>

                            <div
                              @click.stop="openColorPicker('buttonDefaultColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonDefaultColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonDefaultColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>按钮选中颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('buttonSelectColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.buttonSelectColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonSelectColor
                                "
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>
                            <div
                              @click.stop="openColorPicker('buttonSelectColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color:' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonSelectColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.buttonSelectColor
                                }}
                              </div>
                            </div>
                          </Popover>
                        </div>
                      </div>
                      <div class="mb-20">
                        <div class="mb-10 flex items-center">
                          <div>背景颜色</div>
                          <svg
                            @click.stop="handleRestPageColor('backgroundColor')"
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
                          </svg>
                        </div>
                        <div class="relative">
                          <Popover
                            trigger="click"
                            v-model:open="colorPickerPopover.backgroundColor"
                            @open-change="popoverOpenChange"
                          >
                            <template #content>
                              <Sketch
                                :isObj="true"
                                :color="sketchBackgroundColor"
                                :alpha="true"
                                :predefine="predefineColors"
                                @close="colorPickerClose"
                                @update:color="handleColorConfirm"
                              />
                            </template>
                            <div
                              @click.stop="openColorPicker('backgroundColor')"
                              class="flex h-30 w-full cursor-pointer items-center rounded border border-dark bg-black px-10"
                            >
                              <div
                                class="h-16 w-16"
                                :style="
                                  'background-color: ' +
                                  panoramaData.vrPanoramaSetting.pageColorConfig?.backgroundColor
                                "
                              ></div>
                              <div class="ml-10">
                                {{ sketchBackgroundColor.hex6 }}
                              </div>
                            </div>
                          </Popover>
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
                    height: 0px;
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
  <!---对话框 Modal-->
  <modalContextHolder />
</template>
<script lang="ts" setup>
  import { ref, nextTick, h, reactive, defineProps, computed, watchEffect, watch } from 'vue';
  import MaterialIndex from '@/views/material/index.vue';
  import { useModal } from '/@/components/Modal';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import { Sketch } from '/@/components/ColorPicker';
  import { rgbToHex, hexToRGBA } from '/@/utils/color';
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
  import { listAllVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import {
    predefineColors,
    redSceneGroupSvgEvent,
    rightFormInfoOpenOrFold,
    rightOpenOrShrink,
    checkedChildren,
    unCheckedChildren
  } from '../minix/common';
  import { DefaultImageEnum } from '@/modules/pano/enum/panoramaEnum';

  const { createMessage } = useMessage();
  const [modal, modalContextHolder] = Modal.useModal();

  const panoramaStore = usePanoramaStoreWithOut();

  const emit = defineEmits(['success', 'cancel']);

  const panoramaData = ref();
  panoramaData.value = panoramaStore.getPanoramaData;
  const isDataChange = ref(false);

  watch(
    panoramaData.value,
    (newValue, oldValue) => {
      isDataChange.value = true;
    },
    { deep: true },
  );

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

  //颜色组件气泡卡片对象
  let colorPickerPopover = reactive({
    bgColor: false,
    fontDefaultColor: false,
    fontSelectColor: false,
    iconDefaultColor: false,
    iconSelectColor: false,
    buttonDefaultColor: false,
    buttonSelectColor: false,
    backgroundColor: false,
  });
  const showColorPickerBusType = ref('');
  const sketchBackgroundColor = ref({
    r: 0,
    g: 0,
    b: 0,
    a: 0.3,
    hex6: '#000000',
  });
  let underCaseKeys = [
    'bg_color',
    'font_default_color',
    'font_select_color',
    'icon_default_color',
    'icon_select_color',
    'button_default_color',
    'button_select_color',
    'background_color',
  ];
  let pageDefaultColors = reactive([]);

  init();

  async function init() {
    // console.log('收到数据', props.data);
    retrieveVrCategoryAllApi().then((result) => {
      vrCategoryIdOptions.value = result;
    });
    listAllVrDefaultLogoApi().then((result) => {
      vrDefaultLogos = result;
    });

    listByUnderCaseKeySysDataDictApi(underCaseKeys).then((result) => {
      pageDefaultColors = result;
    });
    initDefaultLogoData();
    initDefaultPageColorData();
  }

  //获取本地图片
  function getImageUrl(url) {
    if (url.startsWith('http') || url.startsWith('https')) {
      return url;
    }
    const path = new URL(`../../../assets/images/pano/design/${url}`, import.meta.url);
    return path.href;
  }

  function rightOpenForm(type: string, title: string) {
    isDataChange.value = false;
    rightFormInfoSwitchStatus.value = rightFormInfoSwitchStatus.value ? false : true;
    rightFormInfoSwitchTitle.value = title;
    rightFormInfoSwitchType.value = type;
    let piniaPanoData = panoramaStore.getPanoramaData;
    panoramaData.value.vrPanorama = piniaPanoData.vrPanorama;
    panoramaData.value.vrPanoramaSetting = piniaPanoData.vrPanoramaSetting;
    customLogoConfig = panoramaData.value.vrPanoramaSetting?.customLogoConfig;
    nextTick(() => {
      redSceneGroupSvgEvent();
    });
  }

  //点击相关按钮 展示|隐藏表单
  function rightCloseFormInfoSwitchClick() {
    if (isDataChange.value) {
      modal.confirm({
        title: '提示',
        icon: h(ExclamationCircleOutlined),
        content: '有未经保存的改动将丢失,是否继续?',
        okText: '确定',
        cancelText: '取消',
        onOk() {
          rightFormInfoSwitchStatus.value = rightFormInfoSwitchStatus.value ? false : true;
          isDataChange.value = false;

          const copyData = panoramaStore.getCopiedData;
          console.log(copyData.vrPanoramaSetting)
          panoramaData.value.vrPanorama = copyData.vrPanorama;
          panoramaData.value.vrPanoramaSetting = copyData.vrPanoramaSetting;
          panoramaStore.setPanoramaData(panoramaData.value);
          emit('cancel');
        },
        onCancel() {},
      });
      return;
    }

    isDataChange.value = false;
    rightFormInfoSwitchStatus.value = rightFormInfoSwitchStatus.value ? false : true;
  }

  /**
   * 初始化数据默认图标
   */
  function initDefaultLogoData() {
    if (!panoramaData.value.vrPanoramaSetting.introductionLogo) {
      const introductionIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.INTRODUCE);
      if (introductionIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.introductionLogo =
          vrDefaultLogos[introductionIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.shareLogo) {
      const shareIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.SHARE);
      if (shareIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.shareLogo = vrDefaultLogos[shareIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.messageLogo) {
      const messageIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.MESSAGE);
      if (messageIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.messageLogo = vrDefaultLogos[messageIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.likeLogo) {
      const likeIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.LIKE);
      if (likeIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.likeLogo = vrDefaultLogos[likeIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.sceneSelectionLogo) {
      const sceneSelectionIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.SCENE);
      if (sceneSelectionIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.sceneSelectionLogo =
          vrDefaultLogos[sceneSelectionIndex].logoUrl;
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

      if (logoType === 'SHARE') {
        panoramaData.value.vrPanoramaSetting.shareLogo = vrDefaultLogos[dataIndex].logoUrl;
      }

      if (logoType === 'LIKE') {
        panoramaData.value.vrPanoramaSetting.likeLogo = vrDefaultLogos[dataIndex].logoUrl;
      }

      if (logoType === 'MESSAGE') {
        panoramaData.value.vrPanoramaSetting.messageLogo = vrDefaultLogos[dataIndex].logoUrl;
      }

      if (logoType === 'SCENE') {
        panoramaData.value.vrPanoramaSetting.sceneSelectionLogo = vrDefaultLogos[dataIndex].logoUrl;
      }
    }
  }

  /**
   * 初始化数据默认页面颜色
   */
  function initDefaultPageColorData() {
    let panoramaSetting = panoramaData.value.vrPanoramaSetting;
    if (!panoramaSetting.pageColorConfig) {
      panoramaSetting.pageColorConfig = {
        fontDefaultColor: '',
        fontSelectColor: '',
        iconDefaultColor: '',
        iconSelectColor: '',
        buttonDefaultColor: '',
        buttonSelectColor: '',
        backgroundColor: '',
      };
      //设置默认颜色
      let colorConfig = panoramaData.value.vrPanoramaSetting.pageColorConfig;
      for (let key in colorConfig) {
        for (let obj of pageDefaultColors) {
          if (key == obj.camelCaseKey) {
            colorConfig[key] = obj.value;
            continue;
          }
        }
      }
    }

    //设置页面背景颜色
    if (!panoramaData.value.vrPanoramaSetting.backgroundColor) {
      for (let obj of pageDefaultColors) {
        if ('bgColor' == obj.camelCaseKey) {
          panoramaData.value.vrPanoramaSetting.backgroundColor = obj.value;
          break;
        }
      }
    }
    //设置页面背景颜色  的rgba值
    setsketchBackgroundColor(panoramaSetting.pageColorConfig.backgroundColor);
  }

  //重置颜色
  function handleRestPageColor(colorType: string) {
    //设置默认颜色
    let colorConfig = panoramaData.value.vrPanoramaSetting.pageColorConfig;
    for (let key in colorConfig) {
      for (let obj of pageDefaultColors) {
        if (key == obj.camelCaseKey && obj.camelCaseKey == colorType) {
          colorConfig[key] = obj.value;
          break;
        }
      }
    }
    if ('backgroundColor' == colorType) {
      for (let obj of pageDefaultColors) {
        if ('backgroundColor' == obj.camelCaseKey) {
          setsketchBackgroundColor(obj.value);
          break;
        }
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
    let thumbnail = rowsData[0].thUrl;
    if (selectMaterType.value == 'avatar') {
      panoramaData.value.vrPanorama.authorAvatar = thumbnail;
    } else if (selectMaterType.value == 'cover') {
      panoramaData.value.vrPanorama.coverImage = thumbnail;
    } else if (selectMaterType.value == 'customLogo') {
      customLogoConfig.cusLogo = thumbnail;
    } else if (selectMaterType.value == 'jianjieIcon') {
      panoramaData.value.vrPanoramaSetting.introductionLogo = thumbnail;
    } else if (selectMaterType.value == 'shareLogo') {
      panoramaData.value.vrPanoramaSetting.shareLogo = thumbnail;
    } else if (selectMaterType.value == 'likeLogo') {
      panoramaData.value.vrPanoramaSetting.likeLogo = thumbnail;
    } else if (selectMaterType.value == 'messageLogo') {
      panoramaData.value.vrPanoramaSetting.messageLogo = thumbnail;
    } else if (selectMaterType.value == 'sceneSelectionLogo') {
      panoramaData.value.vrPanoramaSetting.sceneSelectionLogo = thumbnail;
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

  //全局设置 begin
  function openColorPicker(busType: string) {
    showColorPickerBusType.value = busType;
    for (let key in colorPickerPopover) {
      if (key == showColorPickerBusType.value) {
        colorPickerPopover[key] = true;
      }
    }
  }

  //关闭选择颜色
  function colorPickerClose() {
    for (let key in colorPickerPopover) {
      if (typeof colorPickerPopover[key] === 'boolean' && colorPickerPopover[key] == true) {
        colorPickerPopover[key] = false;
      }
    }
  }

  //选择颜色确定
  function handleColorConfirm(colorObj) {
    console.log(colorObj);
    colorPickerClose();

    if (showColorPickerBusType.value == 'bgColor') {
      panoramaData.value.vrPanoramaSetting.backgroundColor = colorObj.hex6;
    } else if (showColorPickerBusType.value == 'backgroundColor') {
      setsketchBackgroundColor(colorObj);
    } else {
      let colorConfig = panoramaData.value.vrPanoramaSetting.pageColorConfig;
      for (let key in colorConfig) {
        if (key == showColorPickerBusType.value) {
          colorConfig[key] = colorObj.hex6;
        }
      }
    }
  }

  function setsketchBackgroundColor(color) {
    let rgbas = {};
    if (typeof color === 'string') {
      if (color.startsWith('#')) {
        sketchBackgroundColor.value.hex6 = color;
        color = hexToRGBA(color, 0.3);
      }
      rgbas = color.substring(5, color.length - 1).split(',');
      sketchBackgroundColor.value.hex6 = rgbToHex(rgbas[0], rgbas[1], rgbas[2]);
      panoramaData.value.vrPanoramaSetting.pageColorConfig.backgroundColor = color;
    } else {
      rgbas = color.rgba.substring(5, color.rgba.length - 1).split(',');
      sketchBackgroundColor.value.hex6 = color.hex6;
      panoramaData.value.vrPanoramaSetting.pageColorConfig.backgroundColor = color.rgba;
    }
    sketchBackgroundColor.value.r = rgbas[0];
    sketchBackgroundColor.value.g = rgbas[1];
    sketchBackgroundColor.value.b = rgbas[2];
    sketchBackgroundColor.value.a = rgbas[3];
  }
  /**
   * 颜色选择popover 组件显示隐藏的回调
   */
  function popoverOpenChange(visible) {
    if (!visible) {
      colorPickerClose();
    }
  }
  //全局设置 end

  /**
   * 全景-保存编辑
   */
  function savePanoramaInfoClick() {
    if (!validateCustomLogo()) {
      return;
    }

    if (!panoramaData.value.vrPanorama.workAbstract) {
      let len = panoramaData.value.vrPanorama.introduction.length;
      let aLen = len < 200 ? len : 200;
      panoramaData.value.vrPanorama.workAbstract =
        panoramaData.value.vrPanorama.introduction.substring(0, aLen);
    }
    emit('success');
    rightFormInfoSwitchStatus.value = false;
  }
</script>
<style scoped>
  @import '../css/pano-design.scss';
  @import '../css/globalSetting.scss';
</style>
@/modules/pano/enum/panoramaEnum