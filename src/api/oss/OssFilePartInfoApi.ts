import { defHttp } from '@/utils/http/axios';

enum Api {
  REST = '/api/v1/oss/file/partInfo',
}

/**
 * 上传文件信息-删除
 */
export const deleteOssFilePartInfoApi = (uploadId: string) => {
  return defHttp.delete<void>({
    url: `${Api.REST}/${uploadId}` ,
  });
};
