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
          <div class="absolute inline-flex items-center justify-center">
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
            class="Button-jTjrsS fToPnQ ml-auto flex-shrink-0 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#28 hover:bg-black-#34 h-30 text-base"
          >
            <img :src="getImageUrl('code_share.png')" class="Icon-dCXBMr bFdKfA" />
            <div class="ml-5">分享</div>
          </button>
          <button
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
                  <div class="absolute inset-0" id="krp">
                    <div
                      id="player_krp"
                      tabindex="-1"
                      style="
                        position: relative;
                        overflow: hidden;
                        height: 100%;
                        line-height: normal;
                        font-weight: normal;
                        font-style: normal;
                        outline: 0px;
                        -webkit-tap-highlight-color: transparent;
                        background: rgb(0, 0, 0);
                        width: 100%;
                      "
                    >
                      <div
                        style="
                          position: absolute;
                          left: 0px;
                          top: 0px;
                          width: 873px;
                          height: 679px;
                          overflow: hidden;
                          user-select: none;
                          touch-action: none;
                          -webkit-tap-highlight-color: transparent;
                          cursor: default;
                        "
                      >
                        <div
                          style="
                            position: absolute;
                            left: 0px;
                            top: 0px;
                            width: 100%;
                            height: 100%;
                            overflow: hidden;
                            pointer-events: none;
                          "
                        >
                          <canvas
                            width="873"
                            height="679"
                            style="
                              position: absolute;
                              left: 0px;
                              top: 0px;
                              width: 873px;
                              height: 679px;
                            "
                          ></canvas>
                        </div>
                        <div
                          style="
                            position: absolute;
                            left: 0px;
                            top: 0px;
                            width: 100%;
                            height: 100%;
                            overflow: hidden;
                            user-select: none;
                            transform-style: preserve-3d;
                          "
                        >
                          <div
                            style="
                              position: absolute;
                              left: 0px;
                              top: 0px;
                              width: 100%;
                              height: 100%;
                              overflow: hidden;
                              user-select: none;
                              transform-style: preserve-3d;
                            "
                          ></div>
                          <div
                            style="
                              display: none;
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 1;
                              cursor: pointer;
                              pointer-events: auto;
                            "
                          ></div>
                          <div
                            style="
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 1;
                              cursor: default;
                              pointer-events: none;
                              background: none;
                              width: 0px;
                              height: 0px;
                              transform: translateZ(1e12px) translate(0px, 0px) translate(0px, 0px)
                                rotate(0deg) translate(0px, 0px);
                            "
                          ></div>
                          <div
                            style="
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 1;
                              cursor: pointer;
                              pointer-events: auto;
                              background: none;
                              width: 0px;
                              height: 0px;
                              transform: translateZ(1e12px) translate(0px, 0px) translate(0px, 0px)
                                rotate(0deg) translate(0px, 0px);
                            "
                          ></div>
                          <div
                            style="
                              display: none;
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 0;
                              color: rgb(0, 0, 0);
                              text-size-adjust: none;
                              pointer-events: auto;
                              background: none;
                              cursor: pointer;
                              width: 87px;
                              height: 35px;
                              transform: translateZ(1e12px) translate(393px, 24px)
                                translate(0px, -17.5px) rotate(0deg) translate(0px, 17.5px);
                            "
                          >
                            <div
                              style="
                                position: absolute;
                                top: 0px;
                                left: 0px;
                                transform-origin: 0px 0px;
                                transform: scale(1);
                                width: 100%;
                                height: 100%;
                                font-size: 12px;
                                font-family: Arial;
                                line-height: normal;
                                color: rgb(0, 0, 0);
                                pointer-events: none;
                                visibility: visible;
                              "
                            >
                              <div
                                style="
                                  position: absolute;
                                  white-space: nowrap;
                                  background-color: rgba(0, 0, 0, 0.5);
                                "
                              >
                                <div
                                  style="margin: 6px 10px 6px 10px; color: #ffffff; font-size: 20px"
                                >
                                  Exit VR
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            style="
                              display: none;
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 0;
                              color: rgb(0, 0, 0);
                              text-size-adjust: none;
                              pointer-events: auto;
                              background: none;
                              cursor: pointer;
                              width: 106px;
                              height: 35px;
                              transform: translateZ(1e12px) translate(384px, 620px)
                                translate(0px, 17.5px) rotate(0deg) translate(0px, -17.5px);
                            "
                          >
                            <div
                              style="
                                position: absolute;
                                top: 0px;
                                left: 0px;
                                transform-origin: 0px 0px;
                                transform: scale(1);
                                width: 100%;
                                height: 100%;
                                font-size: 12px;
                                font-family: Arial;
                                line-height: normal;
                                color: rgb(0, 0, 0);
                                pointer-events: none;
                                visibility: visible;
                              "
                            >
                              <div
                                style="
                                  position: absolute;
                                  white-space: nowrap;
                                  background-color: rgba(0, 0, 0, 0.5);
                                "
                              >
                                <div
                                  style="margin: 6px 10px 6px 10px; color: #ffffff; font-size: 20px"
                                >
                                  VR Setup
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            style="
                              position: absolute;
                              z-index: 3001;
                              overflow: visible;
                              opacity: 1;
                              cursor: default;
                              pointer-events: none;
                              background: none;
                              width: 0px;
                              height: 0px;
                              transform: translateZ(1e12px) translate(0px, 0px) translate(0px, 0px)
                                rotate(0deg) translate(0px, 0px);
                            "
                          >
                            <video
                              style="
                                pointer-events: none;
                                position: absolute;
                                width: 100%;
                                height: 100%;
                                left: 0px;
                                top: 0px;
                                opacity: 1;
                                background-color: transparent;
                                transform: translateZ(0px);
                                transform-origin: 0px 0px;
                              "
                            ></video>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          position: absolute;
                          left: 0px;
                          bottom: -1px;
                          width: 100%;
                          height: 156px;
                          overflow: hidden;
                          display: none;
                          transform: translateZ(2e12px);
                          z-index: 999999999;
                        "
                      >
                        <div
                          style="
                            position: absolute;
                            left: 0px;
                            top: 0px;
                            width: 100%;
                            height: 100%;
                            overflow: hidden;
                            background-color: rgb(0, 0, 0);
                            box-sizing: border-box;
                            border-top: 1px solid rgba(255, 255, 255, 0.8);
                            border-bottom: 1px solid rgba(255, 255, 255, 0.8);
                            opacity: 0.6;
                          "
                        ></div>
                        <pre
                          style="
                            position: absolute;
                            left: 5px;
                            top: 0px;
                            margin: 6px 0px;
                            padding: 0px 16px 0px 0px;
                            border: 0px;
                            border-radius: 0px;
                            width: 100%;
                            height: 146px;
                            overflow: hidden auto;
                            text-align: left;
                            white-space: pre-line;
                            text-size-adjust: none;
                            cursor: text;
                            display: block !important;
                            background: none !important;
                            font-family: 'Courier New' !important;
                            font-size: 11px !important;
                            line-height: 1.2 !important;
                            color: rgb(255, 255, 255) !important;
                          "
                        ><div>INFO: krpano 1.20.11 (build 2022-03-07)</div><div>INFO: HTML5/Desktop - Chrome 125.0 - WebGL<span
                                                id="player_krp_log_extrainfo"></span></div><div>INFO: Registered to: OTHINK Technology Co.,Ltd.</div><div>INFO: Lensflare plugin 4.5 :: (build: 2018-10-03)</div></pre>
                        <div
                          style="
                            position: absolute;
                            right: 0px;
                            top: 6px;
                            padding: 0px 4px;
                            height: 30px;
                            user-select: none;
                            cursor: pointer;
                            -webkit-tap-highlight-color: transparent;
                            font-family: 'Courier New';
                            font-size: 10px;
                            color: rgb(255, 255, 255);
                          "
                        >
                          CLOSE
                        </div>
                        <div
                          style="
                            position: absolute;
                            right: 2px;
                            bottom: 4px;
                            padding: 0px 4px 4px;
                            height: 14px;
                            user-select: none;
                            cursor: pointer;
                            -webkit-tap-highlight-color: transparent;
                            font-family: 'Courier New';
                            font-size: 14px;
                            color: rgb(170, 170, 170);
                          "
                        >
                          ⇵
                        </div>
                        <div
                          style="
                            position: absolute;
                            right: 0px;
                            bottom: 18px;
                            padding: 0px 4px 4px;
                            height: 12px;
                            user-select: none;
                            cursor: pointer;
                            -webkit-tap-highlight-color: transparent;
                            font-family: 'Courier New';
                            font-size: 10px;
                            color: rgb(15, 255, 0);
                            display: none;
                          "
                        >
                          LAYERS
                        </div>
                        <div
                          style="
                            position: absolute;
                            right: 0px;
                            bottom: 36px;
                            padding: 4px 4px 0px;
                            height: 12px;
                            user-select: none;
                            cursor: pointer;
                            -webkit-tap-highlight-color: transparent;
                            font-family: 'Courier New';
                            font-size: 10px;
                            color: rgb(15, 255, 0);
                            display: none;
                          "
                        >
                          HOTSPOTS
                        </div>
                        <div
                          style="
                            position: absolute;
                            right: 0px;
                            bottom: 50px;
                            padding: 4px 4px 0px;
                            height: 12px;
                            user-select: none;
                            cursor: pointer;
                            -webkit-tap-highlight-color: transparent;
                            font-family: 'Courier New';
                            font-size: 10px;
                            color: rgb(15, 255, 0);
                            display: none;
                          "
                        >
                          PANO
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="absolute flex left-10 bottom-0 z-[5000]">
                    <div class="Theme8CustomButton css-1r5ng6f"
                      ><img
                        :src="getImageUrl('scene.png')"
                        class="Theme8CustomButtonImgWp"
                        alt=""
                      />
                      <div class="Theme8CustomText">场景选择</div>
                    </div>
                  </div>
                  <div class="absolute top-20 left-20">
                    <div class="mb-15 flex items-center" style="color: rgb(255, 255, 255)">
                      <div class="mr-20">创作者：181*****278</div>
                      <div>～人来过</div>
                    </div>
                    <svg
                      width="60"
                      height="32.8200439453125"
                      viewBox="0 0 50 27.35003662109375"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                    >
                      <path
                        fill="rgba(255,255,255,1)"
                        fill-rule="evenodd"
                        d="M22.097 16.018a.85.85 0 0 1-.599 1.448h-10.35a.88.88 0 0 1-.88-.747 9.774 9.774 0 0 1-.036-.388 4.763 4.763 0 0 1-.015-.343c0-.358.024-.717.074-1.072a6.943 6.943 0 0 1 .999-2.702c.273-.433.585-.84.93-1.216.274-.3.564-.585.867-.855.144-.13.3-.263.462-.397.15-.124.305-.248.474-.38a40.45 40.45 0 0 1 1.681-1.222c1.42-.991 2.356-1.867 2.861-2.678.24-.385.379-.757.413-1.105.006-.068.01-.136.008-.203-.025-1.052-.442-1.748-1.277-2.128l-.133-.056a3.868 3.868 0 0 0-.727-.202 6.86 6.86 0 0 0-.957-.1c-.149-.006-.308-.009-.483-.009h-1.736a.853.853 0 0 1-.697-.36.768.768 0 0 1-.149-.449.848.848 0 0 1 .846-.851h1.71C15.476 0 15.569 0 15.662 0c.568-.005 1.135.039 1.695.13 2.201.382 3.24 1.653 3.27 4 .005.368-.036.736-.122 1.094a4.8 4.8 0 0 1-.462 1.184c-.734 1.339-2.061 2.395-3.264 3.25-.481.339-.979.688-1.457 1.055-.408.311-.8.644-1.173.997a8.288 8.288 0 0 0-.995 1.122c-.098.135-.19.273-.274.409a5.571 5.571 0 0 0-.527 1.115 5.028 5.028 0 0 0-.19.742 5.395 5.395 0 0 0-.074.673h9.41c.141 0 .28.036.403.104a.848.848 0 0 1 .196.143ZM10.991.557l.005.011-.001-.003a.842.842 0 0 1-.792 1.13H.843A.84.84 0 0 1 .001.868L0 .856V.85A.85.85 0 0 1 .842 0h9.361c.354 0 .67.223.788.557Zm21.465 1.249A5.476 5.476 0 0 0 28.386 0h-.502a5.684 5.684 0 0 0-1.107.111c-.09.019-.18.037-.267.062a5.505 5.505 0 0 0-4.124 5.337v6.472a5.505 5.505 0 0 0 4.39 5.4c.365.074.736.111 1.108.111h.503a5.468 5.468 0 0 0 4.068-1.805 5.505 5.505 0 0 0 1.43-3.704V5.513a5.505 5.505 0 0 0-1.43-3.706v-.001ZM48.333.673H37.044c-.409 0-.737.38-.737.848 0 .469.33.848.737.848h11.289c.409 0 .737-.38.737-.848 0-.468-.33-.848-.737-.848ZM32.19 5.765v5.968a4.035 4.035 0 0 1-.4 1.761 4.106 4.106 0 0 1-1.81 1.858c-2.702 1.378-5.905-.586-5.9-3.618v-5.97c-.007-3.034 3.197-5 5.898-3.62a3.937 3.937 0 0 1 .536.331 4.11 4.11 0 0 1 1.276 1.528c.265.55.401 1.152.4 1.762ZM2.62 16.225l5.771-13.52 1.856-.012-6.061 14.196a.853.853 0 0 1-1.116.448.477.477 0 0 1-.058-.03l-.013-.007a.847.847 0 0 1-.379-1.075ZM49.157 5.661H36.248a.846.846 0 0 0-.843.849.846.846 0 0 0 .843.848h12.91A.845.845 0 0 0 50 6.51a.846.846 0 0 0-.843-.849Zm-3.574 5.077a.795.795 0 0 1 1.116.14c.87 1.163 1.632 2.464 2.311 3.874a1.684 1.684 0 0 1-1.512 2.424H37.473a1.33 1.33 0 0 1-1.196-1.91c1.11-2.288 2.357-4.944 3.518-7.027h1.757c-1.202 2.189-2.364 4.74-3.238 6.72a.419.419 0 0 0 .383.589h8.44a.33.33 0 0 0 .303-.458c-.491-1.13-1.183-2.201-1.997-3.236a.795.795 0 0 1 .14-1.116ZM26.464 25.664v-3.492h-.714v.966q-.12-.132-.285-.291-.165-.159-.387-.357-.366-.318-.624-.516l.126-.234-.708-.246q-.246.486-.708 1.026-.456.54-.942.912l.444.582q.048-.03.09-.066.042-.036.09-.072v2.364q0 .234.036.396t.123.264q.087.102.228.15.141.048.351.054l.363.009q.153.003.282.003.13 0 .25-.003t.263-.009q.234-.006.381-.045t.24-.114q.093-.075.138-.192.045-.117.075-.285l.042-.267q.024-.159.036-.339l-.714-.216q0 .048-.003.114t-.009.135l-.012.132q-.006.063-.012.105-.018.15-.08.198-.064.048-.232.066-.072.006-.174.009-.102.003-.207.003t-.204-.003q-.099-.003-.17-.009-.097-.006-.154-.024-.057-.018-.084-.06-.027-.042-.036-.111-.009-.069-.009-.189v-1.86h.96v.132q0 .084-.003.177-.003.093-.009.183-.006.09-.012.15-.012.132-.042.174-.03.042-.168.042-.222 0-.438-.018l.12.732q.084 0 .25-.009.164-.009.266-.021.234-.036.366-.09.132-.054.204-.135.072-.081.093-.192.021-.111.033-.261.006-.096.012-.252l.012-.342q.006-.186.01-.393l.002-.405.084.096.456-.54v2.484h.714Zm-8.646-3.666.036.138h-2.208v1.314h.792v-.588h3.57v.588h.822v-1.314h-2.118l-.024-.072q-.012-.036-.024-.084-.036-.12-.075-.24t-.069-.192l-.81.096q.024.066.051.153.027.087.057.201Zm29.142.453q-.21-.207-.384-.345l-.522.474.18.168q.084.078.165.159l.168.168q.087.087.19.195-.343.024-.694.042-.35.018-.663.03-.312.012-.564.018-.252.006-.396.006.126-.09.288-.255.162-.165.366-.393.174-.198.333-.393.16-.195.315-.429l-.75-.336q-.138.21-.324.444t-.42.492q-.468.516-.72.684-.102.072-.225.126-.123.054-.26.084l.125.738q.504-.006 1.038-.021.534-.015 1.074-.036.54-.021 1.071-.048.531-.027 1.035-.057.084.102.156.195.072.093.132.177l.558-.48q-.132-.174-.339-.417-.207-.243-.465-.513t-.468-.477Zm-17.583 1.29q-.189.345-.369.609l.588.486.24-.372v2.694h.792v-3.162l.54.408q.228-.3.42-.612.192-.312.354-.642h.084v4.044h.786v-1.146h1.518v-.798h-1.518v-.678h1.392v-.786h-1.392v-.636h1.68v-.774H32.29q.06-.138.111-.276l.105-.282-.75-.21q-.198.612-.5 1.185-.304.573-.628 1.029v-.918q.096-.246.19-.513.092-.267.194-.579l-.726-.222q-.09.324-.234.696-.144.372-.315.741-.17.369-.36.714Zm-17.54-1.647q-.055-.294-.109-.468l-.798.042q.018.072.04.171.02.099.044.231 0 .018.012.054H8.86v1.236h.552v.69h1.59v.672H8.818v.756h2.184v.606q0 .114-.009.18-.009.066-.042.099t-.102.042q-.069.009-.189.009-.144 0-.306-.003t-.282-.015l.144.786q.264.006.504 0t.414-.03q.192-.024.327-.069.135-.045.22-.138.083-.093.122-.249.04-.156.04-.396v-.822h2.13v-.756h-2.13v-.672h1.53v-.708h.557v-1.218h-2.088q-.006-.006-.006-.03Zm14.447 4.329q-.12-.003-.276-.015l.144.834q.15.006.3-.003.15-.009.324-.027.234-.024.387-.084.153-.06.24-.174.087-.114.12-.294t.033-.45v-4.5h-.708v4.332q0 .126-.009.201-.009.075-.042.114-.033.039-.099.051-.066.012-.186.012-.108.006-.228.003Zm12.06-3.849v1.962H36.1v.81h2.244v1.806h.81v-1.806h2.238v-.81h-2.238v-1.962h2.004v-.768h-4.812v.768h1.998ZM6.7 22.67v-.78H2.416v.78H6.7Zm17.037.348q.183-.216.351-.45.222.192.522.468.12.12.225.216.105.096.195.186h-1.686q.21-.204.393-.42Zm13.581-.072q-.138-.168-.252-.288l-.576.438q.102.12.231.285.13.165.28.387.155.216.266.399.111.183.19.333l.635-.45q-.15-.276-.48-.714-.156-.222-.294-.39Zm2.62.408q-.238.33-.544.696l.606.444q.306-.342.57-.708.264-.366.48-.756l-.666-.354q-.21.348-.447.678Zm-26.818-.03H9.652v-.462h3.468v.462Zm5.514.24v-.54h-.798v.54h-1.788v3.48h4.38v-3.48h-1.794ZM2.482 26.186q-.276.228-.714.48l.582.684q.492-.318.813-.621.321-.303.51-.624.19-.321.264-.681.075-.36.075-.786v-.414h.738v1.806q0 .276.03.471.03.195.114.324t.231.195q.147.066.381.084.084.006.201.009.117.003.24.003.123 0 .243-.003t.216-.009q.234-.018.39-.072.156-.054.252-.162.096-.108.147-.273.051-.165.081-.399.012-.132.024-.306l.024-.33-.786-.198q-.012.288-.036.546-.012.144-.033.225-.02.081-.072.12-.05.039-.14.048-.09.009-.247.009-.162 0-.249-.009t-.129-.048q-.042-.039-.048-.12-.006-.081-.006-.219v-1.692h1.596v-.774H1.942v.774H3.19v.372q0 .342-.06.615-.06.273-.216.51t-.432.465Zm15.354-1.242h-.996v-.672h.996v.672Zm.798 0v-.672h.99v.672h-.99Zm29.07 2.148v-2.628h-4.236v2.628h4.236Zm-.798-.768H44.26v-1.08h2.646v1.08Zm-29.07.012h-.996v-.672h.996v.672Zm1.788-.672v.672h-.99v-.672h.99Z"
                      />
                    </svg>
                    <!-- <img width="60"
                      height="32.8200439453125" :src="getImageUrl('diqiu.png')"> -->
                  </div>
                  <div class="absolute right-15 top-15 flex flex-col">
                    <div
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      style="
                        background-color: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(0, 0, 0, 0.6);
                      "
                    >
                      <svg width="20" height="20" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <path
                          fill="rgba(255,255,255,1)"
                          fill-rule="evenodd"
                          d="M6 2H2v4h1V3h3V2Zm8 0h4v4h-1V3h-3V2Zm2 2H4v12h12V4ZM5 15V5h10v10H5Zm-3 3v-4h1v3h3v1H2Zm12-1v1h4v-4h-1v3h-3Z"
                        />
                      </svg>
                    </div>
                    <div
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      style="
                        background-color: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(0, 0, 0, 0.6);
                      "
                    >
                      <svg width="20" height="20" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <path
                          fill="rgba(255,255,255,1)"
                          fill-rule="evenodd"
                          d="m13.095 16.19-2.478-3.431-.617-.854-.617.854-2.478 3.432H0V3.81h20v12.38h-6.905ZM10 10.198 6.393 15.19H1V4.81h18v10.38h-5.393L10 10.198Zm-4.762 1.232a2.381 2.381 0 1 0 0-4.762 2.381 2.381 0 0 0 0 4.762Zm11.905-2.381a2.381 2.381 0 1 1-4.762 0 2.381 2.381 0 0 1 4.762 0ZM6.214 8.07q.405.405.405.977t-.405.976q-.404.405-.976.405t-.977-.405q-.404-.404-.404-.976t.404-.977q.405-.404.977-.404t.976.404Zm9.929.977q0-.572-.405-.977-.404-.404-.976-.404t-.977.404q-.404.405-.404.977t.404.976q.405.405.977.405t.976-.405q.405-.404.405-.976Z"
                        />
                      </svg>
                    </div>
                    <div
                      class="mb-10 h-32 w-32 rounded-full flex items-center justify-center"
                      style="
                        background-color: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(0, 0, 0, 0.6);
                      "
                    >
                      <svg width="20" height="20" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <path
                          fill="rgba(255,255,255,1)"
                          fill-rule="evenodd"
                          d="M10 15.532q-3.844 0-8.381-5.337l-.265-.312.254-.322Q5.628 4.468 10 4.468q4.371 0 8.392 5.093l.254.322-.265.312Q13.844 15.532 10 15.532Zm0-1q3.274 0 7.35-4.672Q13.752 5.468 10 5.468T2.65 9.86q4.076 4.672 7.35 4.672Zm3.097-4.661a3.097 3.097 0 1 1-6.194 0 3.097 3.097 0 0 1 6.194 0Zm-1 0q0-.868-.614-1.483-.614-.614-1.483-.614-.868 0-1.483.614-.614.615-.614 1.483 0 .869.614 1.483.615.614 1.483.614.869 0 1.483-.614.614-.614.614-1.483Z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div style="display: flex; position: absolute; right: 20px; bottom: 5px">
                    <div class="ml-30 flex flex-col items-center"
                      ><img
                        :src="getImageUrl('jianjie.png')"
                        type="3"
                        draggable="false"
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div class="mt-5 text-sm" style="color: rgb(255, 255, 255)">简介</div>
                    </div>
                    <div class="ml-30 flex flex-col items-center"
                      ><img
                        :src="getImageUrl('share.png')"
                        type="3"
                        draggable="false"
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div class="mt-5 text-sm" style="color: rgb(255, 255, 255)">分享</div>
                    </div>
                    <div class="ml-30 flex flex-col items-center"
                      ><img
                        :src="getImageUrl('dianzan.png')"
                        type="3"
                        draggable="false"
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div class="mt-5 text-sm" style="color: rgb(255, 255, 255)">赞</div>
                    </div>
                    <div class="ml-30 flex flex-col items-center"
                      ><img
                        :src="getImageUrl('liuyan.png')"
                        type="3"
                        draggable="false"
                        class="Image-bQSkvr hyFyhU"
                        style="height: 36px; width: 36px"
                      />
                      <div class="mt-5 text-sm" style="color: rgb(255, 255, 255)">留言</div>
                    </div>
                  </div>
                </div>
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
                            draggable="true"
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
                              <Popover trigger="click">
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
                              @click.stop="handleGroupClick(item, index)"
                              v-for="(item, index) in childrenGroups"
                              :key="index"
                              :class="
                                panoTwoGroupSelectIndex == index
                                  ? ''
                                  : 'text-black-gray hover:text-white'
                              "
                              class="ml-20 flex max-w-125px cursor-pointer items-center"
                              draggable="true"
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
                                <Popover trigger="click">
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
                              @click.stop="handleSceneClick(item, index)"
                              :data-index="index"
                              v-for="(item, index) in panoSceneData"
                              :key="index"
                              class="relative ml-10 h-80 w-80 flex-shrink-0 rounded border-2 border-transparent focus:outline-none"
                              draggable="true"
                              ><img
                                :class="panoSceneSelectIndex == index ? 'ring-2 ring-orange' : ''"
                                class="Image-bQSkvr hyFyhU h-full w-full rounded"
                                :src="item.sceneCover"
                                type="1"
                                size="80"
                                draggable="false"
                              />
                              <div
                                class="absolute bottom-0 left-0 right-0 truncate rounded-b bg-black-black bg-opacity-50 px-2 text-center text-sm"
                                title="sphere"
                                >{{ item.sceneName }}
                              </div>
                              <img
                                :src="getImageUrl('tupian_bs.png')"
                                draggable="false"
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
                                <Popover trigger="click">
                                  <template #content>
                                    <div>
                                      <div
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >修改场景
                                      </div>
                                      <div
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >删除场景
                                      </div>
                                      <div
                                        class="flex h-30 cursor-pointer items-center justify-center px-10 hover:bg-white-light"
                                        role="option"
                                        >复制场景
                                      </div>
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
                      @click.stop="rightCloseFormInfoSwitchClick"
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                <div class="mb-10 rounded bg-black-#28 p-15">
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
                      class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
                </div>
                <div class="mb-10 rounded bg-black-#28 p-15">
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
                        class="Button-jTjrsS fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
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
                </div>

                <!-- 基础信息表单 benig-->
                <div
                  v-if="rightFormInfoSwitchStatus"
                  class="PanelBase__Panel-gCZqgp eDdtcx z-40 flex flex-col bg-black text-base text-white"
                >
                  <div class="flex h-50 items-center px-10">
                    <div class="Title-fiRxjo kysLRI text-xl font-medium">作品信息</div>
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
                            <path
                              fill="#909090"
                              mask="url(#collapse-off_svg__b)"
                              d="M-5-5h25v25H-5z"
                            />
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
                            <path
                              fill="#909090"
                              mask="url(#collapse-on_svg__b)"
                              d="M-5-5h25v25H-5z"
                            />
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
                  <div class="flex-grow">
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
                                  class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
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
                                  class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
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
                  <div class="p-10"
                    ><button
                      @click.stop="savePanoramaInfoClick"
                      class="Button-jTjrsS fToPnQ block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                      >保存设置</button
                    ><button
                      @click.stop="rightCloseFormInfoSwitchClick"
                      class="Button-jTjrsS fToPnQ mt-5 block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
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
      role="status"
      aria-live="polite"
      aria-relevant="additions text"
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
              maxlength="50"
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
    <!--作品素材库-->
    <Modal
      width="60%"
      title="素材库"
      v-model:open="bottomSceneOpenModalStatus"
      :centered="true"
      :destroyOnClose="true"
      :maskClosable="false"
      @ok="bottomGroupOpenModalOkClick"
      @cancel="bottomGroupOpenModalCancelClick"
    >
      <div class="container">
        <div class="left-pane">
          <!-- 左侧内容 -->
          <button
            @click.stop="showCategoryModal"
            style="width: 80%"
            class="flex items-center justify-center rounded outline-none focus:outline-none mx-20 text-white bg-blue hover:bg-blue-active h-35 text-base"
            >新增分类</button
          >
          <div class="border-r pl-20 category-div" style="width: 220px">
            <div class="border-b pt-20 pb-20 pr-20">
              <div class="flex h-40 cursor-pointer items-center rounded px-10 bg-blue text-white"
                >风景<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10 bg-blue text-white"
                >夜晚<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >室内<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
            </div>
          </div>
        </div>
        <div class="right-pane mr-15 ml-15">
          <!-- 右侧内容 -->
          <BasicTable @register="registerTable">
            <template #toolbar>
              <!--    上传    -->
              <a-button
                type="primary"
                class="flex items-center justify-center rounded outline-none focus:outline-none mx-20 text-white bg-blue hover:bg-blue-active h-35 text-base w-85"
              >
                上传
                <template #icon>
                  <CloudUploadOutlined />
                </template>
              </a-button>
            </template>
          </BasicTable>
        </div>
      </div>
      <Modal
        title="新增分类"
        v-model:open="categoryOpenModalStatus"
        :centered="true"
        :destroyOnClose="true"
        :maskClosable="false"
        @ok="handleOkOrCancelCategory(true)"
        @cancel="handleOkOrCancelCategory(false)"
      >
        <div class="modalParts__Content-jilZIC gCyZNG">
          <div class="flex h-full items-center">
            <div class="relative flex items-center h-40 w-full">
              <Input
                v-model:value="categoryForm.categoryName"
                allowClear
                maxlength="15"
                showCount
                class="group-input w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black"
                placeholder="请输入分类名称"
              />
              <Input type="hidden" v-model:value="categoryForm.id" placeholder="请输入分类名称ID" />
            </div>
          </div>
        </div>
      </Modal>
    </Modal>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, nextTick, h } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { Tooltip, Select, Modal, Input, Popover } from 'ant-design-vue';
  import { ExclamationCircleOutlined, CloudUploadOutlined } from '@ant-design/icons-vue';
  import { columnsMate, queryFormSchemaMate } from '../../oss/OssFileInfo/data.ts';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { listAllVrFunMenuApi } from '@/api/pano/VrFunMenuApi';
  import {
    retrieveVrPanoramaInfoApi,
    savePanoramaInfoApi,
    idListApi,
  } from '@/api/pano/VrPanoramaApi';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';
  import { insertOssFileCategoryApi } from '@/api/oss/OssFileCategoryApi';
  import { useMessage } from '@/hooks/web/useMessage';

  const data: DataType[] = [];
  for (let i = 0; i < 51; i++) {
    data.push({
      key: i,
      name: `Edward King ${i}`,
      createdAt: new Date().getTime(),
    });
  }

  const [registerTable, { reload }] = useTable({
    title: '素材列表',
    dataSource: data,
    //api: listVrPanoramaApi,
    columns: columnsMate,
    formConfig: {
      /*
    列表查询条件
     */
      // 输入框左侧标题的宽度
      labelWidth: 100,
      // 查询条件配置
      schemas: queryFormSchemaMate,
    },
    useSearchForm: true,
    showTableSetting: false,
    bordered: true,
    showIndexColumn: false,
    actionColumn: {
      width: 80,
      title: '操作',
      dataIndex: 'action',
      slots: { customRender: 'action' },
      fixed: undefined,
    },
  });

  const { createMessage, createErrorModal, createSuccessModal } = useMessage();
  const [modal, modalContextHolder] = Modal.useModal();
  //获取本地图片
  function getImageUrl(url) {
    if (url.startsWith('http') || url.startsWith('https')) {
      return url;
    }
    const path = new URL(`../../../assets/images/pano/design/${url}`, import.meta.url);
    return path.href;
  }

  const emit = defineEmits(['success', 'close']);
  let recordId: string;
  //页面所有表单数据
  // 1、全景基本信息（所属当前全景）
  // 2、界面设置 （所属当前全景）
  // 3、一级分组（所属当前全景）
  // 4、二级分组（所属一级分组）
  // 5、全景场景集合（场景所属在一级分组和二级分组下
  const panoramaData = ref({});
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
  //所有需要显示高亮色的元素class
  const iconClasss = [
    '.IconMore-iIkDoK',
    '.IconPlus-hmSMER',
    '.IconArrow-iORbpK',
    '.IconOff-gOYnoh',
    '.IconOn-hohULD',
    '.IconClose-cPStkx',
  ];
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
  const deletedSceneIds = ref([]);
  const bottomSceneOpenModalStatus = ref(false);
  const categoryOpenModalStatus = ref(false);
  const categoryIndex = ref(0);
  const categoryForm = ref({});

  //分类数据
  const vrCategoryIdOptions = ref({});

  //数据初始化
  const [register, { closeModal, setModalProps }] = useModalInner(async (data) => {
    console.log('子组件打印从父组件传递过来的值');
    console.log(data.data.id);
    // 主键ID
    recordId = data.data?.id || null;
    await initData();

    nextTick(() => {
      redSceneGroupSvgEvent();
    });
  });

  //初始化数据
  async function initData() {
    vrCategoryIdOptions.value = await retrieveVrCategoryAllApi();
    panoFunMenu.value = await listAllVrFunMenuApi();
    panoIdData.value = await idListApi();
    if (recordId) {
      panoramaData.value = await retrieveVrPanoramaInfoApi(recordId);
      let data = panoramaData.value;
      let isExists = data.vrPanoramaGroup.length > 0;
      let isExistsChildren = false;
      if (isExists) {
        isExistsChildren = data.vrPanoramaGroup[0].children.length > 0;
      } else {
        //默认一级分组
        defaultFirstGroups.value.id = getId();
        console.log(defaultFirstGroups.value.id);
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
      }
    }
  }

  /**
   * 获取id,用后及删
   */
  function getId() {
    if (panoIdData.value.length <= 0) {
      panoIdData.value = idListApi();
    }
    let id = panoIdData.value[0].id;
    console.log(id);
    panoIdData.value.splice(0, 1);
    return id;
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
  function rightCloseFormInfoSwitchClick() {
    rightFormInfoSwitchStatus.value = rightFormInfoSwitchStatus.value ? false : true;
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

  function redSceneGroupSvgEvent() {
    // 图标鼠标进入进出事件，显示高亮
    iconClasss.forEach((iconItem) => {
      sceneGroupSvgEvent(iconItem);
    });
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
  function bottomGroupOpenModalOkClick() {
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
        panoramaGroupForm.value.id = getId();
      }
      if (panoramaGroupForm.value.level == 1) {
        panoramaGroupForm.value.children = [];
        panoramaData.value.vrPanoramaGroup.push(panoramaGroupForm.value);
      } else {
        panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children.push(
          panoramaGroupForm.value,
        );
        childrenGroups.value =
          panoramaData.value.vrPanoramaGroup[panoFirstGroupSelectIndex.value].children;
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
      deletedGroupIds.value.push(groups[index].id);
      let isExists = groups[index].children.length > 0;
      if (isExists) {
        groups[index].children.forEach((item) => {
          deletedGroupIds.value.push(item.id);
        });
      }
      groups.splice(index, 1);
    } else {
      deletedGroupIds.value.push(groups[index].children[index].id);
      groups[index].children.splice(index, 1);
      childrenGroups.value.splice(index, 1);
    }
  }

  /**
   * 添加场景按钮
   */
  function handleAddSceneClick() {
    bottomSceneOpenModalStatus.value = true;
  }

  //底部-场景点击事件
  function handleSceneClick(item, index) {
    console.log(index);
    panoSceneSelectIndex.value = index;
  }

  /**
   * 显示新增分类模态框
   */
  function showCategoryModal() {
    categoryOpenModalStatus.value = true;
  }

  /**
   * 新增分类确定或取消
   */
  function handleOkOrCancelCategory(flag: boolean) {
    console.log(flag);
    console.log(categoryForm.value);
    //await insertOssFileCategoryApi(values);
  }

  //底部-场景svg点击事件
  function handleSceneSvgClick(item, index) {
    console.log(index);
  }
  //底部-场景切换点击事件
  function sceneSwitchClick(event) {}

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

  /**
   * 退出设计
   */
  function quitDesign() {
    panoramaGroupForm.value = {};
    panoFunMenuSelIndex.value = 0;
    rightFormInfoSwitchStatus.value = false;
    panoFirstGroupSelectIndex.value = 0;
    panoTwoGroupSelectIndex.value = 0;
    panoSceneSelectIndex.value = 0;
    closeModal();
    emit('success');
  }

  /**
   * 左侧-菜单点击事件
   */
  function funMenuClick(item, index) {
    panoFunMenuSelIndex.value = index;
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
    if (deletedGroupIds.value.length > 0) {
      panoramaData.value.deletedGroupIds = deletedGroupIds.value;
    }
    if (deletedSceneIds.value.length > 0) {
      panoramaData.value.deletedSceneIds = deletedSceneIds.value;
    }
    savePanoramaInfoApi(panoramaData.value)
      .then((data) => {
        if (data.code == 200) {
          createMessage.success('保存成功');
          clearData();
        }
      })
      .catch(() => {
        createMessage.error('保存失败');
      });
    //closeModal();
    //emit('success');
  }
</script>
<style scoped>
  @import './pano-design.scss';
</style>
