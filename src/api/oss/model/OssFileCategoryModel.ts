/**
 * @model 文件分类
 */

/*
 ---- REQUEST ----
 */

/**
 * 文件分类-新增/编辑请求体
 */
export interface OssFileCategoryInsertOrUpdateForm {
  /**
   * 分类类型
   */
  categoryType: string;

  /**
   * 分类名称
   */
  categoryName: string;
}

/*
 ---- RESPONSE ----
 */

/**
 * 文件分类-通用响应体
 */
export type OssFileCategoryApiResult = OssFileCategoryInsertOrUpdateForm & {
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
