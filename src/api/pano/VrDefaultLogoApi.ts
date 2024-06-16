import { defHttp } from '@/utils/http/axios';
import {
  VrDefaultLogoApiResult,
  VrDefaultLogoInsertOrUpdateForm,
} from './model/VrDefaultLogoModel';

enum Api {
  REST = '/api/v1/vr-default-logos',
}

/**
 * 默认logo-分页列表
 */
export const listVrDefaultLogoApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<VrDefaultLogoApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 默认logo-详情
 */
export const retrieveVrDefaultLogoApi = (id: string) => {
  return defHttp.get<VrDefaultLogoApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 默认logo-新增
 */
export const insertVrDefaultLogoApi = (insertForm: VrDefaultLogoInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 默认logo-编辑
 */
export const updateVrDefaultLogoApi = (id: string, updateForm: VrDefaultLogoInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 默认logo-删除
 */
export const deleteVrDefaultLogoApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * 默认logo-全部数据
 */
export const listAllVrDefaultLogoApi = () => {
  return defHttp.get<VrDefaultLogoApiResult>({
    url: `${Api.REST}/listAll`,
  });
};

/**
 * 默认logo-获取单个
 */
export const getOneByTypeVrDefaultLogoApi = (type: string) => {
  return defHttp.get<VrDefaultLogoApiResult>({
    url: `${Api.REST}/getOneByType/${type}`,
  });
};
