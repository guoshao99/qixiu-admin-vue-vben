import { defHttp } from '@/utils/http/axios';
import { VrCategoryApiResult, VrCategoryInsertOrUpdateForm } from './model/VrCategoryModel';

enum Api {
  REST = '/api/v1/vr-categorys',
}

/**
 * vr分类-分页列表
 */
export const listVrCategoryApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<VrCategoryApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * vr分类-详情
 */
export const retrieveVrCategoryApi = (id: string) => {
  return defHttp.get<VrCategoryApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * vr分类-新增
 */
export const insertVrCategoryApi = (insertForm: VrCategoryInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * vr分类-编辑
 */
export const updateVrCategoryApi = (id: string, updateForm: VrCategoryInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * vr分类-删除
 */
export const deleteVrCategoryApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * vr分类-所有分类数据
 */
export const retrieveVrCategoryAllApi = () => {
  return defHttp.get<VrCategoryApiResult>({
    url: `${Api.REST}/all`,
  });
};
