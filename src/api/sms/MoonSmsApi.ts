import { defHttp } from '@/utils/http/axios';
import { MoonSmsParams } from './model/MoonSms';

enum Api {
  REST = '/api/v1/sms/sendSms',
}

/**
 * 发送验证码
 */
export const sendSmsApi = (moonSmsParams: MoonSmsParams) => {
  return defHttp.get<void>(
    {
      url: `${Api.REST}/${moonSmsParams.verificationEnums}/${moonSmsParams.phone}`,
    },
    {
      isTransformResponse: false,
    },
  );
};
