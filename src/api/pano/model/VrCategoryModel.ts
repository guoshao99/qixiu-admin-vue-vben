/**
 * @model vr分类
 */

/*
 ---- REQUEST ----
 */

/**
 * vr分类-新增/编辑请求体
 */
export interface VrCategoryInsertOrUpdateForm {
  /**
   * 分类名称
   */
  categoryName: string;

}

/*
 ---- RESPONSE ----
 */

/**
 * vr分类-通用响应体
 */
export type VrCategoryApiResult = VrCategoryInsertOrUpdateForm & {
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
