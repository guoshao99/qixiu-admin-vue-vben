<template>
  <BasicModal
    v-bind="$attrs"
    @register="register"
    width="60%"
    title="选择目标场景"
    :centered="true"
    :destroyOnClose="true"
    :maskClosable="false"
    @ok="handleSceneSelectRows"
    :defaultFullscreen="false"
    :canFullscreen="false"
  >
    <div class="modalParts__Backdrop-hxFAGF hlCApp">
      <div
        class="modalParts__Wrapper-bAclRc huAFip text-base SceneModal__StyledModal-fiRrDl jwCksh"
      >
        <div class="modalParts__StyledModal-bBZoSv hlREkb">
          <div class="modalParts__Header-dzwDaY DrQED p-10">
            <!-- <div class="flex w-full items-center">
              <div class="Title-fiRxjo kysLRI text-xl font-medium">场景名称</div>
              <div class="relative flex items-center ml-10 h-30 w-150"
                ><input
                  class="w-full h-full pl-10 rounded border focus:outline-none bg-white text-black pr-10"
                  placeholder="请输入场景名称"
                />
                <div class="absolute right-0 flex items-center"></div>
              </div>
              <button
                class="Button-jTjrsS fToPnQ ml-5 flex items-center justify-center rounded outline-none focus:outline-none px-10 text-white bg-blue hover:bg-blue-active h-30 text-base"
              >
                搜索
              </button>
            </div> -->
          </div>
          <div class="modalParts__Content-jilZIC gCyZNG-p">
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
                <div class="mb" v-for="(item, index) in panoramaData.vrPanoramaGroup" :key="index">
                  <div class="flex h-50 items-center bg-white-light px-20">
                    <div class="truncate">{{ item.groupName }}</div>
                  </div>
                  <div class="SceneModal__SubGroupList-liLYKo hupOOO">
                    <div
                      class="SceneModal__GroupLine-kQfXbs SceneModal__LineFix-jJJhuE biJDUo bZUgZj"
                    ></div>
                    <div
                      v-if="item.children.length > 0"
                      v-for="(citem, cindex) in item.children"
                      :key="cindex"
                      class="SceneModal__GroupLine-kQfXbs SceneModal__SubGroup-dcTYWC biJDUo geRHYp"
                    >
                      <div class="truncate">{{ citem.groupName }}</div>
                      <div class="flex flex-wrap">
                        <div
                          class="mr-10 mt-10"
                          v-for="(scene, sindex) in getByGroupScenes(citem.id)"
                          :key="sindex"
                        >
                          <div
                            @click.stop="handlerChooseScene(scene)"
                            class="relative h-80 w-80 flex-shrink-0 rounded border-2 border-transparent focus:outline-none cursor-pointer"
                          >
                            <img
                              :class="isInChoose(scene) ? 'ring-2 ring-orange' : ''"
                              class="Image-bQSkvr hyFyhU h-full w-full rounded"
                              :src="scene.sceneCover"
                            />
                            <div
                              class="absolute bottom-0 left-0 right-0 truncate rounded-b bg-black-black bg-opacity-50 px-2 text-center text-sm text-white"
                            >
                              {{ scene.sceneName }}
                            </div>
                            <!-- <img
                              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAAgCAYAAABdP1tmAAAIfElEQVR4AdyY85Nd2R7F+/0Z7+fYdjK2PRMbnY7R1iQ3PZ6JbttJ27Z927Zt90Vjvb3qVJ2K/TSfqt265+z9XV/uRI8QAP/YYdNzdPu1ntztip7xbYpu/C8v2khbaTNtB0ANFAK9Hdf6/7lN0ZPEB/8fF22nBrGkyNwr5v9ZFLXoMWT8w99hUYse8/DvIoha9J7WALZe7cJ+x17YJo7iDZuuV3Iw9/zseg8UYUO44DXA319Zo9B72sFbf2xHZYcaxMy/D1uvdPLv+OSPblR3ap+4cuvV8vP37XulA+c8u0GKW6aw5cc2Pger4EG+97TFsx/rhCcK4iGbLOph5FEPkl41ii1WzRSJz/9oxdPoH9Vhs1WTLGqfQy9FwjN9GKedG0HquyZx0qUNBu5dUMb14Rng2XTKswvi4TQio3aSRmFgVAMyOzvH39HQo8HHijIQjXYGX1tE3bdMHLJA+kbU2GBczgjQCTBw7QRR1Y/ixO1CPMj3vxbiU/MEfGwUgY8Mw9A3PAli7pTN3/GxcSQ+s0rDJuNibLFupZ3PJohi6Nmy1gk8iqFxHd43SwOZ0uiw4OubMLNPhW9CFb4yDsQ3Rr4gNGjdRZU4vIX74YRdLUhudT+O/S69PzyuRkpxJ1JLe/H6xXjsVohlHYGd5oHQ6KZBTJQJ2GkZit1XovCpWSLWXyrgns8uiN7caFqJ1y+nYIdBALYccsSmvdeh9M8GuZtQh7cvRsqCluzxRHReG8hF2xx8bxkO0js0ibXnc5imTF0cvVkMklPRhcM/x4OoKtqw8Fsllu73wcoT0ZgSEX8Skaoe2kYbn1OQSQVW6cdiyd47WPidPV4/7oJJtRZjkxpsPnYHb58LlgUtPxKCmPxOkMtORdh5Nek+QYzON382QlU7CDIwMgVVVRfI4OgkorIbEKNqx+HrhbKg5MI2xOXUIja7BvF5TahqGQKJyu/DJvPa56whppxlI9YbFmPN2QysMkhARnk3yB9eWVi67+49EZrG8sPBcoQu2auwS5Fyj6BscK+Dyno8DUvPcnA/smaPLQ5fCYDp7RjsOOYCc/tkkIjcDuHscjr9eZtCh5T7Fg1wTpTE9AxNYPXBO2BqvGucAFnQoSBRB+0g+n9lPBChbNCjb1sUwkwUt+GNaBhej4S1Qzyue6XBxjUZJvZpMHNR4QPDKEZcErTPETnlHSDHf4mBuZ20Z3hWCx3NRvPsgu4V5ZY6BEJGJzQ4cyuHRoqmkC4LWnYoUKTEoNRSzeMeFmRWA6Ye62TdfkfM//JPmNnGg/jElWLJD/b4xCic6S0L2nDMF7mVPSAnr2fA0jkLkqBmIajo+QUx7TgvHoVXWg8+tcqSa2jZQX8MjaklQ/RDH0o5NgS27/VnU0QN6pBc1AFLl2wQv6RqnL6ZCRKT1yYL2qQfjBxZUCasXPPkCD23IIr54p7B2do9AlJU04lJKcdh4loiC9pqEAxCUSuOhmGXTepDTYF1dMq5HiS7qh9WbipJUHIdMip6QSxc82VBG08EoqJpAGSfTdLLCeLDG4zL0NQ1BiunFPx1NwXEJSQXOy2C4Rlfh80nQ+AUVgTbIKk2QEGjajhF1+OsUgWn8BLcCCjCugu5YC1SUE6N5JirnoUiQjkgmWUd4MDmYveUBR33F9HUgrx+NuTFBbF2aAAH4pvnQrHgq+uieNMlQWEqcGYw15cd8MPiXa7gSivpwL2YuxeDs4mpyCHIOfTxz3XQ6GbEINVgw5G7oiYyQSiERGXVi/FgJwv6zir63pRmRF88QrxWbDAqAbsZC/lWQAGIe1SZaNFBWHUyDqtPp4Cfn1PmYG5uDjMzsyip7ZIEuRVj5XFxDbqmwnuKGjDlaMQemxSYOaaDbX/rSX+kFjaDjIyrsfWoGxbvdodjSCHcIkrgFV8NkqhqxiemcfjZpwTu0eUwdMx7kRrqYIoIUaVYcyYNypByEI840a3OZXHois5Vjf23aqCWBiHuRhUgIq1CFsTa8c8eACNg6N0NRmrFkVAwstvOxyGzvAeEXPorSoj0EvUXDkZW/9dYaLTTIJdvJ4N3yUn1NPYq4rDiWATL4cXmEFOFPV8ZVgXC2qF33rrWAs+MYeimZ0Gyy9qx8IufEZYiCQpIa8aXP5Wiqn0C5JhDI9jlPrtWBK+UdowL44hWNyPERGDRTicObzGr8uES24BpEW0pOo1YvNNZOLJWHhHHb5dwDDzXTeHeKxC9IQRVy4I2GRWitV8LQopqe7B2n4OoLVtYO6XgQWj06yaiMZhVoGNAA0I6+8exyzyA1yqRnpH4UFF+3z0uIa8By3bagfXK5RFTAaLRzeKbv1rYiV9ekIcQxLnyZ2gTmAam9qlsEqwJppPoTL646ZeHvMou5Nf0ICanEQZ/JmH1qSQw0gb2FajvGIWhbQqWfK9kZChGpGM+GEH/zC7UtA3j9B9x3Fekpy/vk7xaiebjhPSSdthG1suX0xcUVI4NBlGipXphw4lQrDmditUnhBGHPbHoewewJlhn7IpsEkyRBd/cApck1kvUXSZrSPp8txsYFXqdzYXNZ5M5U1nUnX4k+P6iHxzB2wfrleez9bMZrdjvwYsw0/65/j10b3Ng8bOjcSNhQDxY7KsNEuk1djJxWB7varzzyUZT5NL93qARfJeXSXp1zdl0Fj6fYaTF36o4Imgcn2EdSfvqx4AO4g2D3Yx78xxGS9qv4vERetJ/ktADbAzcYP3lQtBbLEj+To/yO1syhXPxZ+mzIlCc5P1a0Ggu/sw9/tWdvWAADMRQFN3/ruvgMkhbfyNIf7fJpA9hXn2IKaqpdsflmqy4ddu6N3WJQuDYaJJ82VgtRiUqOiuuEdc1dLyLY3H3WI31rLxCLjbxs3bs1cb6NRorWNxuNK6zgveZ9Q5iy++UBz9WdKZLCIKtAAAAAElFTkSuQmCC"
                              class="TypeMark__Icon-gZrabJ cOcOxF"
                            /> -->
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-else
                      class="SceneModal__GroupLine-kQfXbs SceneModal__SubGroup-dcTYWC biJDUo geRHYp"
                    >
                      <div class="flex flex-wrap">
                        <div
                          class="mr-10 mt-10"
                          v-for="(scene, sindex) in getByGroupScenes(item.id)"
                          :key="sindex"
                        >
                          <div
                            @click.stop="handlerChooseScene(scene)"
                            class="relative h-80 w-80 flex-shrink-0 rounded border-2 border-transparent focus:outline-none cursor-pointer"
                          >
                            <img
                              :class="isInChoose(scene) ? 'ring-2 ring-orange' : ''"
                              class="Image-bQSkvr hyFyhU h-full w-full rounded"
                              :src="scene.sceneCover"
                            />
                            <div
                              class="absolute bottom-0 left-0 right-0 truncate rounded-b bg-black-black bg-opacity-50 px-2 text-center text-sm text-white"
                            >
                              {{ scene.sceneName }}
                            </div>
                            <!-- <img
                              src="data:image/png;base64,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"
                              class="TypeMark__Icon-gZrabJ cOcOxF"
                          /> -->
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- <div class="mb-30">
                  <div class="flex h-50 items-center bg-white-light px-20">
                    <div class="truncate">AAA</div>
                  </div>
                  <div class="SceneModal__SubGroupList-liLYKo hupOOO">
                    <div
                      class="SceneModal__GroupLine-kQfXbs SceneModal__LineFix-jJJhuE biJDUo bZUgZj"
                    ></div>
                    <div
                      class="SceneModal__GroupLine-kQfXbs SceneModal__SubGroup-dcTYWC biJDUo geRHYp"
                    >
                      <div class="truncate">CCCCC</div>
                      <div class="flex flex-wrap">
                        <div class="mr-10 mt-10">
                          <div
                            class="relative h-80 w-80 flex-shrink-0 rounded border-2 border-transparent focus:outline-none cursor-pointer"
                          >
                            <img
                              class="Image-bQSkvr hyFyhU h-full w-full rounded"
                              src="./720漫游编辑-MrGuo_files/thumb(6).jpg"
                              size="80" />
                            <div
                              class="absolute bottom-0 left-0 right-0 truncate rounded-b bg-black-black bg-opacity-50 px-2 text-center text-sm text-white"
                            >
                              6a744e7e1e860e56d876be9e61e928d2
                            </div>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, h, reactive, defineProps } from 'vue';
  import { BasicModal, useModalInner, useModal } from '/@/components/Modal';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePanoramaStoreWithOut } from '@/store/modules/panorama';
  import { storeToRefs } from 'pinia';

  const { createMessage } = useMessage();

  const emit = defineEmits(['success', 'register']);

  const props = defineProps({
    record: {
      type: Array,
      default: null,
    },
  });

  //表格默认多选，可传入rowType = radio 修改为单选
  const multiple = ref(true);
  const rowsData = ref([]);

  const panoramaStore = usePanoramaStoreWithOut();
  const { panoramaData } = storeToRefs(panoramaStore);

  //数据初始化
  const [register, { closeModal, setModalProps }] = useModalInner(async (data) => {
    multiple.value = data.data.multiple ? true : false;
    rowsData.value = [];
    if (props.record?.length > 0) {
      props.record.forEach((r) => {
        panoramaData.value.vrPanoramaScene.forEach(s => {
          if (r == s.id) {
            rowsData.value.push(s);
          }
        });
      });
    }
  });

  function getByGroupScenes(groupId) {
    return panoramaData.value.vrPanoramaScene.filter((sitem) => sitem.groupId === groupId);
  }

  /**
   * 选择场景
   * @param scene 当前场景
   */
  function handlerChooseScene(scene) {
    if (!multiple.value) {
      if (isInChoose(scene)) {
        const index = findSceneIndex(scene);
        rowsData.value.splice(index, 1);
      } else {
        rowsData.value[0] = scene;
      }
      return;
    }

    if (rowsData.value.length > 0) {
      const index = findSceneIndex(scene);
      if (index !== -1) {
        rowsData.value.splice(index, 1);
      }
      return;
    }
    if (!isInChoose(scene)) {
      rowsData.value.push(scene);
    }
  }

  function isInChoose(scene) {
    const isSceneInRowsData = rowsData.value.some((obj) => {
      return obj.id === scene.id;
    });
    return isSceneInRowsData;
  }

  function findSceneIndex(scene) {
    const index = rowsData.value.findIndex((obj) => {
      return obj.id === scene.id;
    });
    return index;
  }

  /**
   * 确定场景选择
   */
  function handleSceneSelectRows() {
    if (rowsData.value.length == 0) {
      createMessage.error('请选择目标场景');
      return;
    }
    emit('success', rowsData.value);
    closeModal();
  }
</script>
<style scoped>
  @import '../css/pano-design.scss';
  .mb {
    margin-bottom: 0;
  }
  .hlCApp {
    height: 100%;
  }
  .gCyZNG-p {
    height: 600px;
  }
  .bZUgZj {
    height: 20px;
  }

  .geRHYp {
    padding-bottom: 30px;
  }
</style>
