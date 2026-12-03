import postData from '@/shared/lib/website/api/post-data';
import { TFormReviewSchema } from '../../types/form-review.schema';

export default async function addReview(data: TFormReviewSchema) {
  const response = await postData<TFormReviewSchema>('reviews', data);

  return response;
}
