'use server';
import { getApiBaseUrl } from '@/shared/lib/utils/api-url';
import getNextAuthToken from '../../auth/constant/next-auth-token';
import { IApiResponse } from '../../types/api-response';

export default async function postData<T>(endpoint: string, data: T): Promise<T> {
  const jwt = await getNextAuthToken();
  const token = jwt?.token;

  const response = await fetch(`${getApiBaseUrl()}/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const responseData: IApiResponse<T> = await response.json();

  if (!responseData.status || !responseData.payload) {
    throw new Error(responseData.message || `An error occurred while posting ${endpoint}`);
  }

  return responseData.payload;
}
