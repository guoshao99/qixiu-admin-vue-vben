import { defHttp } from '@/utils/http/axios';
import { VrPanoramaApiResult, VrPanoramaInsertOrUpdateForm } from './model/VrPanoramaModel';

enum Api {
  REST = '/api/v1/vr-panoramas',
}

/**
 * vr全景-分页列表
 */
export const listVrPanoramaApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<VrPanoramaApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * vr全景-详情
 */
export const retrieveVrPanoramaApi = (id: string) => {
  return defHttp.get<VrPanoramaApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * vr全景-新增
 */
export const insertVrPanoramaApi = (insertForm: VrPanoramaInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * vr全景-编辑
 */
export const updateVrPanoramaApi = (id: string, updateForm: VrPanoramaInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * vr全景-删除
 */
export const deleteVrPanoramaApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};

/**
 * vr全景-全景详情
 */
export const retrieveVrPanoramaInfoApi = (id: string) => {
  return defHttp.get<VrPanoramaApiResult>({
    url: `${Api.REST}/getPanoramaInfo/${id}`,
  });
};

/**
 * vr全景-保存编辑 isTransformResponse = false 不进行任何处理，直接返回原始数据
 */
export const savePanoramaInfoApi = (updateForm: Object) => {
  return defHttp.put<void>(
    {
      url: `${Api.REST}/savePanoramaInfo`,
      params: updateForm,
    },
    {
      isTransformResponse: false,
    },
  );
};

/**
 * vr id生成列表，每次生成30
 */
export const idListApi = () => {
  return defHttp.get<Object>({
    url: `${Api.REST}/idList`,
  });
};

/**
 * vr全景-设置精选
 */
export const updateSiftWorkApi = (id: string, updateForm: VrPanoramaInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/siftWork/${id}`,
    params: updateForm,
  });
};
