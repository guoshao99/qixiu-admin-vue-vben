import { defineStore } from 'pinia';
import { store } from '@/store';

interface PanoramaObject {
  panoramaData: {};
}

export const panoramaStore = defineStore({
  id: 'app-panorama',
  state: (): PanoramaObject => ({
    panoramaData: {},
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
  },
  actions: {
    /**
     * 把全景数据设置到store
     * @param info  数据
     */
    setPanoramaData(pData: Partial<PanoramaObject>) {
      this.panoramaData = { ...pData };
    },
  },
});

// Need to be used outside the setup
export function usePanoramaStoreStoreWithOut() {
  return panoramaStore(store);
}
