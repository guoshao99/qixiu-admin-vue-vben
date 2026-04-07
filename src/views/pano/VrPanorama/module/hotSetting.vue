<template>
  <div class="relative w-250 flex-shrink-0 bg-black">
    <div class="absolute inset-0 flex flex-col">
      <div class="mb-10 flex h-50 items-center justify-between rounded bg-black-#28 px-10">
        <div class="flex">
          <div class="Title-fiRxjo kysLRI text-xl font-medium">
            <span v-if="getMenuType === MenuEnum.HOT_SETTING"> 热点 </span>
            <span v-if="getMenuType === MenuEnum.HOT_PASTER_SETTING"> 贴片 </span>
            <span v-if="getMenuType === MenuEnum.HOT_RULER_SETTING"> 标尺 </span>
          </div>
          <div class="Tip-wfKVt cLnSgJ ml-10 self-end text-base text-sm text-black-gray">
            {{ getMarkersByHotType.length }}/{{ hotMarkerCreateCount }}
          </div>
        </div>
        <!-- <div class="flex items-center">
          <div class="mr-10">
            <svg
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none HotspotList__IconLayer-fksInV hxucqG focus:outline-none"
            >
              <path
                d="M8 0q-.577 0-1.126.072l.26 1.983Q7.554 2 8 2q.456 0 .884.058L9.151.075Q8.589 0 8 0ZM4.677.699q-1.021.468-1.907 1.244l1.318 1.504q.666-.584 1.422-.93L4.677.7Zm8.571 1.26q-.883-.778-1.903-1.25l-.839 1.816q.755.349 1.42.935l1.322-1.5ZM1.27 3.652q-.643.973-.961 2.083l1.922.551q.234-.815.708-1.532L1.269 3.652Zm14.43 2.107q-.314-1.111-.954-2.086L13.073 4.77q.47.718.702 1.534l1.924-.545ZM12 8q0 1.657-1.172 2.828Q9.657 12 8 12q-1.657 0-2.828-1.172Q4 9.657 4 8q0-1.657 1.172-2.828Q6.343 4 8 4q1.657 0 2.828 1.172Q12 6.343 12 8Zm-1 0q0-1.243-.879-2.121Q9.243 5 8 5q-1.243 0-2.121.879Q5 6.757 5 8q0 1.243.879 2.121Q6.757 11 8 11q1.243 0 2.121-.879Q11 9.243 11 8ZM9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM0 8q0 1.182.303 2.249l1.924-.547Q2 8.903 2 8v-.007l-2-.001V8Zm15.694 2.257Q16 9.187 16 8h-2q0 .907-.229 1.708l1.923.549Zm-13.35 3.4q.202.203.414.39l1.32-1.503q-.163-.143-.32-.301-.48-.48-.827-1.008l-1.671 1.1q.46.698 1.083 1.322Zm11.313 0q.62-.621 1.079-1.316l-1.67-1.1q-.346.525-.823 1.002-.16.16-.327.306l1.32 1.503q.214-.189.42-.395Zm-8.995 1.637q1.034.476 2.195.632l.265-1.983q-.863-.115-1.623-.465l-.837 1.816Zm4.472.633q1.162-.154 2.196-.63l-.835-1.817q-.76.35-1.623.464l.262 1.983Z"
                fill-rule="evenodd"
                fill="#909090"
              />
            </svg>
          </div>
          <div class="mr-10">
            <svg
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none IconGroup-hkta-dQ fcrVMm focus:outline-none"
            >
              <path
                d="M14 8V5.146q-.028-.036-.069-.077-.041-.04-.077-.069H8a1 1 0 0 1-.894-.553L6.382 3H3.146q-.036.028-.077.069-.04.041-.069.077v9.708q.028.036.069.077.041.04.077.069H7a1 1 0 1 1 0 2H3q-.69 0-1.345-.655T1 13V3q0-.69.655-1.345T3 1h4a1 1 0 0 1 .894.553L8.618 3H14q.69 0 1.345.655T16 5v3a1 1 0 1 1-2 0Zm-1.05 1.733a1 1 0 1 0-2 0v1.121H9.829a1 1 0 1 0 0 2h1.12v1.122a1 1 0 0 0 2 0v-1.122h1.122a1 1 0 1 0 0-2H12.95V9.733Z"
                fill-rule="evenodd"
                fill="#909090"
              />
            </svg>
          </div>
          <div>
            <svg
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none IconBatch-UZjnX cdaIAI focus:outline-none"
            >
              <defs>
                <path
                  d="M9.265 0v2H2v10h10V5.923h2v8.079H0V0L9.265 0zm3.406.591l1.475 1.213L7.612 9.35l-.103-.085-.007.01-3.87-3.14 1.241-1.45L7.37 6.71l5.301-6.12z"
                  id="batch_svg__a"
                />
              </defs>
              <g transform="translate(1 1)" fill="none" fill-rule="evenodd">
                <mask id="batch_svg__b" fill="#fff">
                  <use xlink:href="#batch_svg__a" />
                </mask>
                <use fill="#D8D8D8" xlink:href="#batch_svg__a" />
                <path fill="#909090" mask="url(#batch_svg__b)" d="M-6-4.999h25v25H-6z" />
              </g>
            </svg>
          </div>
          <div class="hidden ml-10">
            <div></div>
          </div>
        </div> -->
      </div>
      <button
        @click.stop="addHotMarker"
        class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-35 text-base"
      >
        <span v-if="getMenuType === MenuEnum.HOT_SETTING"> 添加热点 </span>
        <span v-if="getMenuType === MenuEnum.HOT_PASTER_SETTING"> 添加贴片 </span>
        <span v-if="getMenuType === MenuEnum.HOT_RULER_SETTING"> 添加标尺 </span>
      </button>
      <div
        v-show="getMarkersByHotType.length == 0"
        class="Tip-wfKVt cLnSgJ mt-5 text-center text-base text-sm text-black-gray"
      >
        每个场景最多可添加{{ hotMarkerCreateCount }}个
      </div>
      <div
        v-show="getMarkersByHotType.length == 0"
        class="Tip-wfKVt cLnSgJ mt-5 text-center text-base text-sm text-black-gray"
      >
        添加后支持上下拖拽调整数据顺序
      </div>
      <div class="relative flex-1">
        <div style="position: relative; overflow: hidden; width: 100%; height: 100%">
          <div class="marker-list">
            <VueDraggable ref="markerVueDraggable" v-model="dragMarkers" @end="onEndDragMarker">
              <div
                @click.stop="handerHotMarkerUpdate(item)"
                :key="index"
                class="relative"
                v-for="(item, index) in getMarkersByHotType"
              >
                <div
                  :class="item.visible == 0 ? 'dashed-line' : ''"
                  class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
                >
                  <div
                    class="ItemIcon__SysIcon-jFAHrA mzudH"
                    :style="'background-image: url(' + item.markerWayValue + ');'"
                  ></div>
                  <div class="mx-10 truncate text-base text-white">
                    {{ item.title }}
                  </div>
                  <div class="ml-auto flex-shrink-0 text-sm text-black-gray">
                    {{ getMarkerLabel(item.markerType) }}
                  </div>
                  <div class="ml-10">
                    <Tooltip placement="bottom">
                      <template #title>复制</template>
                      <svg
                        @click.stop="copyHotMarker(item)"
                        width="16"
                        height="16"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0 highlight"
                      >
                        <defs>
                          <path
                            d="M14 2v12H2v-1h11V2h1zm-2-2v12H0V0h12zm-2 2H2v8h8V2zM7 3v2h2v2H7v2H5V7H3V5h2V3h2z"
                            id="duplicate_svg__a"
                          />
                        </defs>
                        <g transform="translate(1 1)" fill="none" fill-rule="evenodd">
                          <mask id="duplicate_svg__b" fill="#fff">
                            <use xlink:href="#duplicate_svg__a" />
                          </mask>
                          <use fill="#D8D8D8" xlink:href="#duplicate_svg__a" />
                          <path fill="#909090" mask="url(#duplicate_svg__b)" d="M-6-5h25v25H-6z" />
                        </g>
                      </svg>
                    </Tooltip>
                  </div>
                  <div class="relative flex h-25 items-center ml-10" type="button">
                    <Dropdown :trigger="['hover', 'click']">
                      <template #overlay>
                        <Menu @click="handleDropdownMenuClick">
                          <MenuItem :key="item" :role="MarkerAction.VISIBLE">
                            <a href="javascript:;">
                              {{ item.visible == 1 ? '隐藏' : '显示' }}
                            </a>
                          </MenuItem>
                          <MenuItem :key="item" :role="MarkerAction.DELETE">
                            <a href="javascript:;">删除</a>
                          </MenuItem>
                        </Menu>
                      </template>
                      <svg
                        @click.stop="showMenuItemClick"
                        width="16"
                        height="16"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        class="cursor-pointer select-none IconMore-iIkDoK kPwRId highlight"
                      >
                        <defs>
                          <path d="M2 0v2H0V0h2zm4 0v2H4V0h2zm4 0v2H8V0h2z" id="more_svg__a" />
                        </defs>
                        <g transform="translate(3 7)" fill="none" fill-rule="evenodd">
                          <mask id="more_svg__b" fill="#fff">
                            <use xlink:href="#more_svg__a" />
                          </mask>
                          <use fill="#FFF" xlink:href="#more_svg__a" />
                          <path fill="#909090" mask="url(#more_svg__b)" d="M-8-11h25v25H-8z" />
                        </g>
                      </svg>
                    </Dropdown>
                  </div>
                </div>
              </div>
            </VueDraggable>
          </div>
        </div>
      </div>
    </div>

    <!-- 填写标记信息 -->
    <div
      v-show="rightFormInfoSwitchStatus"
      class="PanelBase__Panel-gCZqgp eDdtcx z-40 flex flex-col bg-black text-base text-white"
    >
      <div class="flex h-50 items-center px-10">
        <div class="Title-fiRxjo kysLRI text-xl font-medium">
          <span v-if="getMenuType === MenuEnum.HOT_SETTING"> 设置热点 </span>
          <span v-if="getMenuType === MenuEnum.HOT_PASTER_SETTING"> 设置贴片 </span>
          <span v-if="getMenuType === MenuEnum.HOT_RULER_SETTING"> 设置标尺 </span>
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
          </div>
        </div>
        <svg
          @click.stop="closeHotMarkerForm"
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
              <!-- <div class="sticky top-0 z-10 bg-black pb-10">
                <div
                  class="flex h-35 w-full select-none items-center rounded border border-dark bg-black p-2"
                >
                  <div
                    class="flex h-full flex-1 cursor-pointer items-center justify-center rounded bg-blue text-white hover:bg-blue-active"
                  >
                    基础设置
                  </div>
                  <div
                    class="flex h-full flex-1 cursor-pointer items-center justify-center rounded text-black-gray hover:text-white"
                  >
                    <div>高级交互</div>
                    <svg fill="none" width="16" height="16" class="ml-5">
                      <path d="M2.5 14V2h3v7.5l5-7.5h3l-8 12h-3Z" fill="#FFB211" />
                    </svg>
                  </div>
                </div>
              </div> -->
              <div class="">
                <div
                  v-if="getMenuType === MenuEnum.HOT_SETTING"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>热点类型</div>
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
                      <div id="headlessui-menu-button-242">
                        <Select
                          v-model:value="currMarkerObj.markerType"
                          @change="handlerMarkerTypeChange"
                          placeholder="请选择热点类型"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option
                            :value="item.value"
                            :key="index"
                            v-for="(item, index) in hotMarkerTypes"
                            >{{ item.label }}</Select.Option
                          >
                        </Select>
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
                      <div>热点设置</div>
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
                    <div v-if="getMenuType === MenuEnum.HOT_SETTING" class="relative">
                      <div id="headlessui-menu-button-242">
                        <Select
                          v-model:value="currMarkerObj.markerWay"
                          @change="handlerMarkerWayChange"
                          placeholder="请选择热点类型"
                          class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                          allowClear
                        >
                          <Select.Option value="SYSTEM_ICON">系统图标</Select.Option>
                          <Select.Option value="TEXT">文本</Select.Option>
                          <Select.Option value="IMAGE">图片</Select.Option>
                          <Select.Option value="IMAGE_LAYER">图片(贴片)</Select.Option>
                          <Select.Option value="VIDEO_LAYER">视频(贴片)</Select.Option>
                          <!-- <Select.Option value="VIDEO">视频</Select.Option> -->
                           <!-- <Select.Option value="ELEMENT_LAYER">自定义</Select.Option> -->
                        </Select>
                      </div>
                    </div>
                    <div
                      v-show="
                        currMarkerObj.markerWay == MarkerWay.SYSTEM_ICON ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE_LAYER
                      "
                      class="relative w-full mt-20 bg-black text-black-gray text-sm border border-dark rounded h-70"
                    >
                      <div class="absolute inset-3 flex items-center justify-center">
                        <div
                          class="h-40 w-40 bg-cover bg-no-repeat"
                          :style="'background-image: url(' + currMarkerObj.markerWayValue + ');'"
                        ></div>
                      </div>
                    </div>

                    <!-- 图片标记 -->
                    <div
                      v-show="currMarkerObj.markerWay == MarkerWay.TEXT"
                      class="relative w-full mt-20 bg-black text-black-gray text-sm border border-dark rounded h-35"
                    >
                      <input
                        v-model="currMarkerObj.markerWayValue"
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                        placeholder="请输入热点文本"
                        maxLength="200"
                        type="text"
                      />
                    </div>


                    <!-- 视频贴片 -->
                    <div
                      v-show="currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER"
                      class="relative w-full mt-20 bg-black text-black-gray text-sm border border-dark rounded h-70">
                      <div class="absolute inset-3 flex items-center justify-center">
                        <img class="Image-bQSkvr hyFyhU h-50 w-50" v-show="currMarkerObj.markerWayValue && currMarkerObj.pasterCover"
                          :src="currMarkerObj.pasterCover" />
                        <div class="ml-10 flex flex-col items-start" v-show="currMarkerObj.markerWayValue">
                          <div class="mb-5 w-140 truncate text-white">视频封面图</div>
                          <div class="flex items-center">
                            <a class="TextLink-bVTaHB iRcVIa text-blue cursor-pointer"
                            @click.stop="handleModalMaterial(MateriaBusType.VIDEO_PASTER_COVER)">设置封面</a>
                            <a class="TextLink-bVTaHB iRcVIa ml-15 text-blue cursor-pointer"
                            @click.stop="deletePasterVideoCover">删除</a>
                          </div>
                        </div>

                        <div class="flex flex-col items-center" v-show="!currMarkerObj.markerWayValue">
                          <p>视频格式：MP4</p>
                          <p>编码方式：H.264</p>
                        </div>
                      </div>
                    </div>

                    <!-- <div class="flex items-center justify-between mt-20"
                    v-show="currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER">
                      自动播放
                      <Switch
                        :class="currMarkerObj.pasterAutoPlay ? 'switch-blue' : ''"
                        v-model:checked="currMarkerObj.pasterAutoPlay"
                        :checked-children="checkedChildren"
                        :un-checked-children="unCheckedChildren"
                      />
                    </div> -->

                    <!-- <div class="flex items-center justify-between mt-20"
                    v-show="currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER">
                      循环播放
                      <Switch
                        :class="currMarkerObj.pasterLoopPlay ? 'switch-blue' : ''"
                        v-model:checked="currMarkerObj.pasterLoopPlay"
                        :checked-children="checkedChildren"
                        :un-checked-children="unCheckedChildren"
                      />
                    </div> -->

                    <!-- 文件选择器 -->
                    <div
                      class="mt-20 flex items-center justify-between"
                      v-show="
                        currMarkerObj.markerWay == MarkerWay.SYSTEM_ICON ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE_LAYER ||
                        currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER
                      "
                    >
                      <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray">
                        {{ currMarkerObj.markerWay == 'SYSTEM_ICON' ? '精选图标库' : '用户素材' }}
                      </div>
                      <button
                        v-if="currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER"
                        @click.stop="handleModalMaterial(MateriaBusType.HOT_VIDEO_PASTER)"
                        class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                      >
                        选择视频
                      </button>
                      <button
                        v-else
                        @click.stop="handleModalMaterial(MateriaBusType.HOT_MARKER_ICON)"
                        class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                      >
                        {{
                          currMarkerObj.markerWay == MarkerWay.SYSTEM_ICON ? '选择图标' : '选择素材'
                        }}
                      </button>
                    </div>
                    <!-- <div class="mt-20 flex items-center justify-between mt-20"
                      >固定水平垂直显示<img
                        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAt1BMVEUAAAD///85OTlAQEA6Ojo6Ojo1NTU2NjY0NDQ1NTU1NTU1NTU1NTU0NDQ1NTU1NTU1NTU1NTU0NDQ0NDQoa/Aobfcobvopa/Epb/oqYM0qZdoqZdwrX8grYMksWLEsX8UtVaQtWbEwRnMwSXwwSn0xQWEydPozN0AzOEE0NDQ0NTY9fPo/ffpLhfpfk/tpmvuCqvyErPyGrfyqxv3B1f3a5v7e6f709/70+P75+/78/f79/f7///8G9T5HAAAAFHRSTlMAAQkMFiNScn+Cg6Wqv9PZ6PLz/iznJ/UAAAG3SURBVEjHrVdnl4IwEIxnAcSCoNh7Y7Bhr///d10CnMLd+Z7RnU9h3su4m91NRsZiSCt6vmjiRZjFvK6k2VOktALeQEFL/SuXVHlkzrDfblbtF1FutvtDh0eqJv/qZQxg0KrY0qi0BoCR+SWXUC2M6/abqI9hqYmo3lcObs/+AD0Xua9IfDlMu/ZH6E6Re8SoYtqwP0RjCvVeD8uVjm/u7Q6n02Hnze8xulZYmaQB2fObbS+3EJft7OccYSTDhMeSeqvjLYLjKqTHQdIpE5L9sr7eYriuw+6BKWYmi4FkfL7efrOYTBabva8YxjiAxgULaMmdn8j37NWCr5p3FlkH59hCgd8vcOTmbSv0lo/vpVDcBlPoIM0UjOT6RdTXizKeqHXQPSMoTEdHSlBs39eiTG1//4k+dJZHW0pwx3dv4tSGUzt/1UaeFdGUEjzw3Ys4teDUwV81UWQmqlKCJ757EqcmnDr5qypMVkKZTrCMEn3K5EXR0adtG9LGHvLGJh898suBadTXF/kFS/4E0D9S5M8o/UNPb0XIzRK9naM3nHdLPOpIWOIqt8SjZ5ZYzEyW1LQT/a34Bs/BNJ4JTaJFAAAAAElFTkSuQmCC"
                        class="ToggleButton-kowEnY eQmkvG"
                    /></div> -->
                    <button
                      v-show="
                        currMarkerObj.markerWay == MarkerWay.SYSTEM_ICON ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE ||
                        currMarkerObj.markerWay == MarkerWay.IMAGE_LAYER ||
                        currMarkerObj.markerWay == MarkerWay.VIDEO_LAYER
                      "
                      @click="handlerIconSetting"
                      class="Button-jTjrsS fToPnQ mt-20 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                    >
                      高级设置
                    </button>
                  </div>
                </div>
                <div
                  class="mb-10 rounded bg-black-#28 p-15"
                  v-show="currMarkerObj.markerType == 'SCENE_CHANGE'"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>场景切换设置</div>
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
                        <div class="flex h-50 w-50 items-center justify-center bg-black-#28">
                          <img
                            v-if="!chooseScene.sceneCover"
                            class="Image-bQSkvr hyFyhU h-16 w-16"
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAhFBMVEUAAAD///+/v7+ZmZmqqqqioqKZmZmcnJyXl5eVlZWTk5OXl5eWlpaSkpKTk5ORkZGTk5OSkpKTk5OQkJCRkZGSkpKRkZGRkZGRkZGRkZGQkJCRkZGRkZGRkZGRkZGQkJCRkZGRkZGRkZGQkJCRkZGQkJCRkZGRkZGRkZGRkZGRkZGQkJA7idEbAAAAK3RSTlMAAgQFCQsPEhYYGiAiIyg6QEZJbHJ1hJWWo6astcLDz9DT2t3j5OXq7vr8xg3n7QAAAIRJREFUOMtjYBgEQJsAoJcCfO4jXoGQiooQXgUq2toqJCkQ4MJvBY+GMjc+R7IoaGur8qErYEcokAQJq6Mp4FCSZoXKC2MLKDZ5bW1FXjCTXxOLAhY5EEtDEMjkVMMS1MwyEL6WKAOTLJa4YJSCi0iJY4ssCQKxKUYgukUGQZLDq2AQAAC7jlvXlat1SgAAAABJRU5ErkJggg=="
                          />
                          <img
                            v-if="chooseScene.sceneCover"
                            class="Image-bQSkvr hyFyhU h-50 w-50"
                            :src="chooseScene.sceneCover"
                          />
                        </div>
                        <div class="ml-10 flex flex-col items-start">
                          <div class="w-140 text-black-gray truncate">{{
                            chooseScene.sceneName ? chooseScene.sceneName : '还未设置目标场景'
                          }}</div>
                          <div class="mt-5 flex items-center">
                            <button
                              @click.stop="handleModalPanoList"
                              class="Button-jTjrsS fToPnQ flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-25 text-sm"
                            >
                              选择场景
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- <div class="mt-20 mb-10">切换动画设置</div>
                    <div class="relative">
                      <div
                        id="headlessui-menu-button-246"
                      >
                        <button
                          class="Button-jTjrsS fToPnQ w-full select-none flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
                        >
                          <div class="flex truncate">淡入淡出</div>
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
                      </div>
                    </div>
                    <button
                      class="Button-jTjrsS fToPnQ mt-20 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-gray h-30 text-base cursor-default"
                    >
                      切换动画高级设置
                    </button> -->
                  </div>
                </div>
                <div
                  v-if="getMenuType === MenuEnum.HOT_SETTING"  
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>标题设置</div>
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
                    <div class="relative h-30">
                      <input
                        v-model="currMarkerObj.title"
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                        placeholder="请输入热点标题"
                        maxLength="100"
                        type="text"
                      />
                    </div>
                    <div class="mt-20 flex items-center justify-between mt-20">
                      显示标题
                      <Switch
                        :class="currMarkerObj.showTitle ? 'switch-blue' : ''"
                        v-model:checked="currMarkerObj.showTitle"
                        :checked-children="checkedChildren"
                        :un-checked-children="unCheckedChildren"
                      />
                    </div>
                    <!-- <div class="mt-20 flex items-center justify-between mt-20">
                      默认显示
                      <Switch
                        :class="
                          panoramaData.vrPanoramaSetting.showCreatorNickname ? 'switch-blue' : ''
                        "
                        v-model:checked="panoramaData.vrPanoramaSetting.showCreatorNickname"
                        :checked-children="checkedChildren"
                        :un-checked-children="unCheckedChildren"
                      />
                    </div> -->
                  </div>
                </div>
                <div
                  v-show="currMarkerObj.markerType == MarkerType.LINK"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>超链接设置</div>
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
                    <div class="mt-10">
                      <div class="relative h-115">
                        <a-textarea
                          @change="linkChange"
                          v-model:value="currMarkerObj.link"
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          placeholder="请输入链接地址"
                          :maxlength="500"
                        />
                        <div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                        >
                          {{ linkLength }} /500
                        </div>
                      </div>
                      <div class="mt-20 mb-10">链接打开方式：</div>
                      <div class="relative">
                        <Select
                          v-model:value="currMarkerObj.linkOpenMethod"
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
                <div
                  v-show="currMarkerObj.markerType == MarkerType.PHONE"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>联系人设置</div>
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
                    <div class="relative h-30">
                      <input
                        v-model="currMarkerObj.contacts"
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                        placeholder="请输入联系人名称"
                        maxLength="50"
                        type="text"
                      />
                    </div>
                  </div>
                  <div class="mt-20">
                    <div class="relative h-30">
                      <input
                        v-model="currMarkerObj.telephone"
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                        placeholder="请输入联系人电话"
                        maxLength="50"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
                <div
                  v-show="currMarkerObj.markerType == MarkerType.TEXT"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>文本设置</div>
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
                    <div class="relative h-115">
                      <a-textarea
                        @change="linkChange"
                        v-model:value="currMarkerObj.popContent"
                        class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                        placeholder="请输入文本内容"
                        :maxlength="1000"
                      />
                      <div
                        class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                      >
                        {{ currMarkerObj.popContent?.length }} /1000
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  v-show="currMarkerObj.markerType == MarkerType.ARTICLE"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>文章设置</div>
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
                    <div class="relative h-30">
                      <input
                        v-model="currMarkerObj.articleTitle"
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark text-white pr-10"
                        placeholder="文章标题"
                        maxlength="100"
                      />
                    </div>
                    <button
                      @click="handlerSettingArticle"
                      class="Button-jTjrsS fToPnQ mt-20 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                    >
                      文章设置
                    </button>
                  </div>
                </div>
                <div
                  v-show="currMarkerObj.markerType == MarkerType.VIDEO"
                  class="mb-10 rounded bg-black-#28 p-15"
                >
                  <div
                    @click.stop="rightOpenOrShrink($event)"
                    class="flex cursor-pointer select-none items-center justify-between"
                  >
                    <div class="flex-direction flex">
                      <div>视频设置</div>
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
                      class="flex h-35 w-full select-none items-center rounded border border-dark bg-black p-2 mb-20"
                      ><div
                        @click.stop="handerVideoSource(VideoSource.LOCAL)"
                        :class="
                          currMarkerObj.videoSource === VideoSource.LOCAL
                            ? 'bg-blue text-white hover:bg-blue-active'
                            : 'text-black-gray hover:text-white'
                        "
                        class="flex h-full flex-1 cursor-pointer items-center justify-center rounded"
                        >本地上传</div
                      ><div
                        @click.stop="handerVideoSource(VideoSource.LINK)"
                        :class="
                          currMarkerObj.videoSource === VideoSource.LINK
                            ? 'bg-blue text-white hover:bg-blue-active'
                            : 'text-black-gray hover:text-white'
                        "
                        class="flex h-full flex-1 cursor-pointer items-center justify-center rounded"
                        >第三方视频</div
                      ></div
                    >
                    <!---本地上传-->
                    <div v-if="currMarkerObj.videoSource === VideoSource.LOCAL">
                      <button
                        v-if="currMarkerObj.videoSource === VideoSource.LOCAL"
                        @click.stop="handleModalMaterial(MateriaBusType.HOT_MARKER_VIDEO)"
                        class="Button-jTjrsS fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                      >
                        上传视频
                      </button>
                      <div class="mt-20 mb-10 flex"
                        ><div>视频文件：</div><div class="ml-10 self-end text-black-gray"></div
                      ></div>
                      <div
                        class="relative mb-10 flex h-35 select-none items-center rounded bg-black-border px-10"
                      >
                        <div class="mx-5 flex-grow truncate text-base text-white">
                          {{ currMarkerObj.videoName || '请上传视频' }}
                        </div>
                      </div>
                      <div class="mt-20 mb-10 flex Tip-wfKVt cLnSgJ text-sm text-black-gray">
                        支持格式：MP4,文件体积不超过60MB
                      </div>
                    </div>
                    <!---输入链接-->
                    <div v-if="currMarkerObj.videoSource === VideoSource.LINK">
                      <div class="mb-10">视频地址：</div>
                      <div class="relative h-115">
                        <textarea
                          v-model="currMarkerObj.videoUrl"
                          class="Textarea__InnerTextarea-jTZcYK cGaWYo resize-none w-full h-full pt-10 px-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-black border-dark pb-30"
                          placeholder="粘贴视频网站中的“通用代码”即可正常使用，如果不能正常观看，把代码中的http改为https，即可正常观看"
                          maxlength="500"
                        ></textarea
                        ><div
                          class="absolute right-10 bottom-10 h-20 px-5 text-black-gray bg-black-#28"
                          >{{ currMarkerObj.videoUrl?.length || 0 }}/500</div
                        ></div
                      >
                    </div>
                  </div>
                </div>
              </div>
              <div class="hidden">
                <div
                  class="flex h-35 w-full select-none items-center rounded border border-dark bg-black p-2"
                >
                  <div
                    class="flex h-full flex-1 cursor-pointer items-center justify-center rounded bg-blue text-white hover:bg-blue-active"
                  >
                    热点控制
                  </div>
                  <div
                    class="flex h-full flex-1 cursor-pointer items-center justify-center rounded text-black-gray hover:text-white"
                  >
                    图层控制
                  </div>
                </div>
                <div class="">
                  <div class="mb-10 rounded bg-black-#28 p-15 mt-10">
                    <div class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>热点控制热点</div>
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
                          id="headlessui-listbox-button-248"
                          type="button"
                          >添加目标热点
                        </button>
                      </div>
                      <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        添加点击后需要隐藏或显示的热点
                      </div>
                    </div>
                  </div>
                </div>
                <div class="hidden">
                  <div class="mb-10 rounded bg-black-#28 p-15 mt-10">
                    <div class="flex cursor-pointer select-none items-center justify-between">
                      <div class="flex-direction flex">
                        <div>热点控制图层</div>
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
                          id="headlessui-listbox-button-250"
                          type="button"
                          >添加目标图层
                        </button>
                      </div>
                      <div class="Tip-wfKVt cLnSgJ mt-10 text-sm text-black-gray">
                        添加点击后需要隐藏或显示的图层
                      </div>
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
                height: 440px;
                transform: translateY(0px);
              "
            ></div>
          </div>
        </div>
      </div>
      <div class="p-10">
        <button
          @click.stop="savePanoramaInfoClick"
          class="Button-jTjrsS fToPnQ block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
        >
          完成设置
        </button>
        <button
          @click.stop="closeHotMarkerForm"
          class="Button-jTjrsS fToPnQ mt-5 block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-black-#34 hover:bg-black-#45 h-30 text-base"
        >
          取消设置
        </button>
        <button
          @click.stop="delHotMarker"
          class="Button-jTjrsS fToPnQ mt-5 block w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-black-gray bg-black hover:text-white h-30 text-base"
        >
          删除
        </button>
      </div>

      <div
        class="pointer-events-none absolute top-70 bottom-10 flex flex-row-reverse items-start"
        style="z-index: 2800; right: 270px"
      >
        <!-- 高级设置 begin-->
        <div
          v-show="iconSettingShow"
          class="WidgetItem__Container-jIGPcu kPHASw pointer-events-auto mr-10 max-h-full overflow-y-scroll rounded bg-black py-10 pl-10 pr-4"
          style="width: 200px"
        >
          <div class="mb-10 flex items-center justify-between"
            >高级设置
            <svg
              @click.stop="handlerIconSetting"
              width="16"
              height="16"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="cursor-pointer select-none IconClose-cPStkx NjMdy"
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
          <div class="mb-10 rounded bg-black-#28 p-10">
            <div class="mb-10 flex justify-between">
              图标缩放：
              <div>{{ currMarkerObj.scale }}%</div>
            </div>
            <div class="relative">
              <div id="headlessui-menu-button-37">
                <Slider
                  class="custom-slider"
                  v-model:value="currMarkerObj.scale"
                  :min="1"
                  :max="200"
                />
              </div>
            </div>
          </div>
          <div class="mb-10 rounded bg-black-#28 p-10">
            <div class="mb-10 flex justify-between">
              图标宽度：
              <div>{{ currMarkerObj.width }}</div>
            </div>
            <div class="relative">
              <div id="headlessui-menu-button-37">
                <Slider
                  class="custom-slider"
                  v-model:value="currMarkerObj.width"
                  :min="1"
                  :max="getMenuType === isIconSetting ? 100 : 2000"
                />
              </div>
            </div>
          </div>
          <div class="mb-10 rounded bg-black-#28 p-10">
            <div class="mb-10 flex justify-between">
              图标高度：
              <div>{{ currMarkerObj.height }}</div>
            </div>
            <div class="relative">
              <div id="headlessui-menu-button-37">
                <Slider
                  class="custom-slider"
                  v-model:value="currMarkerObj.height"
                  :min="1"
                  :max="getMenuType === isIconSetting ? 100 : 2000"
                />
              </div>
            </div>
          </div>
          <button
            @click.stop="resetSetting"
            class="Button-jTjrsS fToPnQ w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
          >
            重置设置
          </button>
        </div>
        <!-- 图标高级设置 end-->
      </div>
    </div>
    <Modal
      title="文章设置"
      :visible="visibleArticleModal"
      :centered="true"
      width="50%"
      :destroyOnClose="true"
      :maskClosable="false"
      @ok="handlerSaveArticle"
      @cancel="handlerCancelArticle"
    >
      <div class="pb-20">
        <div class="form-row">
          <label>文章标题</label>
          <input
            type="text"
            class="pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black"
            v-model="tempArticle.articleTitle"
            placeholder="请输入文章标题"
          />
        </div>
        <div class="form-row">
          <WangEditor :content="tempArticle.popContent" @update:value="editorUpdateValue" />
        </div>
      </div>
    </Modal>
    <!--素材库组件-->
    <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
    <!--全景列表-->
    <PanoList
      @register="registerPanoListIndex"
      :record="sceneRecord"
      @success="handleSelectPanoListSuccess"
    />
    <!---对话框 Modal-->
    <modalContextHolder />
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
  import MaterialIndex from '@/views/material/index.vue';
  import PanoList from './panoList.vue';
  import { useModal } from '/@/components/Modal';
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
    Slider,
    Dropdown,
    Menu,
    MenuItem,
    Form,
    FormItem,
  } from 'ant-design-vue';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';
  import { savePanoramaInfoApi, idListApi } from '@/api/pano/VrPanoramaApi';
  import { listAllVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import {
    MarkerAction,
    MarkerWay,
    LinkOpenType,
    MarkerType,
    VideoSource,
    FileClassified,
    MateriaBusType,
    MateriaUserType,
    RowSelectType,
    HotFunTypeEnum,
    MenuEnum,
    DefaultImageEnum,
  } from '@/modules/pano/enum/panoramaEnum';
  import {
    redSceneGroupSvgEvent,
    rightFormInfoOpenOrFold,
    rightOpenOrShrink,
    nextMarkerId,
    checkedChildren,
    unCheckedChildren,
    hotMarkerTypes,
    debounce,
  } from '../minix/common';
  import { setMarker } from '../minix/hotMarker';
  import { WangEditor } from '@/components/Editor';
  import { VueDraggable } from 'vue-draggable-plus';

  const { createMessage } = useMessage();
  const [modal, modalContextHolder] = Modal.useModal();
  const panoramaStore = usePanoramaStoreWithOut();
  const {
    getMarkersBySceneId,
    dragPosition,
    markersPluginObj,
    scene,
    getMenuType,
    getMarkersByHotType,
  } = storeToRefs(panoramaStore);

  const emit = defineEmits([
    'success',
    'cancel',
    'addMarker',
    'delMarker',
    'updateMarker',
    'copyMarker',
    'dragMarker',
  ]);

  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();
  const [registerPanoListIndex, { openModal: openModalPanoListIndex }] = useModal();
  const materiaBusType = ref(null);

  const hotMarkerCreateCount = 50;

  const defaultMarker = {
    id: null,
    panoramaId: panoramaStore.getPanoramaId,
    elementId: null,
    sceneId: null,
    markerType: 'SCENE_CHANGE',
    title: '',
    showTitle: true,
    titleColor: null,
    titleBg: null,
    visible: true,
    markerWayValue: null,
    markerWay: 'SYSTEM_ICON',
    width: 60,
    height: 60,
    scale: 100,
    yaw: 0,
    pitch: 0,
    rpm: 4,
    videoAutoplay: false,
    jumpSceneId: null,
    linkOpenMethod: null,
    link: null,
    telephone: null,
    contacts: null,
    popContent: null,
    articleTitle: null,
    action: MarkerAction.ADD,
    isFirst: true,
    videoUrl: null,
    videoSource: VideoSource.LOCAL,
    videoName: null,
    hotFunType: HotFunTypeEnum.HOTSPOT,
    pasterAutoPlay: false,
    pasterCover: null,
    pasterLoopPlay: false,
  };

  const defaultImageMarker = {
    width: 60,
    height: 60,
    scale: 100,
  };

  const defaultElementMarker = {
    width: 150,
    height: 150,
    scale: 100,
  };

  nextTick(() => {
    redSceneGroupSvgEvent();
  });

  //默认图标列表
  let vrDefaultLogos = reactive([]);

  //标记保存状态
  const markerIsChange = ref(false);
  //控制是否第一次进入相关事件
  const isFirst = ref(true);
  const currMarkerObj = ref({});
  const currMarkerObjCopy = ref({});
  const oldCurrMarkerObj = ref({ ...currMarkerObj.value });
  //用于热点标记排序
  const dragMarkers = ref(getMarkersBySceneId.value);
  //是否Icon 设置(icon 设置宽高最大100)
  const isIconSetting = ref(true);
  const isDragPosition = ref(false);

  watch(
    currMarkerObj,
    (newValue, oldValue) => {
      if (currMarkerObj.value.markerWay === MarkerWay.IMAGE_LAYER 
      || currMarkerObj.value.markerWay === MarkerWay.VIDEO_LAYER) {
        debouncedUpdateMarker(newValue);
      } else {
        watchUpdateMarker(newValue);
      }
      
    },
    { deep: true },
  );

  watch(
    dragPosition,
    (newValue, oldValue) => {
      if (currMarkerObj.value.elementId === newValue.elementId) {
        currMarkerObj.value.pitch = newValue.pitch;
        currMarkerObj.value.yaw = newValue.yaw;
        isDragPosition.value = true;
      }
    },
    { deep: true },
  );

  const isAdd = ref(false);
  const rightFormInfoSwitchStatus = ref(false);
  const iconSettingShow = ref(false);
  const chooseScene = ref({});
  const sceneRecord = ref([]);

  const linkLength = ref(0);
  //后端提供的ID列表，每次请求都会是新的ID
  const panoIdData = ref([]);
  const visibleArticleModal = ref(false);
  const tempArticle = ref({
    articleTitle: null,
    popContent: null,
  });

  initData();
  async function initData() {
    listAllVrDefaultLogoApi().then((result) => {
      vrDefaultLogos = result;
    });
  }

  // 防抖后的更新函数
  const debouncedUpdateMarker = debounce(watchUpdateMarker, 800);

  function watchUpdateMarker (newValue) {
    //不更新数据，防止图片一直闪烁
    if (isDragPosition.value) {
      isDragPosition.value = false;
      return;
    }
    markerIsChange.value = isFirst.value ? false : true;
    console.log(isFirst.value)

    markerValueChange(newValue, oldCurrMarkerObj.value);
    oldCurrMarkerObj.value = { ...newValue };

    setStoreNewCurrMarker();
    if (isFirst.value) {
      isFirst.value = false;
      return;
    }
    isFirst.value = false;
  }

  /**
   * 获取热点类型标签名称
   */
  function getMarkerLabel(val) {
    const types = hotMarkerTypes.filter((item) => item.value == val);
    return types.length > 0 ? types[0].label : '';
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

  const addHotMarker = () => {
    restData();

    isAdd.value = true;

    setDefaultMarkerIcon();

    const elementId = nextMarkerId();

    rightFormInfoSwitchStatus.value = true;

    Object.assign(currMarkerObj.value, defaultMarker);
    currMarkerObj.value.elementId = elementId;
    currMarkerObj.value.sceneId = scene.value.id;
    let position = panoramaStore.getViewerPosition;
    currMarkerObj.value.yaw = position.yaw;
    currMarkerObj.value.pitch = position.pitch;
    console.log('添加热点',position.yaw ,position.pitch)
    //非热点类型功能设置默认数据
    if (
      getMenuType.value == MenuEnum.HOT_PASTER_SETTING ||
      getMenuType.value == MenuEnum.HOT_RULER_SETTING
    ) {
      currMarkerObj.value.markerType = MarkerType.NO_OPERATE;
      currMarkerObj.value.markerWay = MarkerWay.IMAGE;
      currMarkerObj.value.showTitle = false;
      currMarkerObj.value.width = defaultElementMarker.width;
      currMarkerObj.value.height = defaultElementMarker.height;
      currMarkerObj.value.scale = defaultElementMarker.scale;
      currMarkerObj.value.hotFunType =
        getMenuType.value == MenuEnum.HOT_PASTER_SETTING
          ? HotFunTypeEnum.PASTER
          : HotFunTypeEnum.RULER;
    }

    setStoreNewCurrMarker();
    addOrUpdateHotMarker({ flag: true });
    nextTick(() => {
      redSceneGroupSvgEvent();
    });
    // emit('addMarker');
  };

  /**
   * 修改或新增热点标记
   * operateObj
   * {flag: true-新增；false-修改, marker: 热点标记对象, saveToScene: boolean保存至场景}
   * marker: 热点标记对象，不传递获取当前currMarkerObj
   */
  async function addOrUpdateHotMarker(operateObj: Object) {
    let currMarker = null;
    if (operateObj.marker) {
      currMarker = { ...operateObj.marker };
    } else {
      currMarker = currMarkerObj.value;
    }
    //可优化在触发时传入ID
    if (operateObj.flag && (currMarker.action == 'ADD' || currMarker.action == 'COPY')) {
      currMarker.id = await getId();
      if (!operateObj.marker) {
        currMarkerObj.value.id = currMarker.id;
      }
    }

    if (
      (currMarker.markerWay == MarkerWay.SYSTEM_ICON || currMarker.markerWay == MarkerWay.IMAGE) &&
      !currMarker.markerWayValue.startsWith('http')
    ) {
      currMarker.markerWayValue = getMarkerImage(currMarker.markerType);
    }

    let mk = setMarker(currMarker);
    if (operateObj.flag) {
      console.log('新增标记', mk);
      markersPluginObj.value.addMarker(mk);
      emit('dragMarker', currMarker.elementId);
    } else {
      console.log('修改标记', mk);
      markersPluginObj.value.updateMarker(mk);
    }
    if (!currMarker.showTitle) {
      markersPluginObj.value.showMarkerTooltip(currMarker.elementId);
      markersPluginObj.value.hideMarkerTooltip(currMarker.elementId);
    } else {
      markersPluginObj.value.hideMarkerTooltip(currMarker.elementId);
      markersPluginObj.value.showMarkerTooltip(currMarker.elementId);
    }
    if (!currMarker.showTitle) {
      markersPluginObj.value.hideMarkerTooltip(currMarker.elementId);
    } else {
      markersPluginObj.value.showMarkerTooltip(currMarker.elementId);
    }
    if (operateObj.saveToScene) {
      const sceneIndex = panoramaStore.getSceneIndex;
      panoramaStore.getPanoramaData.vrPanoramaScene[sceneIndex].markers.push(currMarker);
    }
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
    } else if (newValue.action == MarkerAction.ADD) {
      if (isFirst.value) {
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
    const isOldImage =
      oldValue.markerWay == MarkerWay.SYSTEM_ICON || oldValue.markerWay == MarkerWay.IMAGE;
    const isNewImage =
      newValue.markerWay == MarkerWay.SYSTEM_ICON || newValue.markerWay == MarkerWay.IMAGE;
    const isNullObj = Object.keys(oldValue).length === 0;
    const isNewText = newValue.markerWay == MarkerWay.TEXT;
    const isOldText = oldValue.markerWay == MarkerWay.TEXT;
    const isNewVideo = newValue.markerWay == MarkerWay.VIDEO;
    const isOldVideo = oldValue.markerWay == MarkerWay.VIDEO;

    const isImageLayer = newValue.markerWay == MarkerWay.IMAGE_LAYER;
    const isOldImageLayer = oldValue.markerWay == MarkerWay.IMAGE_LAYER;

    const isVideoLayer = newValue.markerWay == MarkerWay.VIDEO_LAYER;
    const isOldVideoLayer = oldValue.markerWay == MarkerWay.VIDEO_LAYER;

    const isElementLayer = newValue.markerWay == MarkerWay.ELEMENT_LAYER;
    const isOldElementLayer = oldValue.markerWay == MarkerWay.ELEMENT_LAYER;


    if (isOldImage && isNewImage) {
      addOrUpdateHotMarker({ flag: false });
      console.log(1);
    } else if ((isOldImage && isNewImage) || isNullObj) {
      addOrUpdateHotMarker({ flag: false });
      console.log(2);
    } else if (
      (isNewText && isOldText) ||
      (isNewVideo && isOldVideo) ||
      (isOldImage && isNewImage)
    ) {
      addOrUpdateHotMarker({ flag: false });
      console.log(3);
    } else if (isImageLayer && isOldImageLayer) {
      addOrUpdateHotMarker({ flag: false });
      console.log(4);
    } else if (isVideoLayer && isOldVideoLayer) {
      addOrUpdateHotMarker({ flag: false });
      console.log(5);
    } else if (isElementLayer && isOldElementLayer) {
      addOrUpdateHotMarker({ flag: false });
      console.log(6);
    } else {
      delMarkerPLuginHotMarker();
      addOrUpdateHotMarker({ flag: true });
      console.log(7);
    }
  }

  /**
   * 删除MarkerPLugin中的热点标记
   */
  function delMarkerPLuginHotMarker() {
    markersPluginObj.value.removeMarker(currMarkerObj.value.elementId);
  }

  function handerHotMarkerUpdate(marker) {
    handerSelectMarker(marker);
    //移动视图以面对特定标记。
    markersPluginObj.value.gotoMarker(marker.elementId, '8rpm').then(() => {
    });
  }

  function onEndDragMarker(event) {
    scene.value.markers = dragMarkers.value;
  }

  /**
   * 复制热点标记
   * 设置该值的情况会在父组件监听值的变化，
   * 可以通过事件emit或者 action 类型进行处理业务
   */
  async function copyHotMarker(item) {
    const itemCopy = { ...item };
    itemCopy.action = MarkerAction.COPY;
    itemCopy.elementId = nextMarkerId();
    itemCopy.id = null;
    itemCopy.pitch = parseFloat(itemCopy.pitch) - 0.1;
    itemCopy.yaw = parseFloat(itemCopy.yaw) - 0.1;
    await addOrUpdateHotMarker({ flag: true, saveToScene: true, marker: itemCopy });
  }

  /**
   * 取消热点设置
   */
  const cancelHotSetting = () => {
    if (markerIsChange.value) {
      currMarkerObj.value = { ...currMarkerObjCopy.value };
    }
    isFirst.value = true;
    isAdd.value = false;
    markerIsChange.value = false;
    rightFormInfoSwitchStatus.value = false;
    panoramaStore.setCurrMarker(currMarkerObj.value);
    emit('cancel');
  };

  /**
   * 重置数据
   */
  function restData() {
    currMarkerObj.value = {};
    currMarkerObjCopy.value = {};
    chooseScene.value = {};
    isAdd.value = false;
    isFirst.value = true;
    markerIsChange.value = false;
  }

  /**
   * 设置新的当前热点数据
   */
  function setStoreNewCurrMarker() {
    panoramaStore.setCurrMarker(currMarkerObj.value);
  }
  /**
   * 设置类型默认相关的图片
   */
  const setDefaultMarkerIcon = () => {
    const sceneIconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.SCENE_CHANGE);
    defaultMarker.markerWayValue = vrDefaultLogos[sceneIconIndex].logoUrl;
  };

  //重置设置
  const resetSetting = () => {
    if (isIconSetting.value) {
      currMarkerObj.value.width = defaultMarker.width;
      currMarkerObj.value.height = defaultMarker.height;
      currMarkerObj.value.scale = defaultMarker.scale;
    } else {
      currMarkerObj.value.width = defaultElementMarker.width;
      currMarkerObj.value.height = defaultElementMarker.height;
      currMarkerObj.value.scale = defaultElementMarker.scale;
    }
  };

  /**
   * 删除当前标记
   */
  const delHotMarker = () => {
    panoramaStore.setCurrMarker(currMarkerObj.value);
    emit('delMarker');
    rightFormInfoSwitchStatus.value = false;
    restData();
  };

  //目前无作用，防止冒泡事件
  function showMenuItemClick() {}

  function handleDropdownMenuClick(e) {
    if (e.item.role == MarkerAction.DELETE) {
      delHotMarkerByItem(e.key);
    } else if (e.item.role == MarkerAction.VISIBLE) {
      showOrHideHotMarker(e.key);
    }
  }

  /**
   * 显示隐藏热点标记
   */
  function showOrHideHotMarker(item) {
    item.visible = item.visible == 0 ? 1 : 0;
    currMarkerObj.value = item;
    addOrUpdateHotMarker({ flag: false });
  }

  /**
   * 删除热点标记
   */
  function delHotMarkerByItem(item) {
    panoramaStore.setCurrMarker(item);
    emit('delMarker');
  }

  /**
   * 获取logo类型
   */
  function getLogoType(val) {
    let logoType = '';
    if (val == MarkerType.NO_OPERATE) {
      logoType = DefaultImageEnum.NO_OPERATE;
    } else if (
      val == MarkerType.SCENE_CHANGE ||
      val == MarkerType.PRE_SCENE ||
      val == MarkerType.NEXT_SCENE
    ) {
      logoType = DefaultImageEnum.SCENE_CHANGE;
    } else if (val == MarkerType.LINK) {
      logoType = DefaultImageEnum.LINK;
    } else if (val == MarkerType.PHONE) {
      logoType = DefaultImageEnum.PHONE;
    } else if (val == MarkerType.TEXT) {
      logoType = DefaultImageEnum.TEXT;
    } else if (val == MarkerType.ARTICLE) {
      logoType = DefaultImageEnum.ARTICLE;
    } else if (val == MarkerType.VIDEO) {
      logoType = DefaultImageEnum.VIDEO;
    } else if (val == MarkerType.MESSAGE_INQUIRY) {
      logoType = DefaultImageEnum.MESSAGE_INQUIRY;
    }
    return logoType;
  }
  /**
   * 热点类型改变事件
   */
  function handlerMarkerTypeChange(val) {
    if (currMarkerObj.value.markerWay === MarkerWay.TEXT) {
      return;
    }
    if(currMarkerObj.value.markerWay === MarkerWay.SYSTEM_ICON) {
      let logoType = getLogoType(val);
      currMarkerObj.value.linkOpenMethod = LinkOpenType.NEW_WINDOW;
      currMarkerObj.value.popContent = null;
      const iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === logoType);
      currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;
    }
  }

  /**
   * 根据类型获取标记图片
   */
  function getMarkerImage(logoVal) {
    let logoType = getLogoType(logoVal);
    const iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === logoType);
    if (iconIndex <= -1) {
      createMessage.error('默认图标不存在,请完善');
      return null;
    }
    return vrDefaultLogos[iconIndex].logoUrl;
  }

  /**
   * 标记类型改变事件
   */
  function handlerMarkerWayChange(val) {
    let markerType = currMarkerObj.value.markerType;
    //多增加一个条件  val == IMAGE 默认用户系统图，可以自己选择上传文件
    if ((val == MarkerWay.SYSTEM_ICON) &&
      (markerType == 'SCENE_CHANGE' || markerType == 'PRE_SCENE' || markerType == 'NEXT_SCENE')
    ){
      restPasterVideoCover();
      let iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.SCENE_CHANGE);
      currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;
      
    } else if (val == MarkerWay.IMAGE) {
      restPasterVideoCover();
      let iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.IMAGE_LAYER);
      currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;
      
    } else if (val == MarkerWay.VIDEO_LAYER  || val == MarkerWay.IMAGE_LAYER) {
      
      if(val == MarkerWay.IMAGE_LAYER) {
        restPasterVideoCover();
        let iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.IMAGE_LAYER);
        currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;
        
      } else {
        let iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.VIDEO_LAYER);
        currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;

        let noIconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.NO_COVER_IMAGE);
        currMarkerObj.value.pasterCover = vrDefaultLogos[noIconIndex].logoUrl;
      }
      
      currMarkerObj.value.width = defaultElementMarker.width;
      currMarkerObj.value.height = defaultElementMarker.height;
      currMarkerObj.value.scale = defaultElementMarker.scale;
    } else {
      currMarkerObj.value.markerWayValue = '';
      restPasterVideoCover();
    }

    setIsIcon(val);
    resetSetting();
  }

  function setIsIcon (val) {
    //设置是否icon 设置区别在于宽度高度的大小设置
    if (MarkerWay.IMAGE === val || MarkerWay.SYSTEM_ICON === val || MarkerWay.TEXT === val) {
      isIconSetting.value = true;
    } else {
      isIconSetting.value = false;
    }
  }

  //重置贴片视频
  function restPasterVideoCover() {
    currMarkerObj.value.markerWayValue = '';
    currMarkerObj.value.pasterCover = null;
    currMarkerObj.value.pasterAutoPlay = false;
    currMarkerObj.value.pasterLoopPlay = false;
  }

  /**
   * 删除贴片
   */
  function deletePasterVideoCover () {
    restPasterVideoCover();
    let iconIndex = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.VIDEO_LAYER);
    currMarkerObj.value.markerWayValue = vrDefaultLogos[iconIndex].logoUrl;
    let iconIndexCover = vrDefaultLogos.findIndex((item) => item.logoType === DefaultImageEnum.NO_COVER_IMAGE);
    currMarkerObj.value.pasterCover = vrDefaultLogos[iconIndexCover].logoUrl;
  }

  /**
   * 打开素材库
   */
  function handleModalMaterial(busType) {
    let data = {};
    if (MateriaBusType.HOT_MARKER_ICON === busType || MateriaBusType.VIDEO_PASTER_COVER === busType) {
      data = {
        queryClassified: FileClassified.IMAGE,
        rowSelectType: RowSelectType.RADIO,
        categoryType: MateriaUserType.USER,
      };
    } else if (MateriaBusType.HOT_MARKER_VIDEO === busType || MateriaBusType.HOT_VIDEO_PASTER === busType) {
      data = {
        queryClassified: FileClassified.VIDEO,
        rowSelectType: RowSelectType.RADIO,
        categoryType: MateriaUserType.USER,
      };
    }
    materiaBusType.value = busType;
    openModalMaterialIndex(true, {
      data: data,
    });
  }

  /**
   * 确定选择素材
   */
  function handleSelectMateriaSuccess(rowsData) {
    if (materiaBusType.value == MateriaBusType.HOT_MARKER_ICON) {
      const isGif = rowsData[0].ext.toLowerCase() === 'gif';
      let thumbnail = isGif ? rowsData[0].url : rowsData[0].thUrl;
      currMarkerObj.value.markerWayValue = thumbnail;
    } else if (materiaBusType.value == MateriaBusType.HOT_MARKER_VIDEO) {
      let row = rowsData[0];
      currMarkerObj.value.videoUrl = row.url;
      currMarkerObj.value.videoName = row.originalFilename;
    } else if (materiaBusType.value == MateriaBusType.HOT_VIDEO_PASTER) {
      let row = rowsData[0];
      currMarkerObj.value.markerWayValue = row.url;
    } else if (materiaBusType.value == MateriaBusType.VIDEO_PASTER_COVER) {
      let row = rowsData[0];
      currMarkerObj.value.pasterCover = row.thUrl;
    }
  }

  /*
   * 打开全景选择
   */
  function handleModalPanoList() {
    sceneRecord.value = [];
    openModalPanoListIndex(true, {
      data: {
        multiple: false,
      },
    });
    if (currMarkerObj.value.jumpSceneId) {
      sceneRecord.value[0] = currMarkerObj.value.jumpSceneId;
    }
  }

  /**
   * 确定选择全景
   */
  function handleSelectPanoListSuccess(rowsData) {
    chooseScene.value = rowsData[0];
    currMarkerObj.value.jumpSceneId = rowsData[0].id;
    // if(!currMarkerObj.value.title) {
    //   currMarkerObj.value.title = rowsData[0].sceneName;
    //   panoramaStore.setCurrMarker(currMarkerObj.value);
    // }
  }

  //点击相关按钮 展示|隐藏表单
  function closeHotMarkerForm() {
    if (markerIsChange.value || isAdd.value) {
      modal.confirm({
        title: '提示',
        icon: h(ExclamationCircleOutlined),
        content: '有未经保存的改动将丢失,是否继续?',
        okText: '确定',
        cancelText: '取消',
        onOk() {
          if (isAdd.value) {
            rightFormInfoSwitchStatus.value = false;
            markerIsChange.value = false;
            delHotMarker();
            isAdd.value = false; // 放事件后面
            return;
          }
          cancelHotSetting();
        },
        onCancel() {},
      });
      return;
    }
    cancelHotSetting();
  }

  function handlerIconSetting() {
    iconSettingShow.value = iconSettingShow.value ? false : true;
  }

  function linkChange(e) {
    linkLength.value = e.target.value.length;
  }

  function handlerSettingArticle() {
    visibleArticleModal.value = true;
    tempArticle.value.popContent = currMarkerObj.value.popContent;
    tempArticle.value.articleTitle = currMarkerObj.value.articleTitle;
  }

  function handlerSaveArticle() {
    if (!tempArticle.value.articleTitle) {
      createMessage.error('请输入文章标题');
      return;
    }
    if (!tempArticle.value.popContent) {
      createMessage.error('请输入文章内容');
      return;
    }
    visibleArticleModal.value = false;
    currMarkerObj.value.popContent = tempArticle.value.popContent;
    currMarkerObj.value.articleTitle = tempArticle.value.articleTitle;
  }

  function handlerCancelArticle() {
    visibleArticleModal.value = false;
  }

  function editorUpdateValue(info, value) {
    tempArticle.value.popContent = value;
  }

  function handerVideoSource(source) {
    currMarkerObj.value.videoSource = source;
    currMarkerObj.value.videoUrl = null;
    currMarkerObj.value.videoName = null;
  }


  /**
   * 表单验证
   */
  function validForm() {
    let markerObj = currMarkerObj.value;
    const markerType = markerObj.markerType;
    if (markerObj.markerType === MarkerType.SCENE_CHANGE) {
      if (!markerObj.jumpSceneId) {
        createMessage.error('请选择目标场景');
        return false;
      }
      if (
        (markerObj.markerWay === MarkerWay.SYSTEM_ICON ||
          markerObj.markerWay === MarkerWay.IMAGE) &&
        !markerObj.markerWayValue
      ) {
        createMessage.error('请选择热点图标');
        return false;
      }
      if (markerObj.markerWay === MarkerWay.TEXT && !markerObj.markerWayValue) {
        createMessage.error('请输入热点文本');
        return false;
      }
      if (markerObj.markerWay === MarkerWay.IMAGE_LAYER && !markerObj.markerWayValue) {
        createMessage.error('请选择图片(贴片)');
        return false;
      }
      if (markerObj.markerWay === MarkerWay.VIDEO_LAYER && !markerObj.markerWayValue?.endsWith('.mp4')) {
        createMessage.error('请选择视频');
        return false;
      }
    }

    if (!markerObj.title && getMenuType.value === MenuEnum.HOT_SETTING) {
      createMessage.error('请输入热点标题');
      return false;
    }

    if (markerType === MarkerType.LINK) {
      if (!markerObj.link) {
        createMessage.error('请输入链接网址');
        return false;
      }
      if (!markerObj.linkOpenMethod) {
        createMessage.error('请选择链接打开方式');
        return false;
      }
    }

    if (markerType === MarkerType.PHONE) {
      if (!markerObj.contacts) {
        createMessage.error('请输入联系人名称');
        return false;
      }
      if (!markerObj.telephone) {
        createMessage.error('请输入联系人电话');
        return false;
      }
    }

    if (markerType === MarkerType.TEXT) {
      if (!markerObj.popContent) {
        createMessage.error('请输入文本内容');
        return false;
      }
    }

    if (markerType === MarkerType.ARTICLE) {
      if (!markerObj.articleTitle) {
        createMessage.error('请输入文章标题');
        return false;
      }
      if (!markerObj.popContent) {
        createMessage.error('请输入文章内容');
        return false;
      }
    }

    if (markerType === MarkerType.VIDEO) {
      if (!markerObj.videoUrl && markerObj.videoSource === VideoSource.LOCAL) {
        createMessage.error('请上传视频');
        return false;
      }
      if (!markerObj.videoUrl && markerObj.videoSource === VideoSource.LINK) {
        createMessage.error('请输入视频地址');
        return false;
      }
      if (!markerObj.videoUrl.startsWith('http') && markerObj.videoSource === VideoSource.LINK) {
        createMessage.error('视频地址格式有误,请输入http或者https的地址');
        return false;
      }
    }

    return true;
  }

  /**
   * 选择热点标记修改
   */
  function handerSelectMarker(marker) {
    if (marker) {
      currMarkerObj.value = { ...marker };
      currMarkerObjCopy.value = { ...marker };
    } else {
      console.log('父页面点击修改');
      currMarkerObj.value = { ...panoramaStore.getCurrMarker };
      currMarkerObjCopy.value = { ...panoramaStore.getCurrMarker };
    }
    currMarkerObj.value.action = MarkerAction.UPDATE;
    const scene = panoramaStore.getSceneById(currMarkerObj.value.jumpSceneId);
    if (scene) {
      chooseScene.value = scene;
    }
    rightFormInfoSwitchStatus.value = true;
    isAdd.value = false;
    markerIsChange.value = false;
    isFirst.value = true;

    setIsIcon(currMarkerObj.value.markerWay);
  }

  function isAddHot() {
    return isAdd.value;
  }

  function isChangeHot() {
    return markerIsChange.value;
  }

  function isOpenForm() {
    return rightFormInfoSwitchStatus.value;
  }

  /**
   * 获取副本数据和当前数据
   */
  function getOriginAndCurrMarker() {
    const markerObj = {
      newValue: currMarkerObj.value,
      oldValue: currMarkerObjCopy.value,
    };
    return markerObj;
  }

  /**
   * 场景切换重置
   */
  function handerSwitchReset() {
    rightFormInfoSwitchStatus.value = false;
    restData();
  }

  /**
   * 重置当前修改的热点标记
   */
  function restCurrUpdateHotMarker() {
    if (currMarkerObj.value.markerWay === currMarkerObjCopy.value.markerWay) {
      addOrUpdateHotMarker({ flag: false, marker: currMarkerObjCopy.value });
      return;
    }
    delMarkerPLuginHotMarker();
    addOrUpdateHotMarker({ flag: true, marker: currMarkerObjCopy.value });
  }

  // 暴露方法和属性给父组件
  defineExpose({
    handerSelectMarker,
    isAddHot,
    isChangeHot,
    isOpenForm,
    getOriginAndCurrMarker,
    handerSwitchReset,
    addOrUpdateHotMarker,
    restCurrUpdateHotMarker,
    delMarkerPLuginHotMarker,
  });

  /**
   * 保存
   */
  function savePanoramaInfoClick() {
    if (!validForm()) {
      return;
    }

    //新增的数据保存至场景里面
    const sceneIndex = panoramaStore.getSceneIndex;
    const marker = currMarkerObj.value;
    console.log(panoramaStore.getPanoramaData.vrPanoramaScene[sceneIndex]);
    if (isAdd.value) {
      // marker.pitch = dragPosition.value.pitch;
      // marker.yaw = dragPosition.value.yaw;
      panoramaStore.getPanoramaData.vrPanoramaScene[sceneIndex].markers.push(marker);
    } else {
      //修改数据
      const markerIndex = panoramaStore.getMarkerIndexByElementId(marker.elementId);
      panoramaStore.getPanoramaData.vrPanoramaScene[sceneIndex].markers[markerIndex] = marker;
    }

    emit('success');
    rightFormInfoSwitchStatus.value = false;
    restData();
  }
</script>
<style scoped>
  @import '../css/pano-design.scss';
  @import '../css/hotSetting.scss';
</style>
@/modules/pano/enum/panoramaEnum