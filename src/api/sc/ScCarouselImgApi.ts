import { defHttp } from '@/utils/http/axios';
import { ScCarouselImgApiResult, ScCarouselImgInsertOrUpdateForm } from './model/ScCarouselImgModel';

enum Api {
  REST = '/api/v1/sc-carousel-imgs',
}

/**
 * 图片模块-分页列表
 */
export const listScCarouselImgApi = (queryForm: any) => {
  // 选择的是日期，补全时分秒部分
  if (queryForm.beginAt) {
    queryForm.beginAt += ' 00:00:00';
  }

  if (queryForm.endAt) {
    queryForm.endAt += ' 23:59:59';
  }

  return defHttp.get<ScCarouselImgApiResult[]>({
    url: Api.REST,
    params: queryForm,
  });
};

/**
 * 图片模块-详情
 */
export const retrieveScCarouselImgApi = (id: string) => {
  return defHttp.get<ScCarouselImgApiResult>({
    url: `${Api.REST}/${id}`,
  });
};

/**
 * 图片模块-新增
 */
export const insertScCarouselImgApi = (insertForm: ScCarouselImgInsertOrUpdateForm) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: insertForm,
  });
};

/**
 * 图片模块-编辑
 */
export const updateScCarouselImgApi = (id: string, updateForm: ScCarouselImgInsertOrUpdateForm) => {
  return defHttp.put<void>({
    url: `${Api.REST}/${id}`,
    params: updateForm,
  });
};

/**
 * 图片模块-删除
 */
export const deleteScCarouselImgApi = (ids: string[]) => {
  return defHttp.delete<void>({
    url: Api.REST,
    params: {
      ids: ids,
    },
  });
};
