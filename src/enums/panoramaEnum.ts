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
  PASSWORD_SETTING = 'PASSWORD_SETTING',
  HOT_PASTER_SETTING = 'HOT_PASTER_SETTING',
  HOT_RULER_SETTING = 'HOT_RULER_SETTING',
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
  IMAGE_LAYER = 'IMAGE_LAYER',
  VIDEO_LAYER = 'VIDEO_LAYER',
  ELEMENT_LAYER = 'ELEMENT_LAYER',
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
  MESSAGE_INQUIRY = 'MESSAGE_INQUIRY',
  NO_OPERATE = 'NO_OPERATE',
}

/**
 * 全景字段枚举 下划线式键名
 */
export enum DictUnderline {
  pano_link = 'pano_link',
  electron_album = 'electron_album',
  site_domain = 'site_domain',
}

/**
 * 文件媒体类型
 */
export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
}

/**
 * 文件类别
 */
export enum FileClassified {
  PANORAMA = 'panorama',
  IMAGE = 'image',
  AUDIO = 'audio',
  VIDEO = 'video',
}

/**
 * 视频来源
 */
export enum VideoSource {
  LOCAL = 'LOCAL',
  LINK = 'LINK',
}

/**
 * 单选多选
 */
export enum RowSelectType {
  RADIO = 'radio',
  CHECKBOX = 'checkbox',
}

/**
 * 素材业务类型
 */
export enum MateriaBusType {
  //图片
  HOT_MARKER_ICON = 'HOT_MARKER_ICON',
  //视频
  HOT_MARKER_VIDEO = 'HOT_MARKER_VIDEO',
  //贴片视频
  HOT_VIDEO_PASTER = 'HOT_VIDEO_PASTER',
  //视频贴片封面
  VIDEO_PASTER_COVER = 'VIDEO_PASTER_COVER',
}

/**
 * 素材用户类型
 */
export enum MateriaUserType {
  SYSTEM = 'SYSTEM',
  USER = 'USER',
}

/**
 * 热点功能类型
 */
export enum HotFunTypeEnum {
  HOTSPOT = 'HOTSPOT',
  PASTER = 'PASTER',
  RULER = 'RULER',
}

/**
 * 默认图片枚举
 */
export enum DefaultImageEnum {
  SCENE_CHANGE = 'SCENE_CHANGE',
  PRE_SCENE = 'PRE_SCENE',
  NEXT_SCENE = 'NEXT_SCENE',
  LINK = 'LINK',
  PHONE = 'PHONE',
  TEXT = 'TEXT',
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  MESSAGE_INQUIRY = 'MESSAGE_INQUIRY',
  NO_OPERATE = 'NO_OPERATE',
  INTRODUCE = 'INTRODUCE',
  SHARE = 'SHARE',
  MESSAGE = 'MESSAGE',
  SCENE = 'SCENE',

  NO_COVER_IMAGE = 'NO_COVER_IMAGE',
  SYSTEM_ICON = 'SYSTEM_ICON',
  IMAGE_LAYER = 'IMAGE_LAYER',
  VIDEO_LAYER = 'VIDEO_LAYER',
}
