import { defHttp } from '@/utils/http/axios';
import { RegisterTenantParams } from './model/RegisterTenantsModel';

enum Api {
  REST = '/api/v1/register/account',
}

/**
 * 账号注册
 */
export const registerApi = (params: RegisterTenantParams) => {
  return defHttp.post<void>(
    {
      url: Api.REST,
      params: params,
    },
    {
      isTransformResponse: false,
    },
  );
};
