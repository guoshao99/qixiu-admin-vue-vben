/**
 * @model 电子画册
 */

/*
 ---- REQUEST ----
 */

/**
 * 电子画册-新增/编辑请求体
 */
export interface ElectronicAlbumInsertOrUpdateForm {
  /**
   * 书架ID
   */
  bookshelfId: string;

  /**
   * 标题
   */
  title: string;

  /**
   * 显示标题
   */
  showTitle: string;

  /**
   * 预览效果
   */
  viewEffect: string;

  /**
   * 封面图
   */
  coverImage: string;

  /**
   * 背景图
   */
  bgImage: string;

  /**
   * 背景颜色
   */
  bgColor: string;

  /**
   * 作者昵称
   */
  author: string;

  /**
   * 作者头像
   */
  avatar: string;

  /**
   * 访问量
   */
  pageView: string;

  /**
   * 显示访问量
   */
  showPageView: string;

  /**
   * 点赞数量
   */
  likeCount: string;

  /**
   * 显示点赞量
   */
  showLike: string;

  /**
   * 显示背景音乐
   */
  showMusic: string;

  /**
   * 背景音乐
   */
  bgMusic: string;

  /**
   * 音乐自动播放
   */
  musicAutoplay: string;

  /**
   * 循环播放
   */
  loopPlay: string;

  /**
   * 画册描述
   */
  albumDesc: string;

  /**
   * 分享描述
   */
  shareDesc: string;

  /**
   * 制作方式
   */
  makeMondth: string;

}

/*
 ---- RESPONSE ----
 */

/**
 * 电子画册-通用响应体
 */
export type ElectronicAlbumApiResult = ElectronicAlbumInsertOrUpdateForm & {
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
