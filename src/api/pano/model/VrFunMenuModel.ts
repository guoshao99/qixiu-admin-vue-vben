/**
 * @model 全景功能菜单
 */

/*
 ---- REQUEST ----
 */

/**
 * 全景功能菜单-新增/编辑请求体
 */
export interface VrFunMenuInsertOrUpdateForm {
  /**
   * 菜单名称
   */
  menuName: string;

  /**
   * 菜单图片
   */
  menuImg: string;

  /**
   * 菜单图片
   */
  menuImgAlt: string;

  /**
   * 排序
   */
  menuSort: string;

  /**
   * 提示文字
   */
  prompt: string;

  /**
   * 菜单类型
   */
  menuType: string;
}

/*
 ---- RESPONSE ----
 */

/**
 * 全景功能菜单-通用响应体
 */
export type VrFunMenuApiResult = VrFunMenuInsertOrUpdateForm & {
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
