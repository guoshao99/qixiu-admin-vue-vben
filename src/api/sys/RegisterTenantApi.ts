import { defHttp } from '@/utils/http/axios';
import { RegisterTenantParams } from './model/RegisterTenantsModel';

enum Api {
  REST = '/api/v1/register/tenants',
}

/**
 * 租户注册
 */
export const registerApi = (params: RegisterTenantParams) => {
  return defHttp.post<void>({
    url: Api.REST,
    params: params,
  });
};
