/**
 * 菜单枚举
 */
export enum MenuEnum {
  GLOBAL_SETTING = 'GLOBAL_SETTING',
  VISUAL_SETTING = 'VISUAL_SETTING',
  HOT_SETTING = 'HOT_SETTING',
  LAYER_SETTING = 'LAYER_SETTING',
  MUSIC_SETTING = 'MUSIC_SETTING',
  GUIDE_SETTING = 'GUIDE_SETTING',
  SPECIAL_SETTING = 'SPECIAL_SETTING',
  MASK_SETTING = 'MASK_SETTING',
  SEND_DISK_SETTING = 'SEND_DISK_SETTING',
  NOTICE_SETTING = 'NOTICE_SETTING',
  RULER_SETTING = 'RULER_SETTING',
  CONTRAST_SETTING = 'CONTRAST_SETTING',
  COMPASS_SETTING = 'COMPASS_SETTING',
}

/**
 * 热点标记操作枚举
 */
export enum MarkerAction {
  DELETE = 'DELETE',
  ADD = 'ADD',
  UPDATE = 'UPDATE',
  SELECT = 'SELECT',
  CANCEL = 'CANCEL',
  VISIBLE = 'VISIBLE',
  COPY = 'COPY',
}

/**
 * 标记方式
 */
export enum MarkerWay {
  SYSTEM_ICON = 'SYSTEM_ICON',
  IMAGE = 'IMAGE',
  TEXT = 'TEXT',
  VIDEO = 'VIDEO',
}

/**
 * 链接打开方式
 */
export enum LinkOpenType {
  NEW_WINDOW = 'NEW_WINDOW',
  THIS_WINDOW = 'THIS_WINDOW',
  POPUP_WINDOW = 'POPUP_WINDOW',
}

/**
 * 热点类型
 * 同minix/common.ts 文件中数组一致
 */
export enum MarkerType {
  SCENE_CHANGE = 'SCENE_CHANGE',
  PRE_SCENE = 'PRE_SCENE',
  NEXT_SCENE = 'NEXT_SCENE',
  LINK = 'LINK',
  PHONE = 'PHONE',
  TEXT = 'TEXT',
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  NO_OPERATE = 'NO_OPERATE',
}

/**
 * 全景字段枚举 下划线式键名
 */
export enum DictUnderline {
  pano_link = 'pano_link',
  site_domain = 'site_domain',
}
