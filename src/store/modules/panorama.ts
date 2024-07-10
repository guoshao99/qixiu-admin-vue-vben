import { defineStore } from 'pinia';
import { store } from '@/store';
import { MenuEnum } from '@/enums/panoramaMenuEnum';

interface PanoramaObject {
  panoramaData: {};
  menuType: MenuEnum.GLOBAL_SETTING;
}

export const panoramaStore = defineStore({
  id: 'app-panorama',
  state: (): PanoramaObject => ({
    panoramaData: {},
    menuType: MenuEnum.GLOBAL_SETTING,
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
     * 获取当前菜单类型
     * @param type 菜单类型
     */
    getMenuType(state): string {
      return state.menuType;
    },
  },
  actions: {
    /**
     * 把全景数据设置到store
     * @param info  数据
     */
    setPanoramaData(pData: Partial<PanoramaObject>) {
      this.panoramaData = { ...pData };
    },
    /**
     * 设置当前菜单类型
     * @param type 菜单类型
     */
    setMenuType(type) {
      this.menuType = type;
    },
  },
});

// Need to be used outside the setup
export function usePanoramaStoreWithOut() {
  return panoramaStore(store);
}
