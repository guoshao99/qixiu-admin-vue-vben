import { defHttp } from '@/utils/http/axios';
import { VrPanoMessageApiResult, VrPanoMessageInsertOrUpdateForm } from './model/VrPanoMessageModel';

enum Api {
  REST = '/api/v1/vr-pano-messages',
}

/**
 * vr全景留言消息-分页列表
 */
export const listVrPanoMessageApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<VrPanoMessageApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * vr全景留言消息-详情
 */
export const retrieveVrPanoMessageApi = (id: string) => {
  return defHttp.get<VrPanoMessageApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * vr全景留言消息-新增
 */
export const insertVrPanoMessageApi = (insertForm: VrPanoMessageInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * vr全景留言消息-编辑
 */
export const updateVrPanoMessageApi = (id: string, updateForm: VrPanoMessageInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * vr全景留言消息-删除
 */
export const deleteVrPanoMessageApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};
