<template>
  <BasicModal
    v-bind="$attrs"
    @register="register"
    :showCancelBtn="false"
    :defaultFullscreen="true"
    :showOkBtn="false"
    :canFullscreen="true"
    :closable="false"
    :destroyOnClose="true"
    title="全景设计"
  >
    <div id="app">
      <div class="fixed inset-0 flex flex-col bg-black px-10 pt-15 pb-10 text-base text-white">
        <div class="relative flex h-30 items-center justify-center"
          ><a
            @click="quitDesign"
            class="Button-jTjrsS fToPnQ flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
            ><img :src="getImageUrl('quit.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">退出</div>
          </a>
          <!-- <button
            class="Button-jTjrsS fToPnQ ml-10 flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
          >
            <img :src="getImageUrl('muban.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">模板：经典1.0</div>
          </button>
          <a
            class="BorderedButton-bOPeGP cVKQYs ml-10 flex-shrink-0 flex items-center justify-center rounded outline outline-1 focus:outline px-10 text-orange bg-orange bg-opacity-10 hover:text-orange-active h-30 text-base"
            target="_blank"
            ><img
              :src="getImageUrl('vip.png')"
              alt=""
              class="mx-5 h-16 w-16 flex-shrink-0 self-center"
            />
            <div class="ml-5">开通会员服务，解锁全部模板功能</div>
          </a> -->
          <div id="Button-jTjrsS" class="absolute inline-flex items-center justify-center">
            <button
              class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
            >
              基础设置
            </button>
            <!-- <button
              class="Button-jTjrsS fToPnQ ml-10 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
            >
              沙盘编辑
            </button> -->
          </div>
          <button
            @click.stop="handleShareClick"
            class="Button-jTjrsS fToPnQ ml-auto flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
          >
            <img :src="getImageUrl('code_share.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">分享</div>
          </button>
          <button
            @click.stop="handlePreviewPano"
            class="Button-jTjrsS fToPnQ ml-10 flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
          >
            <img :src="getImageUrl('yulan.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">预览</div>
          </button>
          <button
            @click.stop="savePanoramaInfoClick"
            class="Button-jTjrsS fToPnQ ml-10 flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
          >
            <img :src="getImageUrl('baocun.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">保存</div>
          </button>
        </div>
        <div class="mt-15 flex flex-1">
          <div class="flex w-40 flex-shrink-0 flex-col">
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
                <Tooltip placement="right" v-for="(item, index) in panoFunMenu" :key="index">
                  <template #title>{{ item.prompt }}</template>
                  <div class="mb-5" @click="funMenuClick(item, index)" :data-index="index">
                    <a
                      aria-current="page"
                      class="relative flex w-40 flex-col items-center justify-center rounded py-5"
                      :class="
                        panoFunMenuSelIndex == index
                          ? 'bg-blue text-white'
                          : 'text-black-gray hover:bg-black-border'
                      "
                      ><img
                        :src="getImageUrl(item.menuImg)"
                        alt=""
                        class="Toolbar__Img-elPZQG hVqGve"
                      />
                      <div class="text-sm">{{ item.menuName }}</div>
                    </a>
                  </div>
                </Tooltip>
                <!-- <div class="mb-5">
                  <a
                    aria-current="page"
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 bg-blue text-white"
                    ><img
                      :src="getImageUrl('global.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">全局</div>
                  </a>
                </div>
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('shijiao.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">视角</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('redian.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">热点</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('tuceng.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">图层</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('yinyue.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">音乐</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('daolan.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">导览</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('texiao.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">特效</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('zhezhao.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">遮罩</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('shapan.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">沙盘</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('zimu.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">字幕</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('biaochi.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">标尺</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('duibi.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">对比</div>
                  </a></div
                >
                <div class="mb-5"
                  ><a
                    class="relative flex w-40 flex-col items-center justify-center rounded py-5 text-black-gray hover:bg-black-border"
                    ><img
                      :src="getImageUrl('zhibeizheng.png')"
                      alt=""
                      class="Toolbar__Img-elPZQG hVqGve"
                    />
                    <div class="text-sm">指北针</div>
                  </a></div
                > -->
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
          <div class="mx-10 flex flex-grow flex-col">
            <div
              class="relative flex flex-grow items-center justify-center overflow-hidden rounded bg-black-#28"
            >
              <div class="absolute inset-0 flex items-center justify-center py-10">
                <div
                  class="relative flex items-center justify-center overflow-hidden rounded"
                  style="position: absolute; inset: 0px"
                >
                  <div class="absolute inset-0 viewer-container" id="krp">
                    <div id="panoramaViewer" class="canvas-box" v-show="currentSceneImage"> </div>
                  </div>
                  <!---字幕-->
                  <!-- <div class="absolute top-0 left-0 right-0">
                    <div class="height: 30px; overflow: hidden;">
                      <div
                        class="pointer-events: auto; transform: translateY(0px); transition: transform 0.3s linear 0s;"
                      >
                        <div
                          class="pano-notice-bar block-horizontal-layout block-align-center subtitles-text"
                          style="
                            background: rgba(0, 0, 0, 0.5);
                            height: 30px;
                            font-size: 16px;
                            letter-spacing: 0px;
                          "
                        >
                          <a class="pano-notice-bar-content">
                            字幕字幕字幕字幕字幕字幕字幕字幕字幕字幕字幕字幕
                          </a>
                        </div>
                      </div>
                    </div>
                  </div> -->
                  <div class="absolute flex left-10 bottom-0">
                    <div
                      @click.stop="handleSceneChoice"
                      v-show="panoramaData.vrPanoramaSetting?.sceneSelectionSwitch"
                      class="Theme8CustomButton css-1r5ng6f"
                      ><img
                        :src="
                          panoramaData.vrPanoramaSetting?.sceneSelectionLogo ||
                          getImageUrl('scene.png')
                        "
                        class="Theme8CustomButtonImgWp"
                        alt=""
                      />
                      <div
                        class="Theme8CustomText"
                        :style="
                          'color:' +
                          panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                        "
                        >场景选择</div
                      >
                    </div>
                  </div>
                  <!--场景展示-->
                  <div class="absolute right-0 left-0 bottom-100" v-show="showSceneEffect">
                    <div class="MenuController">
                      <div class="ImageMenu isOpen">
                        <div
                          class="ImageMenuBg"
                          :style="'background:' + pageColorConfig?.backgroundColor"
                        >
                          <div>
                            <div style="overflow: hidden">
                              <div
                                class="innerWrapperClass"
                                style="
                                  transform: translate3d(396px, 0px, 0px);
                                  transition: transform 0.1s ease-out 0s;
                                  pointer-events: all;
                                "
                              >
                                <div class="itemsWp">
                                  <div
                                    @click.stop="handleSceneClick(item, index)"
                                    style="user-select: none"
                                    v-for="(item, index) in panoSceneData"
                                  >
                                    <div
                                      class="ImageMenuItem"
                                      :class="panoSceneSelectIndex == index ? 'selected' : ''"
                                      :style="
                                        panoSceneSelectIndex == index
                                          ? 'border-color: ' + pageColorConfig.fontSelectColor
                                          : 'border-color: ' + pageColorConfig.fontDefaultColor
                                      "
                                    >
                                      <div
                                        class="ImageMenuContent"
                                        :style="'background-image: url(' + item.sceneCover + ');'"
                                      >
                                        <div class="ImageMenuText css-sz498t">
                                          <div style="margin: 0px 5px">
                                            <div
                                              class="MarqueeDefault"
                                              :style="'color: ' + pageColorConfig.fontDefaultColor"
                                            >
                                              {{ item.sceneName }}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="TextMenu isOpen" v-show="childrenGroups.length > 0">
                        <div
                          class="TextMenuBg"
                          :style="'background:' + pageColorConfig?.backgroundColor"
                        >
                          <div>
                            <div style="overflow: hidden">
                              <div
                                class="innerWrapperClass"
                                style="
                                  transform: translate3d(379px, 0px, 0px);
                                  transition: transform 0.1s ease-out 0s;
                                  pointer-events: all;
                                "
                              >
                                <div class="itemsWp">
                                  <div
                                    @click.stop="handleGroupClick(item, index)"
                                    style="user-select: none"
                                    v-for="(item, index) in childrenGroups"
                                  >
                                    <div
                                      class="TextMenuItem css-8qrg5a"
                                      :class="panoTwoGroupSelectIndex == index ? 'selected' : ''"
                                      :style="
                                        panoTwoGroupSelectIndex == index
                                          ? 'border-color: ' + pageColorConfig.fontSelectColor
                                          : ''
                                      "
                                    >
                                      <div
                                        class="MarqueeDefault"
                                        :style="'color: ' + pageColorConfig.fontDefaultColor"
                                      >
                                        {{ item.groupName }}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="TextMenu isOpen">
                        <div
                          class="TextMenuBg"
                          :style="'background:' + pageColorConfig?.backgroundColor"
                        >
                          <div>
                            <div style="overflow: hidden">
                              <div
                                class="innerWrapperClass"
                                style="
                                  transform: translate3d(380px, 0px, 0px);
                                  transition: transform 0.1s ease-out 0s;
                                  pointer-events: all;
                                "
                              >
                                <div class="itemsWp">
                                  <div
                                    @click.stop="handleGroupClick(item, index)"
                                    style="user-select: none"
                                    v-for="(item, index) in panoramaData.vrPanoramaGroup"
                                  >
                                    <div
                                      class="TextMenuItem css-8qrg5a"
                                      :class="panoFirstGroupSelectIndex == index ? 'selected' : ''"
                                      :style="
                                        panoFirstGroupSelectIndex == index
                                          ? 'border-color: ' + pageColorConfig.fontSelectColor
                                          : ''
                                      "
                                    >
                                      <div
                                        class="MarqueeDefault"
                                        :style="'color: ' + pageColorConfig.fontDefaultColor"
                                      >
                                        {{ item.groupName }}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="absolute top-35 left-20">
                    <div
                      class="mb-15 flex items-center"
                      :style="
                        'color:' + panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                      "
                    >
                      <div v-if="panoramaData.vrPanoramaSetting?.showCreatorNickname" class="mr-20"
                        >创作者：{{
                          panoramaData.vrPanorama ? panoramaData.vrPanorama.author : ''
                        }}</div
                      >
                      <div v-if="panoramaData.vrPanoramaSetting?.pageViewSwitch"
                        >人气：{{
                          panoramaData.vrPanorama ? panoramaData.vrPanorama.pageView : ''
                        }}</div
                      >
                    </div>
                    <img
                      v-if="
                        panoramaData.vrPanoramaSetting?.customLogoConfig.logoType == 'DEFAULT_LOGO'
                      "
                      width="60px"
                      height="60px"
                      :src="systemDefaultLogo"
                      class="Image-bQSkvr hyFyhU max-h-[100px] max-w-[100px]"
                    />
                    <img
                      v-else-if="
                        panoramaData.vrPanoramaSetting?.customLogoConfig.logoType == 'CUSTOM_LOGO'
                      "
                      :src="panoramaData.vrPanoramaSetting?.customLogoConfig.cusLogo"
                      :style="
                        'transform: scale(' +
                        panoramaData.vrPanoramaSetting?.customLogoConfig.scaleRatio / 100 +
                        ');transform-origin: left top;'
                      "
                      class="Image-bQSkvr hyFyhU max-h-[100px] max-w-[100px]"
                    />
                  </div>
                  <div class="absolute right-15 top-35 flex flex-col">
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.fullScreenSwitch"
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      :style="
                        'background-color: ' +
                        panoramaData.vrPanoramaSetting?.pageColorConfig.backgroundColor
                      "
                    >
                      <svg
                        t="1718957699198"
                        class="icon"
                        viewBox="0 0 1024 1024"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        p-id="2543"
                        width="20"
                        height="20"
                      >
                        <path
                          d="M547.4 197.4v46l200.3 0.1L546.1 444l32.4 32.6 201.9-200.7v200.9h46V197.5zM471.4 584.4l-32.6-32.6L243.6 747V547.9h-46v278.7h279v-46H275z"
                          p-id="2544"
                          :fill="panoramaData.vrPanoramaSetting?.pageColorConfig.iconDefaultColor"
                        />
                      </svg>
                    </div>
                    <div
                      v-show="
                        panoSceneData?.length > 0
                          ? panoSceneData[panoSceneSelectIndex].audio
                          : false
                      "
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      :style="
                        'background-color: ' +
                        panoramaData.vrPanoramaSetting?.pageColorConfig.backgroundColor
                      "
                    >
                      <svg
                        t="1719019564696"
                        class="icon"
                        viewBox="0 0 1024 1024"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        p-id="8445"
                        width="24"
                        height="24"
                      >
                        <path
                          d="M881.66796875 695.77929688c-1.23046875-12.65625-5.18554688-24.52148438-11.07421875-35.41992188h1.14257813V188.2109375c0-20.30273438-9.84375-39.63867188-26.98242188-53.0859375C823.74804688 118.77734375 795.0078125 113.06445312 767.76171875 119.83203125L394.578125 213.61132812c-35.06835938 8.7890625-58.62304688 36.2109375-58.62304688 68.29101563v414.58007813c-24.2578125-12.04101563-53.52539063-17.84179688-84.46289062-14.85351563-74.97070313 7.3828125-131.04492188 63.28125-125.06835938 124.8046875 5.625 56.953125 62.578125 98.87695313 130.60546876 98.87695313 5.36132813 0 10.81054688-0.26367188 16.25976562-0.79101563 74.97070313-7.3828125 131.04492188-63.28125 125.06835938-124.71679688 0-0.26367188-0.08789063-0.52734375-0.08789063-0.79101562h0.79101562V452.84960937l409.74609376-101.51367187V607.80078125c-22.06054688-8.7890625-47.37304688-12.74414063-73.91601563-10.10742188-74.97070313 7.3828125-131.04492188 63.28125-125.06835938 124.80468751 5.625 56.953125 62.578125 98.87695313 130.60546876 98.87695312 5.36132813 0 10.81054688-0.26367188 16.25976562-0.79101562 74.8828125-7.3828125 130.95703125-63.36914063 124.98046875-124.8046875zM267.13671875 841.85351563c-39.7265625 3.8671875-75.41015625-15.1171875-77.95898438-41.48437501-2.54882813-26.3671875 28.74023438-51.94335938 68.46679688-55.8984375 3.42773438-0.3515625 6.85546875-0.52734375 10.28320313-0.52734375 35.33203125 0 65.30273438 17.9296875 67.67578124 42.01171875 2.54882813 26.3671875-28.74023438 51.94335938-68.46679687 55.8984375z m131.8359375-451.84570313v-108.10546875c0-0.79101563 2.8125-5.09765625 10.8984375-7.11914063l373.27148438-93.69140624c9.31640625-2.37304688 18.28125 0.17578125 22.85156249 3.77929687 1.84570313 1.49414063 2.72460938 2.8125 2.72460938 3.33984375v100.28320313L398.97265625 390.0078125z m351.47460938 367.734375c-39.81445313 3.8671875-75.41015625-15.1171875-77.95898438-41.484375-2.54882813-26.3671875 28.74023438-51.94335938 68.46679688-55.8984375 3.42773438-0.3515625 6.85546875-0.52734375 10.28320312-0.52734375 35.33203125 0 65.30273438 17.9296875 67.67578125 42.01171875 2.54882813 26.45507813-28.74023438 52.03125-68.46679688 55.8984375z"
                          :fill="panoramaData.vrPanoramaSetting?.pageColorConfig.iconDefaultColor"
                          p-id="8446"
                        />
                      </svg>
                    </div>
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.vrModeSwitch"
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      :style="
                        'background-color: ' +
                        panoramaData.vrPanoramaSetting?.pageColorConfig.backgroundColor
                      "
                    >
                      <svg width="20" height="20" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <path
                          :fill="panoramaData.vrPanoramaSetting?.pageColorConfig.iconDefaultColor"
                          fill-rule="evenodd"
                          d="m13.095 16.19-2.478-3.431-.617-.854-.617.854-2.478 3.432H0V3.81h20v12.38h-6.905ZM10 10.198 6.393 15.19H1V4.81h18v10.38h-5.393L10 10.198Zm-4.762 1.232a2.381 2.381 0 1 0 0-4.762 2.381 2.381 0 0 0 0 4.762Zm11.905-2.381a2.381 2.381 0 1 1-4.762 0 2.381 2.381 0 0 1 4.762 0ZM6.214 8.07q.405.405.405.977t-.405.976q-.404.405-.976.405t-.977-.405q-.404-.404-.404-.976t.404-.977q.405-.404.977-.404t.976.404Zm9.929.977q0-.572-.405-.977-.404-.404-.976-.404t-.977.404q-.404.405-.404.977t.404.976q.405.405.977.405t.976-.405q.405-.404.405-.976Z"
                        />
                      </svg>
                    </div>
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.viewpointSwitch"
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      :style="
                        'background-color: ' +
                        panoramaData.vrPanoramaSetting?.pageColorConfig.backgroundColor
                      "
                    >
                      <svg width="20" height="20" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <path
                          :fill="panoramaData.vrPanoramaSetting?.pageColorConfig.iconDefaultColor"
                          fill-rule="evenodd"
                          d="M10 15.532q-3.844 0-8.381-5.337l-.265-.312.254-.322Q5.628 4.468 10 4.468q4.371 0 8.392 5.093l.254.322-.265.312Q13.844 15.532 10 15.532Zm0-1q3.274 0 7.35-4.672Q13.752 5.468 10 5.468T2.65 9.86q4.076 4.672 7.35 4.672Zm3.097-4.661a3.097 3.097 0 1 1-6.194 0 3.097 3.097 0 0 1 6.194 0Zm-1 0q0-.868-.614-1.483-.614-.614-1.483-.614-.868 0-1.483.614-.614.615-.614 1.483 0 .869.614 1.483.615.614 1.483.614.869 0 1.483-.614.614-.614.614-1.483Z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div style="display: flex; position: absolute; right: 20px; bottom: 5px">
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.introductionSwitch"
                      class="ml-30 flex flex-col items-center"
                      ><img
                        :src="
                          panoramaData.vrPanoramaSetting?.introductionLogo ||
                          getImageUrl('jianjie.png')
                        "
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div
                        class="mt-5 text-sm"
                        :style="
                          'color:' +
                          panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                        "
                        >简介</div
                      >
                    </div>
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.shareSwitch"
                      class="ml-30 flex flex-col items-center"
                      ><img
                        :src="panoramaData.vrPanoramaSetting?.shareLogo || getImageUrl('share.png')"
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div
                        class="mt-5 text-sm"
                        :style="
                          'color:' +
                          panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                        "
                        >分享</div
                      >
                    </div>
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.likeSwitch"
                      class="ml-30 flex flex-col items-center"
                      ><img
                        :src="
                          panoramaData.vrPanoramaSetting?.likeLogo || getImageUrl('dianzan.png')
                        "
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div
                        class="mt-5 text-sm"
                        :style="
                          'color:' +
                          panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                        "
                        >赞</div
                      >
                    </div>
                    <div
                      v-show="panoramaData.vrPanoramaSetting?.messageSwitch"
                      class="ml-30 flex flex-col items-center"
                      ><img
                        :src="
                          panoramaData.vrPanoramaSetting?.messageLogo || getImageUrl('liuyan.png')
                        "
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div
                        class="mt-5 text-sm"
                        :style="
                          'color:' +
                          panoramaData.vrPanoramaSetting?.pageColorConfig.fontDefaultColor
                        "
                        >留言</div
                      >
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="flex h-full items-center justify-center text-xl"
                v-show="!currentSceneImage"
              >
                请选择或添加一个场景
              </div>
            </div>
            <div class="mt-10 flex h-160 select-none">
              <div class="mr-5 flex flex-1 flex-col">
                <div class="flex h-30 items-center">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconArrow-iORbpK hYTnFv mx-10 rotate-90 transform rounded-xs bg-black-#34"
                    viewBox="0 0 1024 1024"
                  >
                    <defs />
                    <path
                      fill="#909090"
                      d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                    />
                  </svg>
                  <!--一级分组-->
                  <div class="flex h-full flex-grow items-center">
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
                        <div class="-ml-5 flex items-center">
                          <div
                            @dragstart="dragStart('GROUP', item, index, $event)"
                            @drop="dragDrop('GROUP', item, index, $event)"
                            @dragover.prevent
                            draggable="true"
                            @click.stop="handleGroupClick(item, index)"
                            v-for="(item, index) in panoramaData.vrPanoramaGroup"
                            :key="index"
                            :data-index="index"
                            :class="
                              panoFirstGroupSelectIndex == index
                                ? 'bg-black-#28'
                                : 'text-black-gray'
                            "
                            class="ml-5 flex h-30 max-w-[125px] cursor-pointer items-center rounded-t px-10 hover:bg-black-#34 focus:outline-none"
                          >
                            <div class="truncate">{{ item.groupName }}</div>
                            <div
                              class="ml-5 flex-shrink-0"
                              type="button"
                              role="button"
                              aria-label="open menu"
                              aria-haspopup="true"
                              data-toggle="true"
                              aria-expanded="false"
                              aria-labelledby="downshift-0-label"
                            >
                              <Popover trigger="click" :overlayStyle="popoverOverlayStyle">
                                <template #content>
                                  <div>
                                    <div
                                      @click.stop="addOrEditSceneGroupClick(1, index)"
                                      class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                      role="option"
                                      >修改分组
                                    </div>
                                    <div
                                      @click.stop="showGroupDeleteConfirm(1, index)"
                                      class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                      role="option"
                                      >删除分组
                                    </div>
                                    <!-- <div
                                      class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                      role="option"
                                      >一键排序
                                    </div> -->
                                  </div>
                                </template>
                                <svg
                                  @click.stop="handleGroupSvgClick(item, index)"
                                  width="16"
                                  height="16"
                                  xmlns:xlink="http://www.w3.org/1999/xlink"
                                  class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
                                >
                                  <defs>
                                    <path
                                      d="M2 0v2H0V0h2zm4 0v2H4V0h2zm4 0v2H8V0h2z"
                                      id="more_svg__a"
                                    />
                                  </defs>
                                  <g transform="translate(3 7)" fill="none" fill-rule="evenodd">
                                    <mask id="more_svg__b" fill="#fff">
                                      <use xlink:href="#more_svg__a" />
                                    </mask>
                                    <use fill="#FFF" xlink:href="#more_svg__a" />
                                    <path
                                      fill="#909090"
                                      mask="url(#more_svg__b)"
                                      d="M-8-11h25v25H-8z"
                                    />
                                  </g>
                                </svg>
                              </Popover>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        class="ScrollbarsHorizontal__TrackHorizontal-hiiDac dRnslv"
                        style="position: absolute; height: 6px"
                      >
                        <div
                          class="ScrollbarsHorizontal__ThumbHorizontal-ixMwst cRcCGG"
                          style="position: relative; display: block; height: 100%; width: 0px"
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
                    <div class="ml-20">
                      <svg
                        @click.stop="addOrEditSceneGroupClick(1, -1)"
                        width="16"
                        height="16"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        class="cursor-pointer select-none IconPlus-hmSMER gOPsnV"
                      >
                        <defs>
                          <path d="M6 0v4h4v2H6v4H4V6H0V4h4V0h2z" id="plus_svg__a" />
                        </defs>
                        <g transform="translate(3 3)" fill="none" fill-rule="evenodd">
                          <mask id="plus_svg__b" fill="#fff">
                            <use xlink:href="#plus_svg__a" />
                          </mask>
                          <use fill="#909090" xlink:href="#plus_svg__a" />
                          <path fill="#909090" mask="url(#plus_svg__b)" d="M-8-7h25v25H-8z" />
                        </g>
                      </svg>
                    </div>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconArrow-iORbpK hYTnFv ml-10 -rotate-90 transform rounded-xs bg-black-#34"
                    viewBox="0 0 1024 1024"
                  >
                    <defs />
                    <path
                      fill="#909090"
                      d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                    />
                  </svg>
                </div>
                <div class="flex flex-1 flex-col rounded bg-black-#28 p-10">
                  <div class="flex h-20 items-center">
                    <svg
                      width="16"
                      height="16"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      class="cursor-pointer select-none IconArrow-iORbpK hYTnFv mr-10 rotate-90 transform rounded-xs bg-black-#34"
                      viewBox="0 0 1024 1024"
                    >
                      <defs />
                      <path
                        fill="#909090"
                        d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                      />
                    </svg>
                    <!--二级分组-->
                    <div class="flex h-full flex-grow items-center">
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
                          <div class="-ml-20 flex items-center">
                            <div
                              @dragstart="dragStart('TWO_GROUP', item, index, $event)"
                              @drop="dragDrop('TWO_GROUP', item, index, $event)"
                              @dragover.prevent
                              draggable="true"
                              @click.stop="handleGroupClick(item, index)"
                              v-for="(item, index) in childrenGroups"
                              :key="index"
                              :class="
                                panoTwoGroupSelectIndex == index
                                  ? ''
                                  : 'text-black-gray hover:text-white'
                              "
                              class="ml-20 flex max-w-125px cursor-pointer items-center"
                            >
                              <div class="truncate">{{ item.groupName }}</div>
                              <div
                                class="ml-5 flex-shrink-0"
                                type="button"
                                role="button"
                                aria-label="open menu"
                                aria-haspopup="true"
                                data-toggle="true"
                                aria-expanded="false"
                                aria-labelledby="downshift-72-label"
                              >
                                <Popover trigger="click" :overlayStyle="popoverOverlayStyle">
                                  <template #content>
                                    <div>
                                      <div
                                        @click.stop="addOrEditSceneGroupClick(2, index)"
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >修改分组
                                      </div>
                                      <div
                                        @click.stop="showGroupDeleteConfirm(2, index)"
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >删除分组
                                      </div>
                                      <div
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >一键排序
                                      </div>
                                    </div>
                                  </template>
                                  <svg
                                    @click.stop="handleGroupSvgClick(item, index)"
                                    width="16"
                                    height="16"
                                    xmlns:xlink="http://www.w3.org/1999/xlink"
                                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
                                  >
                                    <defs>
                                      <path
                                        d="M2 0v2H0V0h2zm4 0v2H4V0h2zm4 0v2H8V0h2z"
                                        id="more_svg__a"
                                      />
                                    </defs>
                                    <g transform="translate(3 7)" fill="none" fill-rule="evenodd">
                                      <mask id="more_svg__b" fill="#fff">
                                        <use xlink:href="#more_svg__a" />
                                      </mask>
                                      <use fill="#FFF" xlink:href="#more_svg__a" />
                                      <path
                                        fill="#909090"
                                        mask="url(#more_svg__b)"
                                        d="M-8-11h25v25H-8z"
                                      />
                                    </g>
                                  </svg>
                                </Popover>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          class="ScrollbarsHorizontal__TrackHorizontal-hiiDac dRnslv"
                          style="position: absolute; height: 6px"
                        >
                          <div
                            class="ScrollbarsHorizontal__ThumbHorizontal-ixMwst cRcCGG"
                            style="position: relative; display: block; height: 100%; width: 0px"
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
                      <div class="ml-20">
                        <svg
                          @click.stop="addOrEditSceneGroupClick(2, -1)"
                          width="16"
                          height="16"
                          xmlns:xlink="http://www.w3.org/1999/xlink"
                          class="cursor-pointer select-none IconPlus-hmSMER gOPsnV"
                        >
                          <defs>
                            <path d="M6 0v4h4v2H6v4H4V6H0V4h4V0h2z" id="plus_svg__a" />
                          </defs>
                          <g transform="translate(3 3)" fill="none" fill-rule="evenodd">
                            <mask id="plus_svg__b" fill="#fff">
                              <use xlink:href="#plus_svg__a" />
                            </mask>
                            <use fill="#FFF" xlink:href="#plus_svg__a" />
                            <path fill="#909090" mask="url(#plus_svg__b)" d="M-8-7h25v25H-8z" />
                          </g>
                        </svg>
                      </div>
                    </div>
                    <svg
                      width="16"
                      height="16"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      class="cursor-pointer select-none IconArrow-iORbpK hYTnFv ml-10 -rotate-90 transform rounded-xs bg-black-#34"
                      viewBox="0 0 1024 1024"
                    >
                      <defs />
                      <path
                        fill="#909090"
                        d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                      />
                    </svg>
                  </div>
                  <div class="mt-auto flex h-80 items-center">
                    <div
                      class="mr-10 flex h-full w-16 cursor-pointer items-center rounded bg-black-#34"
                    >
                      <svg
                        width="16"
                        height="16"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        class="cursor-pointer select-none IconArrow-iORbpK hYTnFv rotate-90 transform"
                        viewBox="0 0 1024 1024"
                      >
                        <defs />
                        <path
                          fill="#909090"
                          d="M877.248 429.248 512 794.496 146.752 429.248l90.496-90.496L512 613.504l274.752-274.752 90.496 90.496z"
                        />
                      </svg>
                    </div>
                    <!--全景场景-->
                    <div class="flex h-full flex-grow items-center">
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
                          <div class="-ml-10 flex items-center">
                            <div
                              @dragstart="dragStart('SCENE', item, index, $event)"
                              @drop="dragDrop('SCENE', item, index, $event)"
                              @dragover.prevent
                              draggable="true"
                              @click.stop="handleSceneClick(item, index)"
                              :data-index="index"
                              v-for="(item, index) in panoSceneData"
                              :key="index"
                              class="relative ml-10 h-80 w-80 flex-shrink-0 rounded border-2 border-transparent focus:outline-none"
                              ><img
                                :class="panoSceneSelectIndex == index ? 'ring-2 ring-orange' : ''"
                                class="Image-bQSkvr hyFyhU h-full w-full rounded"
                                :src="item.sceneCover"
                                type="1"
                                size="80"
                                draggable="true"
                              />
                              <div
                                class="absolute bottom-0 left-0 right-0 truncate rounded-b bg-black-black bg-opacity-50 px-2 text-center text-sm"
                                title="sphere"
                                >{{ item.sceneName }}
                              </div>
                              <img
                                :src="getImageUrl('tupian_bs.png')"
                                draggable="true"
                                class="TypeMark__Icon-gZrabJ cOcOxF"
                              />
                              <div
                                class="absolute top-4 right-4 rounded bg-black-black bg-opacity-50 hover:bg-blue hover:opacity-100"
                                type="button"
                                role="button"
                                aria-label="open menu"
                                aria-haspopup="true"
                                data-toggle="true"
                                aria-expanded="false"
                                aria-labelledby="downshift-2-label"
                              >
                                <Popover trigger="click" :overlayStyle="popoverOverlayStyle">
                                  <template #content>
                                    <div>
                                      <div
                                        @click.stop="showUpdatePanoInfo(item)"
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >修改场景
                                      </div>
                                      <div
                                        @click.stop="handleSceneDeleteClick(item)"
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >删除场景
                                      </div>
                                      <!-- <div
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >复制场景
                                      </div> -->
                                    </div>
                                  </template>
                                  <svg
                                    @click.stop="handleSceneSvgClick(item, index)"
                                    width="16"
                                    height="16"
                                    xmlns:xlink="http://www.w3.org/1999/xlink"
                                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
                                  >
                                    <defs>
                                      <path
                                        d="M2 0v2H0V0h2zm4 0v2H4V0h2zm4 0v2H8V0h2z"
                                        id="more_svg__a"
                                      />
                                    </defs>
                                    <g transform="translate(3 7)" fill="none" fill-rule="evenodd">
                                      <mask id="more_svg__b" fill="#fff">
                                        <use xlink:href="#more_svg__a" />
                                      </mask>
                                      <use fill="#FFF" xlink:href="#more_svg__a" />
                                      <path
                                        fill="#909090"
                                        mask="url(#more_svg__b)"
                                        d="M-8-11h25v25H-8z"
                                      />
                                    </g>
                                  </svg>
                                </Popover>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          class="ScrollbarsHorizontal__TrackHorizontal-hiiDac dRnslv"
                          style="position: absolute; height: 6px"
                        >
                          <div
                            class="ScrollbarsHorizontal__ThumbHorizontal-ixMwst cRcCGG"
                            style="position: relative; display: block; height: 100%; width: 0px"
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
                    <div
                      class="ml-10 flex h-full w-16 cursor-pointer items-center rounded bg-black-#34"
                    >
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
                  </div>
                </div>
              </div>
              <div class="flex h-full w-90 flex-shrink-0 flex-col items-center justify-center">
                <div
                  class="mb-5 flex h-25 w-full cursor-pointer items-center justify-center rounded bg-black-#28 px-10 text-white hover:bg-black-#34"
                >
                  场景管理
                </div>
                <div
                  @click.stop="handleAddSceneClick"
                  class="flex w-full grow cursor-pointer flex-col items-center justify-center rounded bg-black-#28 hover:bg-black-#34"
                >
                  <img :src="getImageUrl('add_scene.png')" class="mb-5 h-25 w-25" alt="" />
                  <div>添加场景</div>
                </div>
              </div>
            </div>
          </div>
          <!--全景全局设置-->
          <GlobalSettings
            @success="saveSetting"
            @cancel="cancelSetting"
            v-if="panoramaData.vrPanorama && panoFunMenuSelType == MenuEnum.GLOBAL_SETTING"
          />
          <HotSetting
            @success="saveSetting"
            @cancel="cancelHotMarker"
            @add-marker="addHotMarker"
            @del-marker="delHotMarker"
            @update-marker="updateHotMarker"
            @copy-marker="copyHotMarker"
            ref="hotSettingRef"
            v-if="
              panoramaData.vrPanorama &&
              panoFunMenuSelType == MenuEnum.HOT_SETTING &&
              panoSceneData.length > 0
            "
          />
        </div>
      </div>
    </div>

    <div
      class="absolute left-1/2 top-65 -mr-1/2 -translate-x-1/2 transform text-base"
      style="z-index: 12000"
    >
      <div class="flex flex-col items-center"></div>
    </div>
    <div
      id="a11y-status-message"
      style="
        border: 0px;
        clip: rect(0px, 0px, 0px, 0px);
        height: 1px;
        margin: -1px;
        overflow: hidden;
        padding: 0px;
        position: absolute;
        width: 1px;
      "
    ></div>
    <!---添加分组Modal-->
    <Modal
      :title="bottomGroupOpenModalTitle"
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
    <!---对话框 Modal-->
    <modalContextHolder />
    <!--修改场景信息-->
    <VrUpdatePanoinfo @register="registerUpdatePanoInfo" @success="handleSceneUpdateSuccess" />
    <!--素材库组件-->
    <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
    <!--分享页面-->
    <SharePage @register="registerSharePage" />

    <div id="lorem-content">
      <img
        src="https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/66b9ba30f7af5bb327bcd285.png"
      />
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, nextTick, h, reactive, defineComponent, onMounted, watch } from 'vue';
  import { BasicModal, useModalInner, useModal } from '/@/components/Modal';
  import { Tooltip, Select, Modal, Input, Popover, Image } from 'ant-design-vue';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import VrUpdatePanoinfo from './update-panoinfo.vue';
  import GlobalSettings from './globalSettings.vue';
  import HotSetting from './hotSetting.vue';
  import MaterialIndex from '@/views/material/index.vue';
  import SharePage from './sharePage.vue';
  import { listAllVrFunMenuApi } from '@/api/pano/VrFunMenuApi';
  import {
    retrieveVrPanoramaInfoApi,
    savePanoramaInfoApi,
    idListApi,
  } from '@/api/pano/VrPanoramaApi';
  import { getOneByTypeVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { Viewer, events } from '@photo-sphere-viewer/core';
  import { AutorotatePlugin } from '@photo-sphere-viewer/autorotate-plugin';
  import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
  import { VirtualTourPlugin } from '@photo-sphere-viewer/virtual-tour-plugin';
  import '@photo-sphere-viewer/core/index.css';
  import '@photo-sphere-viewer/markers-plugin/index.css';
  import { hexToRGBA } from '/@/utils/color';
  import staticLogo from '@/assets/images/logo.png';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama.ts';
  import 'jquery-ui-dist/jquery-ui';
  import { nanoid } from 'nanoid';
  import { storeToRefs } from 'pinia';
  import { MenuEnum, MarkerAction, MarkerWay } from '@/enums/panoramaEnum';
  import { redSceneGroupSvgEvent, nextMarkerId } from './minix/common';

  const panoramaStore = usePanoramaStoreWithOut();
  const { currMarker, scene } = storeToRefs(panoramaStore);

  //热点标记组件ref
  const hotSettingRef = ref<any>();

  const { createMessage } = useMessage();
  const [modal, modalContextHolder] = Modal.useModal();
  //获取本地图片
  function getImageUrl(url) {
    if (url.startsWith('http') || url.startsWith('https')) {
      return url;
    }
    const path = new URL(`../../../assets/images/pano/design/${url}`, import.meta.url);
    return path.href;
  }

  const emit = defineEmits(['success', 'close', 'register']);
  let recordId: string;
  let systemDefaultLogo = ref(null);
  let saveBtnFlag = ref(false);
  //页面所有表单数据
  // 1、全景基本信息（所属当前全景）
  // 2、界面设置 （所属当前全景）
  // 3、一级分组（所属当前全景）
  // 4、二级分组（所属一级分组）
  // 5、全景场景集合（场景所属在一级分组和二级分组下
  const panoramaData = ref({});
  const pageColorConfig = ref();
  //后端提供的ID列表，每次请求都会是新的ID
  const panoIdData = ref([]);
  //全景分组表单属性
  const panoramaGroupForm = ref({
    id: null,
    groupName: null,
    level: null,
  });

  //左侧功能菜单
  const panoFunMenu = ref({});
  //左侧功能菜单当前选中的下标
  const panoFunMenuSelIndex = ref(0);
  const panoFunMenuSelType = ref(MenuEnum.GLOBAL_SETTING);
  //所有需要显示高亮色的元素class
  const iconClasss = [
    '.IconMore-iIkDoK',
    '.IconPlus-hmSMER',
    '.IconArrow-iORbpK',
    '.IconOff-gOYnoh',
    '.IconOn-hohULD',
    '.IconClose-cPStkx',
  ];
  //卡片样式
  const popoverOverlayStyle = reactive({
    zIndex: 1000,
  });
  //右侧表单显隐控制状态
  const rightFormInfoSwitchStatus = ref(false);
  //底部-分组相关变量
  const bottomGroupOpenModalTitle = ref<string>('');
  const bottomGroupOpenModalStatus = ref(false);
  const bottomGroupOpenModaOperationIndex = ref(-1);
  const operGroupName = ref('');
  const deletedGroupIds = ref([]);
  //底部-默认一级二级分组
  const defaultFirstGroups = ref({
    id: null,
    groupName: '默认分组',
    level: 1,
    sort: 0,
    children: [],
  });
  const childrenGroups = ref([]);
  const panoSceneData = ref([]);
  //底部-分组选中下标
  const panoFirstGroupSelectIndex = ref(0);
  const panoTwoGroupSelectIndex = ref(0);
  //底部-全景场景选中下标
  const panoSceneSelectIndex = ref(0);
  const currentSceneImage = ref('');
  const deletedSceneIds = ref([]);
  const showSceneEffect = ref(false);

  //预览分享使用，目前跳转到其它站点，可以在当前后台系统进行研发
  const siteDomain = ref('');
  const panoLink = ref('');

  // 拖动元素变量
  const draggedItem = ref(null);
  const draggedType = ref(null);
  const draggedIndex = ref(-1);

  //全景viewer 实例
  let viewer = null;
  let markersPlugin = ref(null);
  let deletedMarkerIds = ref([]);
  let currViewerPosition = reactive({
    yaw: 0,
    pitch: 0,
  });

  //数据初始化
  const [register, { closeModal, setModalProps }] = useModalInner(async (data) => {
    console.log('子组件打印从父组件传递过来的值');
    console.log(data.data.id);
    // 主键ID
    recordId = data.data?.id || null;
    await initData();
    nextTick(() => {
      redSceneGroupSvgEvent();
      initPanoramaViewer();
    });
  });

  // 修改场景弹窗
  const [registerUpdatePanoInfo, { openModal: openModalUpdatePanoInfo }] = useModal();
  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();
  //分享页面弹窗
  const [registerSharePage, { openModal: openSharePage }] = useModal();

  //初始化数据
  async function initData() {
    panoFunMenu.value = await listAllVrFunMenuApi();
    panoIdData.value = await idListApi();

    if (recordId) {
      panoramaData.value = await retrieveVrPanoramaInfoApi(recordId);
      let data = panoramaData.value;
      panoramaStore.setPanoramaData(panoramaData.value);

      let isExists = data.vrPanoramaGroup.length > 0;
      let isExistsChildren = false;
      if (isExists) {
        isExistsChildren = data.vrPanoramaGroup[0].children.length > 0;
      } else {
        //默认一级分组
        defaultFirstGroups.value.id = await getId();
        panoramaData.value.vrPanoramaGroup.push(defaultFirstGroups.value);
      }
      if (isExists && isExistsChildren) {
        childrenGroups.value = data.vrPanoramaGroup[0].children;
      }
      //获取默认场景
      if (isExists) {
        let groupId = null;
        if (isExistsChildren) {
          groupId = data.vrPanoramaGroup[0].children[0].id;
        } else {
          groupId = data.vrPanoramaGroup[0].id;
        }
        panoSceneData.value = data.vrPanoramaScene.filter((item) => item.groupId == groupId);
        currentSceneImage.value =
          panoSceneData.value.length > 0 ? panoSceneData.value[0].sceneImage : null;

        panoramaStore.setScene(panoSceneData.value.length > 0 ? panoSceneData.value[0] : null);
      }
    }
    //系统默认logo
    getOneByTypeVrDefaultLogoApi('DEFAULT_LOGO').then((result) => {
      systemDefaultLogo.value = result?.logoUrl || staticLogo;
    });

    //修改背景色只有四16进制才修改
    let backgroundColor = panoramaData.value.vrPanoramaSetting.pageColorConfig.backgroundColor;
    if (backgroundColor.startsWith('#')) {
      panoramaData.value.vrPanoramaSetting.pageColorConfig.backgroundColor = hexToRGBA(
        backgroundColor,
        0.3,
      );
    }
    pageColorConfig.value = panoramaData.value.vrPanoramaSetting?.pageColorConfig;
  }

  async function handlePreviewPano() {
    if (!recordId) {
      createMessage.error('全景参数错误');
      return;
    }
    const dictList = await listByUnderCaseKeySysDataDictApi(['pano_link', 'site_domain']);
    dictList.forEach((item) => {
      if (item.underCaseKey === 'pano_link') {
        panoLink.value = item.value.replace('{recordId}', recordId);
      }
      if (item.underCaseKey === 'site_domain') {
        siteDomain.value = item.value;
      }
    });
    panoLink.value = siteDomain.value + panoLink.value;
    window.open(panoLink.value, '_blank');
  }

  /**
   * 获取id,用后及删
   */
  async function getId() {
    if (panoIdData.value.length <= 0) {
      panoIdData.value = await idListApi();
    }
    let id = panoIdData.value[0].id;
    panoIdData.value.splice(0, 1);
    return id;
  }

  /**
   * 获取当前选中分组ID,有二级返回二级否则一级
   */
  function getSelectGroupId() {
    let isData = childrenGroups.value.length > 0;
    let groupId = isData
      ? childrenGroups.value[panoTwoGroupSelectIndex.value].id
      : panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].id;
    return groupId;
  }

  /**
   * 选中的一级分组下是否存在二级分组
   */
  function isExistsTwoGroup(groupIndex) {
    let data = panoramaData.value;
    return data.vrPanoramaGroup[groupIndex].children.length > 0;
  }

  /**
   * 底部-分组切换事件
   * @param item 数据
   * @param index 下标
   */
  function handleGroupClick(item, index) {
    let scenes = panoramaData.value.vrPanoramaScene;
    let groups = panoramaData.value.vrPanoramaGroup[index];
    if (item.level == 1) {
      panoFirstGroupSelectIndex.value = index;
      panoTwoGroupSelectIndex.value = 0;
      childrenGroups.value = panoramaData.value.vrPanoramaGroup[index].children;
      if (childrenGroups.value.length > 0) {
        let groupId = childrenGroups.value[0].id;
        panoSceneData.value = scenes.filter((item) => item.groupId == groupId);
      } else {
        let groupId = groups.id;
        panoSceneData.value = scenes.filter((item) => item.groupId == groupId);
      }
    } else {
      panoTwoGroupSelectIndex.value = index;
      if (childrenGroups.value.length > 0) {
        let groupId = childrenGroups.value[index].id;
        panoSceneData.value = scenes.filter((item) => item.groupId == groupId);
      } else {
        panoSceneData.value = [];
      }
    }
    nextTick(() => {
      redSceneGroupSvgEvent();
    });
    panoSceneSelectIndex.value = 0;
    //处理全景业务
    if (panoSceneData.value.length > 0) {
      currentSceneImage.value = panoSceneData.value[0].sceneImage;
      panoramaStore.setScene(panoSceneData.value[0]);
    } else {
      currentSceneImage.value = '';
      panoramaStore.setScene(null);
    }

    viewerDestroy();
    initPanoramaViewer();
  }
  //底部-分组svg点击事件
  function handleGroupSvgClick(item, index) {
    console.log(item.level);
  }

  /**
   * 底部-添加|修改场景分组点击事件
   * @param level 等级
   * @param index 编辑数据下标，新增时为-1或者小于0
   */
  function addOrEditSceneGroupClick(level: number, index: number) {
    bottomGroupOpenModaOperationIndex.value = index;
    if (index >= 0) {
      bottomGroupOpenModalTitle.value = '修改分组';
      if (level == 1) {
        panoramaGroupForm.value = panoramaData.value.vrPanoramaGroup[index];
        operGroupName.value = panoramaData.value.vrPanoramaGroup[index].groupName;
      } else {
        panoramaGroupForm.value = childrenGroups.value[index];
        operGroupName.value = childrenGroups.value[index].groupName;
      }
    } else {
      bottomGroupOpenModalTitle.value = level == 1 ? '创建一级分组' : '创建二级分组';
    }
    bottomGroupOpenModalStatus.value = true;
    panoramaGroupForm.value.level = level;
  }

  /**
   * 底部-分组模态框确定按钮事件
   */
  async function bottomGroupOpenModalOkClick() {
    let isExistChildren = childrenGroups.value.length > 0;

    let editIndex = bottomGroupOpenModaOperationIndex.value;
    panoramaGroupForm.value.groupName = operGroupName.value;
    if (editIndex >= 0) {
      //判断分组等级，更新分组数据
      if (panoramaGroupForm.value.level == 1) {
        panoramaData.value.vrPanoramaGroup[editIndex] = panoramaGroupForm.value;
      } else {
        panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children[editIndex] =
          panoramaGroupForm.value;
        childrenGroups.value[editIndex] = panoramaGroupForm.value;
      }
    } else {
      //增加分组
      if (!panoramaGroupForm.value.id) {
        panoramaGroupForm.value.id = await getId();
      }
      if (panoramaGroupForm.value.level == 1) {
        panoramaGroupForm.value.children = [];
        panoramaData.value.vrPanoramaGroup.push(panoramaGroupForm.value);
      } else {
        let groupId = panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].id;
        panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children.push(
          panoramaGroupForm.value,
        );
        childrenGroups.value =
          panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children;
        const isExistPano = panoSceneData.value.length > 0;
        //判断是否有场景数据&无二级分组，如果有则把场景数据放在刚刚添加的分组下
        if (isExistPano && !isExistChildren) {
          let twoGroupId = childrenGroups.value[0].id;
          panoramaData.value.vrPanoramaScene.forEach((pItem) => {
            if (pItem.groupId === groupId) {
              pItem.groupId = twoGroupId;
            }
          });
          panoSceneData.value = panoramaData.value.vrPanoramaScene.filter(
            (pItem) => pItem.groupId == twoGroupId,
          );
          panoramaStore.setScene(panoSceneData.value[0]);
        }
      }
    }
    operGroupName.value = '';
    panoramaGroupForm.value = {};
    bottomGroupOpenModalStatus.value = false;
  }

  /**
   * 底部-分组模态框取消按钮事件
   */
  function bottomGroupOpenModalCancelClick() {
    bottomGroupOpenModalStatus.value = false;
    bottomGroupOpenModaOperationIndex.value = -1;
    operGroupName.value = '';
    panoramaGroupForm.value = {};
  }

  /**
   * 删除分组modal 提示框
   */
  function showGroupDeleteConfirm(level: number, index: number) {
    let modalContent =
      level == 1
        ? '分组下二级分组及场景也都将会被删除，确认删除？'
        : '分组下所有场景也都将会被删除，确认删除？';
    modal.confirm({
      title: '确定删除分组',
      icon: h(ExclamationCircleOutlined),
      content: modalContent,
      okText: '确定',
      cancelText: '取消',
      onOk() {
        handleGroupDeleteClick(level, index);
      },
      onCancel() {},
    });
  }

  /**
   * 底部-分组删除事件
   * @param level 等级
   * @param index 删除数据下标
   */
  function handleGroupDeleteClick(level: number, index: number) {
    let groups = panoramaData.value.vrPanoramaGroup;
    if (level == 1) {
      if (groups.length == 1) {
        createMessage.error('必须保留一个分组');
        return;
      }
      let groupId = groups[index].id;
      deletedGroupIds.value.push(groupId);
      let isExists = groups[index].children.length > 0;
      if (isExists) {
        groups[index].children.forEach((item) => {
          deletedGroupIds.value.push(item.id);
        });
      }
      groups.splice(index, 1);
      //是否选中分组
      if (index < panoFirstGroupSelectIndex.value) {
        panoFirstGroupSelectIndex.value = panoFirstGroupSelectIndex.value - 1;
      } else if (index == panoFirstGroupSelectIndex.value) {
        panoFirstGroupSelectIndex.value = 0;
        panoSceneSelectIndex.value = 0;
      }
      panoTwoGroupSelectIndex.value = 0;
    } else {
      deletedGroupIds.value.push(childrenGroups.value[index].id);
      groups[panoFirstGroupSelectIndex.value].children.splice(index, 1);
      if (index < panoTwoGroupSelectIndex.value) {
        panoTwoGroupSelectIndex.value = panoTwoGroupSelectIndex.value - 1;
      } else if (index == panoTwoGroupSelectIndex.value) {
        panoTwoGroupSelectIndex.value = 0;
        panoSceneSelectIndex.value = 0;
      }
    }
    childrenGroups.value = groups[panoFirstGroupSelectIndex.value].children;
    handleSceneDeleteByGroupId();
  }

  /**
   * 添加场景按钮
   */
  function handleAddSceneClick() {
    openModalMaterialIndex(true, {
      data: {
        //queryMediaType: 'image',
        // categoryType: 'USER',
        //rowSelectType: 'radio',
        queryClassified: 'panorama',
      },
    });
  }

  /**
   * 确定选择场景
   */
  async function handleSelectMateriaSuccess(rowsData) {
    console.log('选择的数据', rowsData);
    let groupId = getSelectGroupId();
    //thumbnail,directUrl ,originalFilename
    //audioAutoPlay, audioLoopPlay groupId, panoramaId sceneCover sceneImage sceneName
    rowsData.forEach(async (rec) => {
      let sceneId = await getId();
      panoramaData.value.vrPanoramaScene.push({
        id: sceneId,
        audioAutoPlay: true,
        audioLoopPlay: true,
        groupId: groupId,
        sceneCover: rec.thumbnail,
        sceneImage: rec.directUrl,
        sceneName: rec.originalFilename,
      });
    });
    let sceneLength = panoSceneData.value.length <= 1;
    let scenes = panoramaData.value.vrPanoramaScene;
    panoSceneData.value = scenes.filter((item) => item.groupId == groupId);
    if (sceneLength) {
      //只有一条数据时重新初始化
      currentSceneImage.value = panoSceneData.value[0].sceneImage;
      panoramaStore.setScene(panoSceneData.value[0]);
      restViewer();
    }
  }

  /**
   * 删除场景,通过场景ID删除场景
   */
  function handleSceneDeleteClick(item) {
    modal.confirm({
      title: '确定删除场景',
      icon: h(ExclamationCircleOutlined),
      content: h(
        'div',
        { style: 'color:black;z-index: 1032 !important' },
        '场景下所有相关的数据也都将会被删除，确认删除？',
      ),
      okText: '确定',
      cancelText: '取消',
      onOk() {
        //删除场景业务代码
        let scenes = panoramaData.value.vrPanoramaScene;
        deletedSceneIds.value.push(item.id);
        let currIndex = panoSceneSelectIndex.value;
        let delSceneId = item.id;
        let currSceneId = panoSceneData.value[panoSceneSelectIndex.value].id;
        let delIndex = -1;
        for (let i = 0; i < scenes.length; i++) {
          if (scenes[i].id === item.id) {
            delIndex = i;
            break;
          }
        }
        //删除数据的下标
        let delSceneDataIndex = panoSceneData.value.findIndex((item) => item.id == delSceneId);
        panoramaData.value.vrPanoramaScene.splice(delIndex, 1);
        let groupId = getSelectGroupId();
        panoSceneData.value = scenes.filter((item) => item.groupId == groupId);

        //当前场景是否选中的情况
        if (currSceneId == item.id) {
          panoSceneSelectIndex.value = 0;
          let firstSceneObj = panoSceneData.value.length > 0 ? panoSceneData.value[0] : null;
          currentSceneImage.value = firstSceneObj?.sceneImage;
          restViewer();
        } else {
          if (delSceneDataIndex < currIndex) {
            panoSceneSelectIndex.value = panoSceneSelectIndex.value - 1;
          }
        }
      },
      onCancel() {},
    });
  }

  /**
   * 删除场景,通过分组ID删除场景
   */
  function handleSceneDeleteByGroupId() {
    let scenes = panoramaData.value.vrPanoramaScene;
    //根据相同的id删除
    deletedGroupIds.value.forEach((groupId) => {
      for (let s = 0; s < scenes.length; s++) {
        if (scenes[s].groupId === groupId) {
          deletedSceneIds.value.push(scenes[s].id);
        }
      }
    });

    //删除场景数据
    panoramaData.value.vrPanoramaScene = panoramaData.value.vrPanoramaScene.filter(
      (item) => !deletedSceneIds.value.includes(item.id),
    );
    let groupId = getSelectGroupId();
    panoSceneData.value = scenes.filter((item) => item.groupId == groupId);
    let sceneObj = panoSceneData.value[panoSceneSelectIndex.value];
    currentSceneImage.value = sceneObj?.sceneImage;
    restViewer();
  }

  /**
   * 打开修改场景信息
   */
  function showUpdatePanoInfo(obj) {
    let sceneData = panoramaData.value.vrPanoramaScene.filter((item) => item.id == obj.id);
    openModalUpdatePanoInfo(true, {
      data: sceneData[0],
    });
  }

  /**
   * 修改场景信息确定事件
   * @param result 子组件传递回来的值
   */
  function handleSceneUpdateSuccess(result) {
    let callbackData = {};
    Object.assign(callbackData, JSON.parse(JSON.stringify(result)));
    const index = panoramaData.value.vrPanoramaScene.findIndex(
      (item) => item.id == callbackData.id,
    );
    panoramaData.value.vrPanoramaScene[index] = callbackData;
    const showIndex = panoSceneData.value.findIndex((item) => item.id == callbackData.id);
    panoSceneData.value[showIndex] = callbackData;
    //判断当前场景是否选中的情况，选择则更新场景
    let updateSceneObj = panoSceneData.value[panoSceneSelectIndex.value];
    if (updateSceneObj.id == callbackData.id) {
      currentSceneImage.value = updateSceneObj.sceneImage;
      restViewer();
    }
  }

  //底部-场景图点击事件
  function handleSceneClick(item, index) {
    console.log(index);
    panoSceneSelectIndex.value = index;
    currentSceneImage.value = item.sceneImage;
    panoramaStore.setScene(item);
    viewerDestroy();
    initPanoramaViewer();
  }

  //拖动元素开始  begin

  function dragStart(type, item, index, event) {
    draggedItem.value = item;
    draggedType.value = type;
    draggedIndex.value = index;
    // event.dataTransfer.effectAllowed = 'move';
    // event.dataTransfer.setData('id', item.id);
  }

  function dragDrop(type, item, index, event) {
    // const id = event.dataTransfer.getData('id');
    let panoData = panoramaData.value;
    //拖动不同的元素不同业务
    if (draggedType.value == 'SCENE') {
      if (type === 'SCENE') {
        //排序
        if (draggedIndex.value !== index) {
          const source = panoSceneData.value[draggedIndex.value];
          panoSceneData.value.splice(draggedIndex.value, 1);
          panoSceneData.value.splice(index, 0, source);
          panoSceneSelectIndex.value =
            panoSceneSelectIndex.value == draggedIndex.value ? index : panoSceneSelectIndex.value;
        }
        return;
      }
      let groupId = null;
      if (type === 'GROUP') {
        let isExists = isExistsTwoGroup(index);
        groupId = isExists ? panoData.vrPanoramaGroup[index].children[0].id : item.id;
      } else if (type === 'TWO_GROUP') {
        //放入二级分组
        groupId = item.id;
      }
      //修改场景数据
      panoData.vrPanoramaScene.forEach((sItem) => {
        if (sItem.id == draggedItem.value.id) {
          sItem.groupId = groupId;
          return;
        }
      });
      panoSceneData.value.splice(draggedIndex.value, 1);
    } else if (draggedType.value == 'TWO_GROUP') {
      if (type === 'GROUP') {
        let groupId = panoData.vrPanoramaGroup[index].id;
        draggedItem.value.parentId = groupId;
        panoData.vrPanoramaGroup[index].children.push(draggedItem.value);
        childrenGroups.value.splice(draggedIndex.value, 1);
      }

      //排序
      if (draggedIndex.value !== index) {
        const source = childrenGroups.value[draggedIndex.value];
        childrenGroups.value.splice(draggedIndex.value, 1);
        childrenGroups.value.splice(index, 0, source);
        panoTwoGroupSelectIndex.value =
          panoTwoGroupSelectIndex.value == draggedIndex.value
            ? index
            : panoTwoGroupSelectIndex.value;
        //赋值到原始数据
        panoData.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children = childrenGroups.value;
      }
    } else if (draggedType.value == 'GROUP') {
      //排序
      if (draggedIndex.value !== index) {
        const source = panoData.vrPanoramaGroup[draggedIndex.value];
        panoData.vrPanoramaGroup.splice(draggedIndex.value, 1);
        panoData.vrPanoramaGroup.splice(index, 0, source);
        // 排序变化后目标对象的索引变成源对象的索引
        panoFirstGroupSelectIndex.value =
          panoFirstGroupSelectIndex.value == draggedIndex.value
            ? index
            : panoFirstGroupSelectIndex.value;
      }
    }
  }

  //拖动元素结束  end

  function handleSceneChoice() {
    showSceneEffect.value = showSceneEffect.value ? false : true;
  }

  //底部-场景svg点击事件
  function handleSceneSvgClick(item, index) {
    console.log(index);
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

  // 全景图展示 begin
  function initPanoramaViewer() {
    viewer = new Viewer({
      container: document.querySelector('#panoramaViewer'),
      panorama: currentSceneImage.value,
      //panorama: getImageUrl('test_scene.jpg'),
      // panorama:
      //   'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/666eea2aa17940a71ec36ee8.jpg',
      caption: 'Parc national du Mercantour <b>&copy; Damien Sorel</b>',
      minFov: 30,
      maxFov: 90,
      touchmoveTwoFingers: false,
      mousewheelCtrlKey: false, //无需ctrl + 鼠标滚动缩放
      navbar: false,
      loadingImg: 'src/assets/images/logo.png',
      loadingTxt: '加载中...',
      lang: {
        loadError: '无法加载全景图',
        webglError: '您的浏览器似乎不支持WebGL',
      },
      plugins: [
        // [
        //   AutorotatePlugin,
        //   {
        //     autostartDelay: 2000,
        //     autorotatePitch: '1deg',
        //     autorotateSpeed: '0.5rpm',
        //   },
        // ],
        [
          MarkersPlugin,
          {
            markers: [
              // {
              //   id: 'text',
              //   position: { yaw: 0, pitch: 0 },
              //   // html: document.getElementById('lorem-content').innerHTML,
              //   videoLayer: 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/66bacb1cf7af858ffc45d2d5.mp4',
              //   anchor: 'center center',
              //   size: { width: 400, height: 400 },
              //   style: {
              //   },
              //   tooltip: {
              //     content: 'An HTML marker',
              //     position: 'top center',
              //   },
              // },
            ],
          },
        ],
      ],
    });
    markersPlugin.value = viewer.getPlugin(MarkersPlugin);
    panoramaEventListener();
  }

  /**
   * 全景事件
   */
  function panoramaEventListener() {
    //双击时缩放到光标位置。
    viewer.addEventListener('dblclick', ({ data }) => {
      viewer.animate({
        yaw: data.yaw,
        pitch: data.pitch,
        zoom: 100,
        speed: 1000,
      });
    });

    //当全景图像已经加载并且观看者准备好执行第一次渲染时触发一次。
    viewer.addEventListener(
      'ready',
      () => {
        let position = viewer.getPosition();
        currViewerPosition.yaw = position.yaw;
        currViewerPosition.pitch = position.pitch;
        panoramaStore.setViewerPosition(currViewerPosition);
        initSceneHotMarker();
      },
      { once: true },
    );

    //当视图偏航和/或俯仰改变时触发。
    viewer.addEventListener('position-updated', ({ position }) => {
      currViewerPosition.yaw = position.yaw;
      currViewerPosition.pitch = position.pitch;
      panoramaStore.setViewerPosition(currViewerPosition);
    });

    //远离、标记触发
    markersPlugin.value.addEventListener('leave-marker', ({ marker, visible }) => {
      // console.log(`Marker ${marker.id} is ${visible ? 'visible' : 'not visible'}`);
    });

    markersPlugin.value.addEventListener('select-marker', ({ marker }) => {
      const currMarker = panoramaStore.getCurrMarker;
      if (hotSettingRef.value.isOpenForm() && currMarker.elementId === marker.id) {
        return;
      }
      //是否改变数据
      const isChangeHot = hotSettingRef.value.isChangeHot();
      console.log('是否改变', isChangeHot);
      if (isChangeHot) {
        modal.confirm({
          title: '提示',
          icon: h(ExclamationCircleOutlined),
          content: '有未经保存的改动将丢失,是否继续?',
          okText: '确定',
          cancelText: '取消',
          onOk() {
            restCurrUpdateHotMarker();
            getCurrentMarker();
            return;
          },
          onCancel() {},
        });
        return;
      }

      //是否新增数据
      const isAdd = hotSettingRef.value.isAddHot();
      console.log('是否新增', isAdd);
      if (isAdd) {
        modal.confirm({
          title: '提示',
          icon: h(ExclamationCircleOutlined),
          content: '有未经保存的改动将丢失,是否继续?',
          okText: '确定',
          cancelText: '取消',
          onOk() {
            delMarkerPLuginHotMarker();
            getCurrentMarker();
            return;
          },
          onCancel() {},
        });
        return;
      }
      getCurrentMarker();
    });
  }

  /**
   * 获取最后点击的热点进行修改
   */
  function getCurrentMarker() {
    let currentMarker = markersPlugin.value.getCurrentMarker();
    let mk = currentMarker.config.data.mk;
    mk.action = MarkerAction.UPDATE;
    panoramaStore.setCurrMarker(mk);
    //调用子组件方法，没用监听
    hotSettingRef.value.handerSelectMarker();
  }

  /**
   * 重置当前修改的热点标记
   */
  function restCurrUpdateHotMarker() {
    const markerObj = hotSettingRef.value.getOriginAndCurrMarker();
    console.log('重置标记点', markerObj)
    //直接删除后新增标记
    delMarkerPLuginHotMarker();
    if (markerObj.oldValue.action) {
      console.log('存在旧的数据')
      addOrUpdateHotMarker({ flag: true, marker: markerObj.oldValue });
    }
  }

  /**
   * 初始化场景热点标记
   */
  function initSceneHotMarker() {
    if (panoFunMenuSelType.value == MenuEnum.HOT_SETTING) {
      let currSceneMarkers = panoramaStore.getMarkersBySceneId;
      let mks = [];
      currSceneMarkers.forEach((item) => {
        let mk = setMarker(item);
        mks.push(mk);
      });
      markersPlugin.value.setMarkers(mks);
      markersPlugin.value.showAllTooltips();
      console.log('初始化场景热点标记');
    }
  }

  watch(
    currMarker,
    (newValue, oldValue) => {
      if (panoFunMenuSelType.value == MenuEnum.HOT_SETTING) {
        markerValueChange(newValue, oldValue);
      }
    },
    { deep: true },
  );

  function setMarker(currMarker: Object) {
    let mk = {
      id: currMarker.elementId,
      position: {
        yaw: currMarker.yaw,
        pitch: currMarker.pitch,
      },
      // image: currMarker.markerWayValue,
      size: { width: currMarker.width, height: currMarker.height },
      anchor: 'center center',
      tooltip: {
        content: currMarker.title,
        position: 'top center',
      },
      // style: {
      //   backgroundColor: 'rgba(1, 0, 0, 0.5)',
      //   border: '1px solid rgb(250 100 0)'
      // },
      scale: {
        //最小缩放比例，最大缩放比例
        zoom: [currMarker.scale / 100, 1],
      },
      visible: currMarker.visible,
      data: {
        generated: true,
        mk: currMarker,
      },
    };

    if (currMarker.markerWay == MarkerWay.SYSTEM_ICON || currMarker.markerWay == MarkerWay.IMAGE) {
      mk.image = currMarker.markerWayValue;
    } else if (currMarker.markerWay == MarkerWay.TEXT) {
      mk.html = '<div>' + currMarker.markerWayValue + '</div>';
    } else if (currMarker.markerWay == MarkerWay.VIDEO) {
      mk.videoLayer = currMarker.markerWayValue || 'xgy.mp4';
    }

    dragMarker(currMarker.elementId);
    return mk;
  }

  /**
   * 修改或新增热点标记
   * operateObj
   * {flag: true-新增；false-修改, marker: 热点标记对象, saveToScene: boolean保存至场景}
   * marker: 热点标记对象，不传递获取当前store中的
   */
  async function addOrUpdateHotMarker(operateObj: Object) {
    if (panoFunMenuSelType.value == MenuEnum.HOT_SETTING) {
      let currMarker = null;
      if (operateObj.marker) {
        currMarker = { ...operateObj.marker };
      } else {
        currMarker = { ...panoramaStore.getCurrMarker };
      }
      if (operateObj.flag && (currMarker.action == 'ADD' || currMarker.action == 'COPY')) {
        currMarker.id = await getId();
      }
      let mk = setMarker(currMarker);

      if (operateObj.flag) {
        console.log('新增标记', mk)
        markersPlugin.value.addMarker(mk);
      } else {
        console.log('修改标记', currMarker)
        markersPlugin.value.updateMarker(mk);
      }
      if (!currMarker.showTitle) {
        markersPlugin.value.hideMarkerTooltip(currMarker.elementId);
      } else {
        markersPlugin.value.showMarkerTooltip(currMarker.elementId);
      }
      if (operateObj.saveToScene) {
        const sceneIndex = panoramaStore.getSceneIndex;
        panoramaData.value.vrPanoramaScene[sceneIndex].markers.push(currMarker);
      }
    }
  }
  /**
   * 添加标记
   */
  function addHotMarker() {
    console.log('添加热点标记');
    addOrUpdateHotMarker({ flag: true });
  }

  /**
   * 修改热点标记
   */
  function updateHotMarker() {
    console.log('修改热点标记');
    addOrUpdateHotMarker({ flag: false });
  }

  /**
   * 复制热点标记
   */
  async function copyHotMarker() {
    console.log('复制热点标记');
    addOrUpdateHotMarker({ flag: true, saveToScene: true });
  }

  /**
   * 删除MarkerPLugin中的热点标记和场景下的热点标记
   */
  function delHotMarker() {
    console.log('删除热点标记', hotSettingRef.value.isAddHot());
    let currMarker = panoramaStore.getCurrMarker;
    markersPlugin.value.removeMarker(currMarker.elementId);
    //新增热点标注未保存的情况下不删除场景里面的数据 newValue.action == MarkerAction.UPDATE
    if (!hotSettingRef.value.isAddHot()) {
      deletedMarkerIds.value.push(currMarker.id);
      let sceneMarkerIndex = panoramaStore.getMarkerIndex;
      let sceneIndex = panoramaStore.getSceneIndex;
      panoramaData.value.vrPanoramaScene[sceneIndex].markers.splice(sceneMarkerIndex, 1);
    }
  }

  /**
   * 删除MarkerPLugin中的热点标记
   */
  function delMarkerPLuginHotMarker() {
    console.log('删除MarkerPLugin热点标记', hotSettingRef.value.isAddHot());
    let currMarker = panoramaStore.getCurrMarker;
    markersPlugin.value.removeMarker(currMarker.elementId);
  }

  function cancelHotMarker() {
    console.log('取消热点标记设置');
  }
  /**
   * newValue: Object, oldValue: Object
   * 标注值变更执行
   */
  function markerValueChange(newValue: Object, oldValue: Object) {
    //旧值是图标的情况下改成其它的类型,做修改，否则删除后再新增
    if (newValue.action == MarkerAction.UPDATE) {
      console.log('值改变进入修改标记');
      commonOperateMarker(newValue, oldValue);
    } else if (newValue.action == MarkerAction.DELETE) {
      console.log('删除标记');
      delHotMarker();
    } else if (newValue.action == MarkerAction.ADD) {
      const isFirst = hotSettingRef.value.getIsFirst();
      console.log('进入了ADD方法', isFirst)
      if (isFirst) {
        return;
      }
      console.log('新增标记，进入修改');
      commonOperateMarker(newValue, oldValue);
    }
  }

  /**
   * 通用操作标记方法
   */
  function commonOperateMarker(newValue: Object, oldValue: Object) {
    console.log('通用操作标记方法-新的值', newValue);
    console.log('通用操作标记方法-旧的值', oldValue);
    const isOldImage =
      oldValue.markerWay == MarkerWay.SYSTEM_ICON || oldValue.markerWay == MarkerWay.IMAGE;
    const isNewImage =
      newValue.markerWay == MarkerWay.SYSTEM_ICON || newValue.markerWay == MarkerWay.IMAGE;
    const isNullObj = Object.keys(oldValue).length === 0;
    const isNewText = newValue.markerWay == MarkerWay.TEXT;
    const isOldText = oldValue.markerWay == MarkerWay.TEXT;
    const isNewVideo = newValue.markerWay == MarkerWay.VIDEO;
    const isOldVideo = oldValue.markerWay == MarkerWay.VIDEO;

    if (isOldImage && isNewImage) {
      updateHotMarker();
      console.log(1);
    } else if ((isOldImage && isNewImage) || isNullObj) {
      updateHotMarker();
      console.log(2);
    } else if ((isNewText && isOldText) || (isNewVideo && isOldVideo) || (isOldImage && isNewImage)){
      updateHotMarker();
      console.log(3);
    } else {
      delMarkerPLuginHotMarker();
      addHotMarker();
      console.log(4);
    }
  }

  //设置标记可移动
  function dragMarker(markerId) {
    nextTick(() => {
      let currMarker = markersPlugin.value.getMarker(markerId);
      let markerElement = currMarker.element;
      $(markerElement).draggable({
        cursor: 'grabbing', //设置鼠标图形
        addClasses: false,
        helper: 'clone', //克隆，操作克隆数据
        opacity: 0.01, //当被拖拽时助手（helper）的不透明度。
        scroll: false, //当拖拽时容器会自动滚动
        cursorAt: { top: 56, left: 56 }, //鼠标光标的偏移
        iframeFix: true, //捕捉鼠标移动,cursorAt 选项结合使用时
        start: function (event, ui) {
          console.log('Drag started');
          event.stopPropagation();
        },
        drag: function (event, ui) {
          event.stopPropagation();

          const { clientX, clientY } = event.originalEvent;
          const boundingRect = viewer.container.getBoundingClientRect();

          const viewerX = clientX - boundingRect.left;
          const viewerY = clientY - boundingRect.top;

          const { yaw, pitch } = viewer.dataHelper.viewerCoordsToSphericalCoords({
            x: viewerX,
            y: viewerY,
          });

          // 立即更新标记位置
          markersPlugin.value.updateMarker({
            id: markerId,
            position: { pitch: pitch, yaw: yaw },
          });

          if (!hotSettingRef.value.isAddHot()) {
            //更新当前热点标记位置和panoramaData的数据
            let sceneMarkers = panoramaStore.getMarkersByElementId(markerId);
            console.log(sceneMarkers);
            sceneMarkers.pitch = pitch;
            sceneMarkers.yaw = yaw;
            panoramaStore.setCurrMarker(sceneMarkers);
            let currSceneMarkerIndex = panoramaStore.getMarkerIndex;
            let sceneIndex = panoramaStore.getSceneIndex;
            panoramaData.value.vrPanoramaScene[sceneIndex].markers[currSceneMarkerIndex].pitch =
              pitch;
            panoramaData.value.vrPanoramaScene[sceneIndex].markers[currSceneMarkerIndex].yaw = yaw;
          }

          delete markerElement.style.left;
          delete markerElement.style.top;
        },
        stop: function (event, ui) {
          event.stopPropagation();
          delete markerElement.style.left;
          delete markerElement.style.top;
        },
      });
    });
  }
  function viewerDestroy() {
    if (viewer) {
      viewer.destroy();
    }
  }
  /**
   * 重置全景
   */
  function restViewer() {
    viewerDestroy();
    initPanoramaViewer();
  }
  // 全景图展示 end

  /**
   * 退出设计
   */
  function quitDesign() {
    panoramaData.value = {};
    panoramaGroupForm.value = {};
    panoFunMenuSelIndex.value = 0;
    rightFormInfoSwitchStatus.value = false;
    panoFirstGroupSelectIndex.value = 0;
    panoTwoGroupSelectIndex.value = 0;
    panoSceneSelectIndex.value = 0;

    childrenGroups.value = [];
    panoSceneData.value = [];
    currentSceneImage.value = '';
    panoFunMenuSelType.value = MenuEnum.GLOBAL_SETTING;

    closeModal();
    emit('success');
  }

  /**
   * 左侧-菜单点击事件
   */
  function funMenuClick(item, index) {
    panoFunMenuSelIndex.value = index;
    panoFunMenuSelType.value = item.menuType;
    panoramaStore.setMenuType(item.menuType);
    initSceneHotMarker();
  }

  /**
   * 保存设置信息成功回调
   */
  function saveSetting() {
    panoramaData.value = panoramaStore.getPanoramaData;
    pageColorConfig.value = panoramaData.value.vrPanoramaSetting?.pageColorConfig;
    savePanoramaInfoClick();
  }

  function cancelSetting() {
    panoramaData.value = panoramaStore.getPanoramaData;
  }

  //分享
  function handleShareClick() {
    openSharePage(true, {
      data: {
        recordId: recordId,
      },
    });
  }
  /**
   * 保存成功，清空数据
   */
  function clearData() {
    deletedGroupIds.value = [];
    deletedSceneIds.value = [];
    delete panoramaData.value.deletedGroupIds;
    delete panoramaData.value.deletedSceneIds;
  }
  /**
   * 全景-保存编辑
   */
  function savePanoramaInfoClick() {
    console.log(markersPlugin.value.getMarkers());
    if (deletedGroupIds.value.length > 0) {
      panoramaData.value.deletedGroupIds = deletedGroupIds.value;
    }
    if (deletedSceneIds.value.length > 0) {
      panoramaData.value.deletedSceneIds = deletedSceneIds.value;
    }
    if (deletedMarkerIds.value.length > 0) {
      panoramaData.value.deletedMarkerIds = deletedMarkerIds.value;
    }
    if (saveBtnFlag.value) {
      return;
    }

    //热点标记
    const markers = markersPlugin.value.getMarkers();
    if (markers.length > 0) {
      let vrPanoramaMarker = [];
      markers.forEach((item) => {
        vrPanoramaMarker.push(item.config.data.mk);
      });
      let sceneIndex = panoramaStore.getSceneIndex;
      panoramaData.value.vrPanoramaScene[sceneIndex].markers = vrPanoramaMarker;
    }

    saveBtnFlag.value = true;
    savePanoramaInfoApi(panoramaData.value)
      .then((data) => {
        if (data.code == 200) {
          createMessage.success('保存成功');
          panoramaStore.setPanoramaData(panoramaData.value);
          clearData();
        }
        saveBtnFlag.value = false;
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
  @import './css/pano-design.scss';
</style>
