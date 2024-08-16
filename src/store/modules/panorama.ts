import { defineStore } from 'pinia';
import { store } from '@/store';
import { MenuEnum } from '@/enums/panoramaEnum';

interface PanoramaObject {
  panoramaData: {};
  copiedData: {};
  menuType: MenuEnum.GLOBAL_SETTING;
  currMarker: {};
  viewerPosition: {};
  scene: {};
  markerAction: '';
}

export const panoramaStore = defineStore({
  id: 'app-panorama',
  state: (): PanoramaObject => ({
    panoramaData: {},
    copiedData: {},
    menuType: MenuEnum.GLOBAL_SETTING,
    currMarker: {},
    viewerPosition: {},
    scene: {},
    markerAction: '',
  }),
  getters: {
    /**
     * 获取全景数据
     * @param state
     * @returns
     */
    getPanoramaData(state): Object {
      return state.panoramaData;
    },
    /**
     * 获取全景数据ID
     * @param state
     * @returns
     */
    getPanoramaId(state): Object {
      return state.panoramaData.vrPanorama.id;
    },
    /**
     * 获取全景副本数据
     * @param state
     * @returns
     */
    getCopiedData(state): Object {
      // return JSON.parse(JSON.stringify(state.copiedData));
      return state.copiedData;
    },
    /**
     * 获取当前菜单类型
     * @param type 菜单类型
     */
    getMenuType(state): string {
      return state.menuType;
    },
    /**
     * 当前标记
     */
    getCurrMarker(state): Object {
      return state.currMarker;
    },
    /**
     * 全景图当前坐标
     */
    getViewerPosition(state): Object {
      return state.viewerPosition;
    },
    /**
     * 当前选中的场景
     */
    getScene(state) {
      return state.scene;
    },
    /**
     * 获取当前选中场景的热点标记
     */
    getMarkersBySceneId(state) {
      const markers = state.scene.markers;
      return markers.length > 0 ? markers : [];
    },
    /**
     * 获取当前选中场景的热点标记中的某个热点标记
     * @param elementId 元素id
     * @returns 热点标记对象
     */
    getMarkersByElementId: (state) => (elementId) => {
      console.log('domId', elementId)
      return state.scene.markers.find(item => item.elementId === elementId);
    },
    /**
     * 当前场景的下标
     */
    getSceneIndex(state) {
      const sceneIndex = state.panoramaData.vrPanoramaScene.findIndex(
        (item) => item.id == state.scene.id,
      );

      console.log('当前场景下标', sceneIndex);
      return sceneIndex;
    },
    /**
     * 当前场景所选标记下标-看情况使用
     */
    getMarkerIndex(state) {
      const markerIndex = state.scene.markers.findIndex((item) => {
        return item.id == state.currMarker.id;
      });
      console.log('当前场景热点标记所选下标', markerIndex);
      return markerIndex;
    },
  },
  actions: {
    /**
     * 把全景数据设置到store
     * @param info  数据
     */
    setPanoramaData(pData: Partial<PanoramaObject>) {
      this.panoramaData = { ...pData };
      // this.copiedData = { ...pData };
      this.copiedData = JSON.parse(JSON.stringify(pData));
    },
    /**
     * 设置当前菜单类型
     * @param type 菜单类型
     */
    setMenuType(type) {
      this.menuType = type;
    },
    /**
     * @param marker 当前标记
     */
    setCurrMarker(marker) {
      this.currMarker = { ...marker };
      // this.currMarker = marker;
    },
    /**
     * @param position 坐标
     */
    setViewerPosition(position) {
      this.viewerPosition = position;
    },
    /**
     * @param scene 场景
     */
    setScene(scene) {
      this.scene = scene;
    },
    /**
     * @param markerType 当前热点操作
     */
    setMarkerAction(markerAction) {
      this.markerAction = markerAction;
    },
  },
});

// Need to be used outside the setup
export function usePanoramaStoreWithOut() {
  return panoramaStore(store);
}
