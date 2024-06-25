<template>
  <BasicModal
    title="分享"
    width="60%"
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
                  <div>作品二维码</div>
                  <img
                    class="mt-5 h-130 w-130"
                    src="data:image/png;base64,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"
                  />
                  <button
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
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, reactive, defineComponent } from 'vue';
  import { copyText } from '@/utils/copyTextToClipboard.ts';
  import { BasicModal, useModalInner, useModal } from '/@/components/Modal';
  import { getOneByTypeVrDefaultLogoApi } from '@/api/pano/VrDefaultLogoApi';
  import { listByUnderCaseKeySysDataDictApi } from '@/api/sys/SysDataDictApi';

  let dataObj = ref({});
  const logoUrl = ref('');
  const siteDomain = ref('');
  const panoLink = ref('');
  const panoIframeLink = ref('');
  let iframe = '<iframe src="{panoLink}" frameborder="no" height="100%" width="100%"></iframe>';
  const shareQRCodeImage = ref('');

  //数据初始化
  const [register, { closeModal }] = useModalInner(async (data) => {
    if (data) {
      dataObj.value = data.data;
      console.log(dataObj.value.recordId)
      await initShareData();
    }
  });

  async function initShareData() {
    let recordId = dataObj.value.recordId;
    const logoObj = await getOneByTypeVrDefaultLogoApi('DEFAULT_LOGO');
    logoUrl.value = logoObj?.logoUrl;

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
    panoIframeLink.value = iframe.replace('{panoLink}', panoLink.value);
  }

  //复制链接
  function handleCopyShareLink(type: string) {
    let text = type == 'CODE' ? panoIframeLink.value : panoLink.value;
    copyText(text);
  }
</script>
<style scoped>
  @import './css/share.scss';
  @import './css/pano-design.scss';
</style>
