import { defHttp } from '@/utils/http/axios';
import { VrFunMenuApiResult, VrFunMenuInsertOrUpdateForm } from './model/VrFunMenuModel';

enum Api {
  REST = '/api/v1/vr-fun-menus',
}

/**
 * 全景功能菜单-分页列表
 */
export const listVrFunMenuApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<VrFunMenuApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 全景功能菜单-详情
 */
export const retrieveVrFunMenuApi = (id: string) => {
  return defHttp.get<VrFunMenuApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 全景功能菜单-新增
 */
export const insertVrFunMenuApi = (insertForm: VrFunMenuInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 全景功能菜单-编辑
 */
export const updateVrFunMenuApi = (id: string, updateForm: VrFunMenuInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 全景功能菜单-删除
 */
export const deleteVrFunMenuApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * 全景功能菜单-列表
 */
export const listAllVrFunMenuApi = () => {
  return defHttp.get<VrFunMenuApiResult>({
    url: `${Api.REST}/list`,
  });
};
