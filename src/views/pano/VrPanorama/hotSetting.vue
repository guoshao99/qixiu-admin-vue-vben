<template>
  <div class="relative w-250 flex-shrink-0 bg-black" v-show="menuType == MenuEnum.HOT_SETTING">
    <div class="absolute inset-0 flex flex-col">
      <div class="mb-10 flex h-50 items-center justify-between rounded bg-black-#28 px-10">
        <div class="flex">
          <div class="Title-fiRxjo kysLRI text-xl font-medium">热点</div>
          <div class="Tip-wfKVt cLnSgJ ml-10 self-end text-base text-sm text-black-gray">7/300</div>
        </div>
        <div class="flex items-center">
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
        </div>
      </div>
      <button
        class="Button-jTjrsS fToPnQ mb-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-35 text-base"
      >
        添加热点
      </button>
      <div class="relative flex-1">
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
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA mzudH"></div>
                <div class="mx-10 truncate text-base text-white">场景切换</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">场景切换</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3460-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA mzudH"></div>
                <div class="mx-10 truncate text-base text-white">场景切换</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">场景切换</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3461-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA mzudH"></div>
                <div class="mx-10 truncate text-base text-white">上一个</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">上一场景</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3462-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA mzudH"></div>
                <div class="mx-10 truncate text-base text-white">下一个</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">下一场景</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3463-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA ZCcTD"></div>
                <div class="mx-10 truncate text-base text-white">电话</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">电话</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3464-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA jaHuUj"></div>
                <div class="mx-10 truncate text-base text-white"></div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">视频</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3465-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
                </div>
              </div>
            </div>
            <div class="relative">
              <div
                class="mb-10 flex h-35 w-full cursor-pointer items-center rounded bg-black-#34 px-10"
              >
                <div class="ItemIcon__SysIcon-jFAHrA bUGsBF"></div>
                <div class="mx-10 truncate text-base text-white">星光云VR</div>
                <div class="ml-auto flex-shrink-0 text-sm text-black-gray">超链接</div>
                <div class="ml-10">
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconDuplicate-hiMiKE neTdn shrink-0"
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
                </div>
                <div
                  class="relative flex h-25 items-center ml-10"
                  type="button"
                  role="button"
                  aria-label="open menu"
                  aria-haspopup="true"
                  data-toggle="true"
                  aria-expanded="false"
                  aria-labelledby="downshift-3466-label"
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="cursor-pointer select-none IconMore-iIkDoK kPwRId"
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
    </div>
  </div>
  <!--素材库组件-->
  <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
</template>
<script lang="ts" setup>
  import { ref, nextTick, h, reactive, defineProps, computed, watchEffect, watch } from 'vue';
  import MaterialIndex from '@/views/material/index.vue';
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
  } from 'ant-design-vue';
  import { retrieveVrCategoryAllApi } from '@/api/pano/VrCategoryApi';
  import { savePanoramaInfoApi } from '@/api/pano/VrPanoramaApi';
  import { listAllVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';
  import { MenuEnum } from '@/enums/panoramaMenuEnum';

  const { createMessage } = useMessage();
  const panoramaStore = usePanoramaStoreWithOut();
  const statePanorama = storeToRefs(panoramaStore);

  const emit = defineEmits(['success']);
  const predefineColors = ref([
    '#FF0000',
    '#00FF00',
    '#0000FF',
    '#FFFF00',
    '#00FFFF',
    '#FF00FF',
    '#FFFFFF',
    '#000000',
    '#808080',
    '#A52A2A',
    '#FFA500',
    '#FFC0CB',
    '#FFD700',
    '#C0C0C0',
    '#000080',
    '#006400',
  ]);

  const menuType = ref(MenuEnum.GLOBAL_SETTING);
  watch(statePanorama.menuType, (newValue, oldValue) => {
    menuType.value = newValue;
  });

  let saveBtnFlag = ref(false);
  const panoramaData = ref({});
  panoramaData.value = panoramaStore.getPanoramaData;
  watch(statePanorama.panoramaData, (newValue, oldValue) => {
    console.log(8888);
    panoramaData.value = newValue;
  });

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

  //所有需要显示高亮色的元素class
  const iconClasss = [
    '.IconMore-iIkDoK',
    '.IconPlus-hmSMER',
    '.IconArrow-iORbpK',
    '.IconOff-gOYnoh',
    '.IconOn-hohULD',
    '.IconClose-cPStkx',
    '.IconReset-bflkAe',
  ];

  //开关显示文本
  const checkedChildren = ref('开');
  const unCheckedChildren = ref('关');

  // Object.assign(panoramaData.value, JSON.parse(JSON.stringify(props.data)));
  customLogoConfig = panoramaData.value.vrPanoramaSetting?.customLogoConfig;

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
    // Object.assign(panoramaData.value, JSON.parse(JSON.stringify(props.data)));
    // customLogoConfig = panoramaData.value.vrPanoramaSetting?.customLogoConfig;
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
      const introductionIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'INTRODUCE');
      if (introductionIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.introductionLogo =
          vrDefaultLogos[introductionIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.shareLogo) {
      const shareIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'SHARE');
      if (shareIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.shareLogo = vrDefaultLogos[shareIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.messageLogo) {
      const messageIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'MESSAGE');
      if (messageIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.messageLogo = vrDefaultLogos[messageIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.likeLogo) {
      const likeIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'LIKE');
      if (likeIndex >= 0) {
        panoramaData.value.vrPanoramaSetting.likeLogo = vrDefaultLogos[likeIndex].logoUrl;
      }
    }

    if (!panoramaData.value.vrPanoramaSetting.sceneSelectionLogo) {
      const sceneSelectionIndex = vrDefaultLogos.findIndex((item) => item.logoType === 'SCENE');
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
    let thumbnail = rowsData[0].thumbnail;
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
        rightFormInfoSwitchStatus.value = false;
        panoramaStore.setPanoramaData(panoramaData.value);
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
  @import './css/pano-design.scss';
  @import './css/globalSetting.scss';
</style>
