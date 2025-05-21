import { defineStore } from 'pinia';
import { store } from '@/store';
import { MenuEnum, MarkerWay, HotFunTypeEnum } from '@/modules/pano/enum/panoramaEnum';

interface PanoramaObject {
  panoramaData: {};
  copiedData: {};
  menuType: MenuEnum.GLOBAL_SETTING;
  currMarker: {};
  viewerPosition: {};
  scene: {};
  changeHotMarkerWay: '';
  dragPosition: {
    elementId: null;
    pitch: 0;
    yaw: 0;
  };
  markersPluginObj: null;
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
    changeHotMarkerWay: '',
    dragPosition: {
      elementId: null,
      pitch: 0,
      yaw: 0,
    },
    markersPluginObj: null,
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
      if (!state.scene) {
        return [];
      }
      const markers = state.scene?.markers;
      return markers?.length > 0 ? markers : [];
    },
    /**
     * 获取当前选中场景的热点标记-通过热点功能类型查找
     * @param hotFunType 热点功能类型
     * @returns 热点标记对象
     */
    getMarkersByHotType(state) {
      if (state.menuType === MenuEnum.HOT_SETTING) {
        return state.scene?.markers.filter((item) => item.hotFunType === HotFunTypeEnum.HOTSPOT);
      } else if (state.menuType === MenuEnum.HOT_PASTER_SETTING) {
        return state.scene?.markers.filter((item) => item.hotFunType === HotFunTypeEnum.PASTER);
      } else if (state.menuType === MenuEnum.HOT_RULER_SETTING) {
        return state.scene?.markers.filter((item) => item.hotFunType === HotFunTypeEnum.RULER);
      }
      return [];
    },
    /**
     * 获取当前选中场景的热点标记中的某个热点标记
     * @param elementId 元素id
     * @returns 热点标记对象
     */
    getMarkersByElementId: (state) => (elementId) => {
      return state.scene?.markers.find((item) => item.elementId === elementId);
    },
    /**
     * 通过elementId获取热点标记下标
     * @param elementId 元素id
     * @returns 热点标记下标
     */
    getMarkerIndexByElementId: (state) => (elementId) => {
      const markerIndex = state.scene?.markers.findIndex((item) => {
        return item.elementId == elementId;
      });
      return markerIndex;
    },
    /**
     * 当前场景的下标
     */
    getSceneIndex(state) {
      const sceneIndex = state.panoramaData.vrPanoramaScene.findIndex(
        (item) => item.id == state.scene.id,
      );

      return sceneIndex;
    },
    /**
     * 当前场景所选标记下标-看情况使用
     */
    getMarkerIndex(state) {
      const markerIndex = state.scene?.markers.findIndex((item) => {
        return item.id == state.currMarker.id;
      });
      return markerIndex;
    },
    /**
     * 获取全部场景数据
     */
    getAllScene(state): Object {
      return state.panoramaData.vrPanoramaScene;
    },
    /**
     * 通过场景ID获取单个场景
     */
    getSceneById: (state) => (sceneId) => {
      const scene = state.panoramaData.vrPanoramaScene.find((item) => item.id === sceneId);
      return scene;
    },
    /**
     * 是否改变了热点标记类型
     */
    getChangeHotMarkerWay(state) {
      return state.changeHotMarkerWay;
    },
    getDragPosition(state) {
      return state.dragPosition;
    },
    getMarkersPluginObj(state) {
      return state.markersPluginObj;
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
     * 当前热点标记方式操作
     */
    setChangeHotMarkerWay(changeHotMarkerWay) {
      this.changeHotMarkerWay = changeHotMarkerWay;
    },
    /**
     * 拖动时坐标
     */
    setDragPosition(position) {
      this.dragPosition = position;
    },
    /**
     * 当前场景热点标记插件对象
     */
    setMarkersPluginObj(mp) {
      this.markersPluginObj = mp;
    },
  },
});

// Need to be used outside the setup
export function usePanoramaStoreWithOut() {
  return panoramaStore(store);
}
