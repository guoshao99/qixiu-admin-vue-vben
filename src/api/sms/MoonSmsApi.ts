import { defHttp } from '@/utils/http/axios';
import { MoonSmsParams } from './model/MoonSms';

enum Api {
  REST = '/api/v1/sms/sendSms',
}

/**
 * 发送验证码
 */
export const sendSmsApi = (moonSmsParams: MoonSmsParams) => {
  return defHttp.post<void>(
    {
      url: Api.REST,
      params: moonSmsParams,
    },
    {
      isTransformResponse: false,
    },
  );
};
