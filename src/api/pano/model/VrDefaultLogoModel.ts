/**
 * @model 默认logo
 */

/*
 ---- REQUEST ----
 */

/**
 * 默认logo-新增/编辑请求体
 */
export interface VrDefaultLogoInsertOrUpdateForm {
  /**
   * 文件ID
   */
  fileId: string;

  /**
   * 类型
   */
  logoType: string;

  /**
   * 地址
   */
  logoUrl: string;
}

/*
 ---- RESPONSE ----
 */

/**
 * 默认logo-通用响应体
 */
export type VrDefaultLogoApiResult = VrDefaultLogoInsertOrUpdateForm & {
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
