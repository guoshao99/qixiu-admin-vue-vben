/**
 * @model 图片模块
 */

/*
 ---- REQUEST ----
 */

/**
 * 图片模块-新增/编辑请求体
 */
export interface ScCarouselImgInsertOrUpdateForm {
  /**
   * 展示模块
   */
  module: string;

  /**
   * 名称
   */
  name: string;

  /**
   * 标题
   */
  title: string;

  /**
   * 封面图
   */
  cover: string;

  /**
   * 轮播图
   */
  pic: string;

  /**
   * 跳转链接
   */
  jumpLink: string;

  /**
   * 跳转类型：站内，站外
   */
  jumpType: string;

}

/*
 ---- RESPONSE ----
 */

/**
 * 图片模块-通用响应体
 */
export type ScCarouselImgApiResult = ScCarouselImgInsertOrUpdateForm & {
  /**
   * 主键ID
   */
  id: string;

  /**
   * 创建时刻
   */
  createdAt: string;

  /**
   * 更新时刻
   */
  updatedAt: string;
};
