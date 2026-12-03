import getApiData from '@/shared/lib/website/api/api-data';
import { GetApiParams, GetDataPayload } from '@/shared/lib/types/params';
import { Occasion2, Product } from '@/shared/lib/types/get-api-response';
import IProductReviews, {
  IMetadata,
} from '@/features/products-page/product-page/product-reviews/types/product-reviews';

export default async function getProducts(params?: Partial<GetApiParams>) {
  const data = await getApiData<GetDataPayload<Product[]>>('products', params);
  return data;
}

export async function getProductById(id: string, params?: Partial<GetApiParams>) {
  const data = await getApiData<{ product: Product }>(`products/${id}`, params);
  return data.product;
}

export async function getProductReviews(id: string, params?: Partial<GetApiParams>) {
  const data = await getApiData<{ data: IProductReviews[]; metadata: IMetadata }>(
    `reviews?productId=${id}`,
    params
  );
  return data;
}

export async function getOccasions(params?: Partial<GetApiParams>) {
  const data = await getApiData<GetDataPayload<Occasion2[]>>('occasions', params);
  return data;
}
