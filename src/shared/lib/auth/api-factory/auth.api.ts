import { IApiResponse } from '@/shared/lib/types/api-response';
import { getApiBaseUrl } from '../../utils/api-url';

export interface AuthApiRequestParams<TFields> {
  endpoint: string;
  fields: TFields;
}

export default async function authApiRequest<TFields, TData>({
  endpoint,
  fields,
}: AuthApiRequestParams<TFields>): Promise<IApiResponse<TData>> {
  const response = await fetch(`${getApiBaseUrl()}/auth/${endpoint}`, {
    method: 'POST',
    body: JSON.stringify(fields),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data: IApiResponse<TData> = await response.json();

  if (!data.status || !response.ok) throw new Error(data.message);

  return data;
}
