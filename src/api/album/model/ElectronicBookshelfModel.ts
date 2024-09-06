/**
 * @model 电子书架
 */

/*
 ---- REQUEST ----
 */

/**
 * 电子书架-新增/编辑请求体
 */
export interface ElectronicBookshelfInsertOrUpdateForm {
  /**
   * 书架名称
   */
  name: string;

  /**
   * 封面图
   */
  coverImage: string;

  /**
   * 书架描述
   */
  describe: string;

}

/*
 ---- RESPONSE ----
 */

/**
 * 电子书架-通用响应体
 */
export type ElectronicBookshelfApiResult = ElectronicBookshelfInsertOrUpdateForm & {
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
