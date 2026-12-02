import { getProductReviews } from '@/features/api/get-products/get-products.api';
import ReviewItem from './review-item';
import { Product } from '@/shared/lib/types/get-api-response';

export default async function ReviewsList({ product }: { product: Product }) {
  // Get Reviews Data
  const reviewsData = await getProductReviews(product?.id);

  return (
    <div className="h-full overflow-y-auto pe-4 lg:absolute lg:inset-0">
      {reviewsData?.data?.map((review) => (
        <ReviewItem key={review.id} review={review} />
      ))}
    </div>
  );
}
