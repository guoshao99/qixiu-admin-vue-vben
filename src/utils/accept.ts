export const ACCEPT_CONFIG = {
  image: ['.png', '.jpg', '.jpeg', '.gif', '.bmp'],
  video: ['.mp4', '.rmvb', '.mkv', '.wmv', '.flv'],
  document: [
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
    '.ppt',
    '.pptx',
    '.pdf',
    '.txt',
    '.tif',
    '.tiff',
    '.rar',
    '.zip',
  ],
  fileClassifiedMap: {
    default: {
      text: '默认大小',
      size: 5,
      byteSize: 5 * 1024 * 1024,
    },
    panorama: {
      text: '全景图',
      size: 100,
      byteSize: 100 * 1024 * 1024,
    },
    image: {
      text: '图片',
      size: 2,
      byteSize: 2 * 1024 * 1024,
    },
    audio: {
      text: '音频',
      size: 20,
      byteSize: 20 * 1024 * 1024,
    },
    video: {
      text: '视频',
      size: 60,
      byteSize: 60 * 1024 * 1024,
    },
  },
  getAll() {
    return [...ACCEPT_CONFIG.image, ...this.video, ...this.document];
  },
  //文件类别大小限制
  getFileClassified(classified: string) {
    return (
      ACCEPT_CONFIG.fileClassifiedMap[classified] || ACCEPT_CONFIG.fileClassifiedMap['default']
    );
  },
};
