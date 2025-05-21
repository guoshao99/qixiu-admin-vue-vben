<template>
  <BasicModal
    title="分享"
    width="40%"
    v-bind="$attrs"
    @register="register"
    :centered="true"
    :destroyOnClose="true"
    :maskClosable="true"
    :footer="null"
    :defaultFullscreen="false"
    :canFullscreen="false"
  >
    <div class="share-container">
      <div class="modalParts__Content-jilZIC gCyZNG">
        <div class="relative flex h-full">
          <!-- <div class="border-r" style="width: 220px">
            <div class="pt-20 pb-20 pr-20">
              <div class="flex h-40 cursor-pointer items-center rounded px-10 bg-blue text-white"
                >基础分享<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >临时分享<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAAXNSR0IArs4c6QAAALpQTFRFAAAA//////9V/79A/8wz/9sk/8wa/78g/8Yc/7wb/8UX/70T/8EX/7wU/74U/7sR/78U/7wV/74U/7wT/7wS/7wU/70S/7sT/70S/70R/7wS/7wR/70T/70S/7sR/7wS/70S/7sT/7wR/7wS/7wS/7wR/7wR/7sS/7sS/7wS/7wS/7sS/7sR/7wS/7sS/7wS/7sS/7sS/7wR/7wS/7sS/7sS/7wS/7sR/7wR/7wR/7sR/7sR/7wR/7sRJQGMOwAAAD10Uk5TAAEDBAUHChASExYbISYnLTQ9P0RFTFVeZWhydnt/h42Ol6Goqq+zvMTFxsvS2eLk5unu8vT19vj6+/z9/j7Ot4gAAACjSURBVDjLzcrHFoJAFAPQiF2xF+y9d0UFEf//tyQrVpk1WbxJ5lwgMXl7fhA24j31oxzS8cePiUE7jOarCgWKN84+JFhzbSBBj+NekqDy5OhAgcyRfQ4JJqznnATNb9Q+dSiQv7CNIMGSZWdJ4PB1bShgu3wdKGDt+awgwZj3WpBgGEQnbEECj2cGDZhT1gy8GsxgADPYpszgUYYZdGEGCyQ0fzhEN7Oo8bsdAAAAAElFTkSuQmCC"
                  alt=""
                  class="ml-5 h-16 w-16 flex-shrink-0" /><img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
              <div class="flex h-40 cursor-pointer items-center rounded px-10"
                >分享配置<img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAOVBMVEUAAAD///////////////////////////////////////////////////////////////////////8KOjVvAAAAEnRSTlMAAQMnVVdgZ4CXmJmkqLrm/P6fh0bUAAAASUlEQVQ4y93TwQGAIBADwSgigiiw/RdrBXd+lXxnv5Fm21qj7xfdLSr4ReyzFZsdLDfAYfsJ0ILp5duu/OJKw3cpDd+lPfz0TQ/XaAbiCloU3gAAAABJRU5ErkJggg=="
                  class="Icon-dCXBMr bFdKfA ml-auto"
              /></div>
            </div>
          </div> -->
          <div class="flex-1">
            <div>
              <!-- <div class="flex flex-col bg-white-light p-20">
                <div class="flex items-center">
                  <div>访问设置：</div>
                  <label class="ml-20 flex cursor-pointer items-center"
                    ><input type="radio" readonly="" name="access_type" value="1" checked="" /><span
                      class="ml-5"
                      >允许访问</span
                    ></label
                  ><label class="ml-20 flex cursor-pointer items-center"
                    ><input type="radio" readonly="" name="access_type" value="0" /><span
                      class="ml-5"
                      >不允许访问</span
                    ></label
                  ><label class="ml-20 flex cursor-pointer items-center"
                    ><input type="radio" readonly="" name="access_type" value="2" /><span
                      class="ml-5"
                      >密码访问</span
                    ><img
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAAXNSR0IArs4c6QAAALpQTFRFAAAA//////9V/79A/8wz/9sk/8wa/78g/8Yc/7wb/8UX/70T/8EX/7wU/74U/7sR/78U/7wV/74U/7wT/7wS/7wU/70S/7sT/70S/70R/7wS/7wR/70T/70S/7sR/7wS/70S/7sT/7wR/7wS/7wS/7wR/7wR/7sS/7sS/7wS/7wS/7sS/7sR/7wS/7sS/7wS/7sS/7sS/7wR/7wS/7sS/7sS/7wS/7sR/7wR/7wR/7sR/7sR/7wR/7sRJQGMOwAAAD10Uk5TAAEDBAUHChASExYbISYnLTQ9P0RFTFVeZWhydnt/h42Ol6Goqq+zvMTFxsvS2eLk5unu8vT19vj6+/z9/j7Ot4gAAACjSURBVDjLzcrHFoJAFAPQiF2xF+y9d0UFEf//tyQrVpk1WbxJ5lwgMXl7fhA24j31oxzS8cePiUE7jOarCgWKN84+JFhzbSBBj+NekqDy5OhAgcyRfQ4JJqznnATNb9Q+dSiQv7CNIMGSZWdJ4PB1bShgu3wdKGDt+awgwZj3WpBgGEQnbEECj2cGDZhT1gy8GsxgADPYpszgUYYZdGEGCyQ0fzhEN7Oo8bsdAAAAAElFTkSuQmCC"
                      alt=""
                      class="ml-5 h-16 w-16 flex-shrink-0" /></label
                  ><label class="ml-20 flex cursor-pointer items-center"
                    ><input type="radio" readonly="" name="access_type" value="3" /><span
                      class="ml-5"
                      >企业内部访问</span
                    ><img
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAAXNSR0IArs4c6QAAALpQTFRFAAAA//////9V/79A/8wz/9sk/8wa/78g/8Yc/7wb/8UX/70T/8EX/7wU/74U/7sR/78U/7wV/74U/7wT/7wS/7wU/70S/7sT/70S/70R/7wS/7wR/70T/70S/7sR/7wS/70S/7sT/7wR/7wS/7wS/7wR/7wR/7sS/7sS/7wS/7wS/7sS/7sR/7wS/7sS/7wS/7sS/7sS/7wR/7wS/7sS/7sS/7wS/7sR/7wR/7wR/7sR/7sR/7wR/7sRJQGMOwAAAD10Uk5TAAEDBAUHChASExYbISYnLTQ9P0RFTFVeZWhydnt/h42Ol6Goqq+zvMTFxsvS2eLk5unu8vT19vj6+/z9/j7Ot4gAAACjSURBVDjLzcrHFoJAFAPQiF2xF+y9d0UFEf//tyQrVpk1WbxJ5lwgMXl7fhA24j31oxzS8cePiUE7jOarCgWKN84+JFhzbSBBj+NekqDy5OhAgcyRfQ4JJqznnATNb9Q+dSiQv7CNIMGSZWdJ4PB1bShgu3wdKGDt+awgwZj3WpBgGEQnbEECj2cGDZhT1gy8GsxgADPYpszgUYYZdGEGCyQ0fzhEN7Oo8bsdAAAAAElFTkSuQmCC"
                      alt=""
                      class="ml-5 h-16 w-16 flex-shrink-0" /></label
                ></div>
                <div class="mt-20 flex items-center">
                  <div class="text-orange">允许所有人可以通过地址正常访问作品。</div>
                </div>
              </div> -->
              <div class="flex p-20">
                <div class="grow">
                  <div class="flex">
                    <div>作品地址：</div>
                    <a
                      class="TextLink-bVTaHB iRcVIa ml-auto text-blue cursor-pointer"
                      target="_blank"
                      :href="panoLink"
                      >新窗口打开</a
                    >
                    <!-- <a
                      class="TextLink-bVTaHB iRcVIa ml-auto text-blue cursor-pointer"
                      target="_blank"
                      >导出所有场景分享链接</a
                    ><a
                      class="TextLink-bVTaHB iRcVIa ml-15 text-blue cursor-pointer"
                      target="_blank"
                      >新窗口打开</a
                    > -->
                  </div>
                  <div class="mt-5 flex items-center">
                    <div class="relative flex items-center h-30 grow"
                      ><input
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black pr-10"
                        disabled
                        :value="panoLink"
                      />
                      <div class="absolute right-0 flex items-center"></div>
                    </div>
                    <button
                      @click="handleCopyShareLink('LINK')"
                      class="Button-jTjrsS fToPnQ ml-10 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                    >
                      复制
                    </button>
                  </div>
                  <div class="mt-20 flex items-center">
                    <div>嵌入到网站：</div>
                  </div>
                  <div class="mt-5 flex items-center">
                    <div class="relative flex items-center h-30 grow"
                      ><input
                        class="w-full h-full pl-10 rounded border focus:outline-none focus:ring-2 focus:ring-blue bg-white text-black pr-10"
                        disabled
                        :value="panoIframeLink"
                      />
                      <div class="absolute right-0 flex items-center"></div>
                    </div>
                    <button
                      @click="handleCopyShareLink('CODE')"
                      class="Button-jTjrsS fToPnQ ml-10 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                    >
                      复制
                    </button>
                  </div>
                  <div class="Tip-wfKVt cLnSgJ mt-20 text-sm text-black-gray">
                    如嵌入后显示异常，请在html页面的head里加入以下代码：
                  </div>
                  <div class="Tip-wfKVt cLnSgJ text-sm text-black-gray"
                    >&lt;meta name="viewport" content="width=device-width, user-scalable=no,
                    initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0" /&gt;
                  </div>
                </div>
                <div class="ml-20 shrink-0">
                  <div class="ml-15">作品二维码</div>
                  <!-- <img
                    class="mt-5 h-130 w-130"
                    src="https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/666eb307a17989a1fdf495c6.png"
                  /> -->
                  <!-- logo="https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/666eb307a17989a1fdf495c6.png" -->
                  <QrCode :value="panoLink" class="mt-5 h-150 w-150" :width="150" :logo="logoObj" />
                  <button
                    @click="handleUpdateLogo"
                    class="Button-jTjrsS fToPnQ mt-10 w-full flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
                  >
                    修改图标
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!--素材库组件-->
    <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, reactive} from 'vue';
  import { copyText } from '@/utils/copyTextToClipboard.ts';
  import { BasicModal, useModalInner, useModal } from '/@/components/Modal';
  import { QrCode } from '@/components/Qrcode';
  import { getOneByTypeVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';
  import MaterialIndex from '@/views/material/index.vue';
  import staticLogo from '@/assets/images/logo.png';
  import { DictUnderline } from '@/modules/pano/enum/panoramaEnum';

  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();

  let dataObj = ref({});
  const siteDomain = ref('');
  const panoLink = ref('');
  const panoIframeLink = ref('');
  let iframe = '<iframe src="{panoLink}" frameborder="no" height="100%" width="100%"></iframe>';
  const logoObj = ref({
    src: staticLogo,
    logoSize: 0.2,
    crossOrigin: 'anonymous',
  });

  //数据初始化
  const [register, { closeModal }] = useModalInner(async (data) => {
    if (data) {
      dataObj.value = data.data;
      await initShareData();
    }
  });

  async function initShareData() {
    let recordId = dataObj.value.recordId;
    const defaultLogoObj = await getOneByTypeVrDefaultLogoApi('DEFAULT_LOGO');
    logoObj.value.src = defaultLogoObj?.logoUrl || staticLogo;

    const dictList = await listByUnderCaseKeySysDataDictApi([
      DictUnderline.pano_link,
      DictUnderline.site_domain,
    ]);
    dictList.forEach((item) => {
      if (item.underCaseKey === DictUnderline.pano_link) {
        panoLink.value = item.value.replace('{recordId}', recordId);
      }
      if (item.underCaseKey === DictUnderline.site_domain) {
        siteDomain.value = item.value;
      }
    });
    panoLink.value = siteDomain.value + panoLink.value;
    panoIframeLink.value = iframe.replace('{panoLink}', panoLink.value);
  }

  //复制链接
  function handleCopyShareLink(type: string) {
    let text = type == 'CODE' ? panoIframeLink.value : panoLink.value;
    copyText(text);
  }

  /**
   * 修改图标
   */
  function handleUpdateLogo() {
    openModalMaterialIndex(true, {
      data: {
        rowSelectType: 'radio',
        queryClassified: 'image',
      },
    });
  }

  /**
   * 确定选择素材
   */
  function handleSelectMateriaSuccess(rowsData) {
    let logo = rowsData[0].thUrl;
    logoObj.value.src = logo;
  }
</script>
<style scoped>
  @import '../css/share.scss';
  @import '../css/pano-design.scss';
</style>
@/modules/pano/enum/panoramaEnum