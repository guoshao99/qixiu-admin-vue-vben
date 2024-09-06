import { defHttp } from '@/utils/http/axios';
import { ElectronicAlbumApiResult, ElectronicAlbumInsertOrUpdateForm } from './model/ElectronicAlbumModel';

enum Api {
  REST = '/api/v1/electronic-albums',
}

/**
 * 电子画册-分页列表
 */
export const listElectronicAlbumApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<ElectronicAlbumApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 电子画册-详情
 */
export const retrieveElectronicAlbumApi = (id: string) => {
  return defHttp.get<ElectronicAlbumApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 电子画册-新增
 */
export const insertElectronicAlbumApi = (insertForm: ElectronicAlbumInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 电子画册-编辑
 */
export const updateElectronicAlbumApi = (id: string, updateForm: ElectronicAlbumInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 电子画册-删除
 */
export const deleteElectronicAlbumApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};
