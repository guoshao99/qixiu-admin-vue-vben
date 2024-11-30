import { defHttp } from '@/utils/http/axios';
import { UploadFileParams } from '#/axios';
import { ContentTypeEnum } from '@/enums/httpEnum';

enum Api {
  REST = '/api/v1/oss/files',
}

/**
 * 合并 分片文件
 */
export const ossPartMergeChunkApi = (fileInfo) => {
  return defHttp.post<void>(
    {
      url: `${Api.REST}/partUpload/uploader/merge`,
      data: fileInfo,
    },
    {
      isTransformResponse: false,
    },
  );
};

/**
 * @description: 文件切片
 */
export function imageCutApi(params: UploadFileParams, fileId: string | number) {
  // 创建FormData对象并附加文件
  const formData = new FormData();
  formData.append('file', params.file);
  formData.append('fileId', fileId);

  return defHttp.post<void>(
    {
      url: `${Api.REST}/imageCut/${fileId}`,
      data: formData,
      headers: {
        'Content-type': ContentTypeEnum.FORM_DATA,
      },
    },
    {
      isTransformResponse: false,
    },
  );
}
