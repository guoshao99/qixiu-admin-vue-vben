import { defHttp } from '@/utils/http/axios';
import {
  ElectronicBookshelfApiResult,
  ElectronicBookshelfInsertOrUpdateForm,
} from './model/ElectronicBookshelfModel';

enum Api {
  REST = '/api/v1/electronic-bookshelfs',
}

/**
 * 电子书架-分页列表
 */
export const listElectronicBookshelfApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<ElectronicBookshelfApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 电子书架-详情
 */
export const retrieveElectronicBookshelfApi = (id: string) => {
  return defHttp.get<ElectronicBookshelfApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 电子书架-新增
 */
export const insertElectronicBookshelfApi = (insertForm: ElectronicBookshelfInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 电子书架-编辑
 */
export const updateElectronicBookshelfApi = (
  id: string,
  updateForm: ElectronicBookshelfInsertOrUpdateForm,
) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 电子书架-删除
 */
export const deleteElectronicBookshelfApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * 电子书架-列表
 */
export const queryListApi = () => {
  return defHttp.get<ElectronicBookshelfApiResult>({
    url: `${Api.REST}/queryList`,
  });
};
