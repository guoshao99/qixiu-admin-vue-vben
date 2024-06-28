import { defHttp } from '@/utils/http/axios';
import {
  OssFileCategoryApiResult,
  OssFileCategoryInsertOrUpdateForm,
} from './model/OssFileCategoryModel';

enum Api {
  REST = '/api/v1/oss-file-categorys',
}

/**
 * 文件分类-分页列表
 */
export const listOssFileCategoryApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<OssFileCategoryApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 文件分类-详情
 */
export const retrieveOssFileCategoryApi = (id: string) => {
  return defHttp.get<OssFileCategoryApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 文件分类-新增
 */
export const insertOssFileCategoryApi = (insertForm: OssFileCategoryInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 文件分类-编辑
 */
export const updateOssFileCategoryApi = (
  id: string,
  updateForm: OssFileCategoryInsertOrUpdateForm,
) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 文件分类-删除
 */
export const deleteOssFileCategoryApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * 文件分类-所有分类
 */
export const listAllOssFileCategoryApi = (type: string) => {
  type = type || '';
  return defHttp.get<OssFileCategoryApiResult>({
    url: Api.REST + `/all?type=${type}`,
  });
};

/**
 * 文件分类-新增无权限
 */
export const insertCategoryOssFileCategoryApi = (insertForm: OssFileCategoryInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST + `/insertCategory`,
    params: insertForm,
  });
};
