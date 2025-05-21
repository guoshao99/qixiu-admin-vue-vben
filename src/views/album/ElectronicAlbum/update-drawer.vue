<template>
  <Modal
    :title="getTitle"
    v-model:open="showModal"
    :centered="true"
    :destroyOnClose="true"
    :maskClosable="false"
    width="60%"
    :bodyStyle="{ height: '700px', overflow: 'auto', overflowX: 'hidden' }"
    :footer="null"
    @cancel="handleCancel"
  >
    <div class="container">
      <Form
        ref="formRef"
        :model="formState"
        name="basic"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
        autocomplete="off"
        @finish="onFinish"
        @finish-failed="onFinishFailed"
      >
        <FormItem
          :label-col="{ span: 3 }"
          :wrapper-col="{ span: 20 }"
          label="标题"
          name="title"
          :rules="[{ required: true, message: '请输入标题' }]"
        >
          <Input v-model:value="formState.title" :maxlength="100" placeholder="请输入标题" />
        </FormItem>
        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="所属书架" name="bookshelfId">
              <Select v-model:value="formState.bookshelfId" placeholder="请选择所属书架">
                <SelectOption :value="item.id" v-for="(item, index) in bookshelfList" :key="item.id">
                  {{ item.name }}
                </SelectOption>
              </Select>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="预览效果" name="viewEffect">
              <Select v-model:value="formState.viewEffect" placeholder="请选择预览效果">
                <SelectOption :value="ViewEffectEnum.TURN_BOOK">翻书</SelectOption>
                <!-- <SelectOption :value="ViewEffectEnum.SLIDE_UP_DOWN">上下滑动</SelectOption> -->
              </Select>
            </FormItem>
          </Col>
        </Row>
        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="封面图" name="coverImage">
              <div>
                <div
                  v-if="formState.coverImage"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'coverImage')"
                >
                  <img :src="formState.coverImage" alt="加载失败" class="img" />
                </div>
                <div
                  v-else
                  class="upload"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'coverImage')"
                >
                  <plus-outlined />
                  <div class="ant-upload-text"></div>
                </div>
              </div>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="背景图" name="bgImage">
              <div>
                <div
                  v-if="formState.bgImage"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'bgImage')"
                >
                  <img :src="formState.bgImage" alt="加载失败" class="img" />
                </div>
                <div
                  v-else
                  class="upload"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'bgImage')"
                >
                  <plus-outlined />
                  <div class="ant-upload-text"></div>
                </div>
              </div>
            </FormItem>
          </Col>
        </Row>
        <FormItem
          label="画册列表"
          name="albumImgs"
          :label-col="{ span: 3 }"
          :wrapper-col="{ span: 20 }"
          :rules="[{ required: true, message: '请上传画册' }]"
        >
          <div>
            <VueDraggable ref="albumImgsVueDraggable" v-model="formState.albumImgs">
              <div class="imgs-container" v-for="(img, index) in formState.albumImgs">
                <img :key="index" :src="img.objectUrl" alt="加载失败" class="img albumImgs" />
                <div class="overlay"></div>
                <div class="delete-btn" @click="handleRemoveAlbumImgs(index)">
                  <img class="delete-btn" src="@/assets/images/common/close.png" alt="Delete" />
                </div> </div
            ></VueDraggable>

            <div
              class="upload"
              v-if="formState.albumImgs?.length < albumLength || !formState.albumImgs"
              @click="
                handleChoiceMaterial(FileClassified.IMAGE, 'albumImgs', RowSelectType.CHECKBOX)
              "
            >
              <plus-outlined />
              <div class="ant-upload-text"></div>
            </div>
          </div>
        </FormItem>
        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="作者昵称" name="author">
              <Input
                v-model:value="formState.author"
                :maxlength="50"
                showCount
                placeholder="请输入作者昵称"
              />
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="作者头像" name="avatar">
              <div>
                <div
                  v-if="formState.avatar"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'avatar')"
                >
                  <img :src="formState.avatar" alt="加载失败" class="img" />
                </div>
                <div
                  v-else
                  class="upload"
                  @click="handleChoiceMaterial(FileClassified.IMAGE, 'avatar')"
                >
                  <plus-outlined />
                  <div class="ant-upload-text"></div>
                </div>
              </div>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="背景颜色" name="bgColor">
              <Popover trigger="click" v-model:open="popoverOpenChange">
                <template #content>
                  <Sketch
                    :alpha="true"
                    :color="formState.bgColor"
                    @close="colorPickerClose"
                    @update:color="handleColorConfirm"
                  />
                </template>
                <Input v-model:value="formState.bgColor" readonly placeholder="请选择背景颜色">
                  <template #addonAfter>
                    <BgColorsOutlined @click="handleColorChoice" />
                  </template>
                </Input>
              </Popover>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="访问量" name="pageView">
              <InputNumber
                v-model:value="formState.pageView"
                :maxlength="11"
                placeholder="请输入访问量"
              />
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Input type="hidden" v-model:value="formState.bgMusic" />
          <Col :span="formAttr.span">
            <FormItem label="背景音乐" name="bgMusic">
              <Input v-model:value="formState.musicName" placeholder="请选择背景音乐">
                <template #addonAfter>
                  <CloudUploadOutlined
                    @click="handleChoiceMaterial(FileClassified.AUDIO, 'bgMusic')"
                  />
                </template>
              </Input>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="点赞量" name="likeCount">
              <InputNumber
                v-model:value="formState.likeCount"
                :maxlength="11"
                placeholder="请输入点赞量"
              />
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示点赞" name="showLike">
              <RadioGroup v-model:value="formState.showLike">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示背景音乐" name="showMusic">
              <RadioGroup v-model:value="formState.showMusic">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="音乐自动播放" name="musicAutoplay">
              <RadioGroup v-model:value="formState.musicAutoplay">
                <Radio :value="true">是</Radio>
                <Radio :value="false">否</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示访问量" name="showPageView">
              <RadioGroup v-model:value="formState.showPageView">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示标题" name="showTitle">
              <RadioGroup v-model:value="formState.showTitle">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="循环播放" name="loopPlay">
              <RadioGroup v-model:value="formState.loopPlay">
                <Radio :value="true">是</Radio>
                <Radio :value="false">否</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示音效" name="showSound">
              <RadioGroup v-model:value="formState.showSound">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示缩放" name="showZoom">
              <RadioGroup v-model:value="formState.showZoom">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示缩略图" name="showThumbnail">
              <RadioGroup v-model:value="formState.showThumbnail">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示自动播放" name="showAutoPlay">
              <RadioGroup v-model:value="formState.showAutoPlay">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示分享" name="showShare">
              <RadioGroup v-model:value="formState.showShare">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示下载" name="showDown">
              <RadioGroup v-model:value="formState.showDown">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="显示全屏" name="showFull">
              <RadioGroup v-model:value="formState.showFull">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
          <Col :span="formAttr.span">
            <FormItem label="显示底部工具栏" name="showBottomTool">
              <RadioGroup v-model:value="formState.showBottomTool">
                <Radio :value="true">显示</Radio>
                <Radio :value="false">不显示</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row>

        <!-- <Row :gutter="formAttr.gutter">
          <Col :span="formAttr.span">
            <FormItem label="制作方式" name="makeMondth">
              <RadioGroup v-model:value="formState.makeMondth">
                <Radio :value="MakeMondthEnum.UP_IMAGE">上传图片</Radio>
                <Radio :value="MakeMondthEnum.UP_PDF">上传PDF</Radio>
              </RadioGroup>
            </FormItem>
          </Col>
        </Row> -->

        <FormItem
          :label-col="{ span: 3 }"
          :wrapper-col="{ span: 20 }"
          label="画册描述"
          name="albumDesc"
        >
          <Textarea
            v-model:value="formState.albumDesc"
            :maxlength="500"
            :rows="4"
            placeholder="请输入画册描述"
            showCount
          />
        </FormItem>
        <FormItem
          :label-col="{ span: 3 }"
          :wrapper-col="{ span: 20 }"
          label="分享描述"
          name="shareDesc"
        >
          <Textarea
            v-model:value="formState.shareDesc"
            :maxlength="300"
            :rows="4"
            placeholder="请输入分享描述"
            showCount
          />
        </FormItem>
        <div class="footerBtn">
          <Button @click="handleCancel">取消</Button>
          <Button type="primary" html-type="submit">保存</Button>
        </div>
      </Form>
    </div>
    <!--素材库组件-->
    <MaterialIndex @register="registerMaterialIndex" @success="handleSelectMateriaSuccess" />
  </Modal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref, defineProps, reactive, watch } from 'vue';
  import { MakeMondthEnum, ViewEffectEnum } from '@/enums/albumEnum';
  import { Sketch } from '@/components/ColorPicker';
  import MaterialIndex from '@/views/material/index.vue';
  import { useModal } from '@/components/Modal';
  import { useMessage } from '@/hooks/web/useMessage';
  import { FileClassified, MateriaUserType, RowSelectType } from '@/modules/pano/enum/panoramaEnum';
  import {
    insertElectronicAlbumApi,
    updateElectronicAlbumApi,
    retrieveElectronicAlbumApi,
  } from '@/api/album/ElectronicAlbumApi';
  import { queryListApi } from '@/api/album/ElectronicBookshelfApi';
  import { PlusOutlined, BgColorsOutlined, CloudUploadOutlined } from '@ant-design/icons-vue';
  import {
    Button,
    Tooltip,
    Select,
    SelectOption,
    Modal,
    Input,
    Popover,
    Image,
    Form,
    FormItem,
    Row,
    Col,
    RadioGroup,
    Radio,
    Switch,
    InputNumber,
    Textarea,
  } from 'ant-design-vue';
  import { VueDraggable } from 'vue-draggable-plus';

  const { createMessage } = useMessage();

  // 素材库组件弹窗
  const [registerMaterialIndex, { openModal: openModalMaterialIndex }] = useModal();

  const props = defineProps({
    recordId: {
      type: String,
      default: null,
    },
    show: {
      type: Boolean,
      default: false,
    },
  });
  const showModal = ref(props.show);

  watch(
    () => props.show,
    (n) => {
      showModal.value = n;
    },
  );

  const formAttr = reactive({
    gutter: 24,
    span: 12,
  });

  const getTitle = computed(() => (!unref(props.recordId) ? '新增画册' : '编辑画册'));

  const emit = defineEmits(['success', 'cancel']);

  const formRef = ref(null);
  const formState = ref({
    id: null,
    bookshelfId: null,
    title: null,
    showTitle: true,
    viewEffect: ViewEffectEnum.TURN_BOOK,
    coverImage: null,
    bgImage: null,
    bgColor: null,
    author: null,
    avatar: null,
    pageView: 0,
    showPageView: true,
    likeCount: 0,
    showLike: true,
    showMusic: true,
    bgMusic: null,
    musicName: null,
    musicAutoplay: true,
    loopPlay: true,
    albumDesc: null,
    shareDesc: null,
    makeMondth: MakeMondthEnum.UP_IMAGE,
    albumImgs: [],
    showSound: true,
    showZoom: true,
    showThumbnail: true,
    showAutoPlay: true,
    showShare: true,
    showDown: true,
    showFull: true,
    showBottomTool: true,
  });

  const albumLength = 30;
  const popoverOpenChange = ref(false);
  const field = ref(null);
  const bookshelfList = ref([]);

  getBookshelfList();
  getAlbumDetails();

  async function getBookshelfList() {
    bookshelfList.value = await queryListApi();
  }

  async function getAlbumDetails() {
    if (props.recordId) {
      formState.value = await retrieveElectronicAlbumApi(props.recordId);
    }
  }

  function handleRemoveAlbumImgs(index) {
    formState.value.albumImgs.splice(index, 1);
  }

  function handleColorChoice() {
    popoverOpenChange.value = true;
  }

  function handleChoiceMaterial(classified, busType, many) {
    field.value = busType;
    const data = {
      queryClassified: classified,
      rowSelectType: many || RowSelectType.RADIO,
    };
    openModalMaterialIndex(true, {
      data: data,
    });
  }

  /**
   * 确定选择素材
   */
  function handleSelectMateriaSuccess(rowsData) {
    const url = rowsData[0].url;
    if (Object.keys(formState.value).includes(field.value)) {
      if (field.value === 'bgMusic') {
        formState.value.bgMusic = url;
        formState.value.musicName = rowsData[0].originalFilename;
      } else if (field.value == 'albumImgs') {
        rowsData.forEach((item) => {
          let imgObj = { objectUrl: item.url, thObjectUrl: item.thUrl, objectId: item.objectId }
          if (formState.value.albumImgs?.length < albumLength) {
            formState.value.albumImgs.push(imgObj);
          } else {
            formState.value.albumImgs[0] = imgObj;
          }
        });
      } else {
        formState.value[field.value] = url;
      }
    }
  }

  //关闭选择颜色
  function colorPickerClose() {
    popoverOpenChange.value = false;
  }

  //选择颜色确定
  function handleColorConfirm(colorObj) {
    console.log(colorObj);
    formState.value.bgColor = colorObj.hex6;
    colorPickerClose();
  }

  function handleCancel() {
    showModal.value = false;
    emit('cancel');
  }
  async function onFinish() {
    try {
      if (props.recordId) {
        await updateElectronicAlbumApi(props.recordId, formState.value);
      } else {
        await insertElectronicAlbumApi(formState.value);
      }
      showModal.value = false;
      formRef.value.resetFields();
      createMessage.success('保存成功');
      emit('success');
    } finally {
    }
  }

  async function onFinishFailed() {
    createMessage.error('有必填项未填写');
  }
</script>

<style lang="less">
  .container {
    padding-top: 20px;
    padding-bottom: 20px;
    margin-bottom: 50px;
  }
  .upload {
    border-radius: 5px;
    border: 1px dashed #d0d0d0;
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 80px;
      height: 80px;
    }
  }

  .upload:hover {
    border-color: rgb(84, 84, 161);
    cursor: pointer;
  }

  .img {
    width: 80px;
    height: 80px;
    border-radius: 5px;
  }

  .imgs-container {
    display: inline-block;
    white-space: normal;
    padding: 5px;
    position: relative;
    img {
      max-width: 100%;
    }

    .overlay {
      position: absolute;
      padding: 5px;
      top: 5px;
      left: 5px;
      width: 80px;
      height: 20px;
      background-color: black;
      opacity: 0.3;
    }

    .delete-btn {
      position: absolute;
      top: 2px;
      right: 2px;
      cursor: pointer;
      width: 20px;
    }
  }

  .footerBtn {
    position: absolute;
    background-color: white;
    height: 80px;
    bottom: 0;
    left: 0;
    width: 100%;
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    button {
      margin: 0 10px;
    }
  }
</style>
@/modules/pano/enum/panoramaEnum