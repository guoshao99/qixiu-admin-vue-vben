import { defineStore } from 'pinia';
import { store } from '@/store';
import { MenuEnum } from '@/enums/panoramaMenuEnum';

interface PanoramaObject {
  panoramaData: {};
  copiedData: {};
  menuType: MenuEnum.GLOBAL_SETTING;
  currMarker: {};
  viewerPosition: {};
}

export const panoramaStore = defineStore({
  id: 'app-panorama',
  state: (): PanoramaObject => ({
    panoramaData: {},
    copiedData: {},
    menuType: MenuEnum.GLOBAL_SETTING,
    currMarker: {},
    viewerPosition: {},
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
      this.currMarker = marker;
    },
    /**
     * @param position 坐标
     */
    setViewerPosition(position) {
      this.viewerPosition = position;
    },
  },
});

// Need to be used outside the setup
export function usePanoramaStoreWithOut() {
  return panoramaStore(store);
}
