import ProductDetailsSkeleton from '@/shared/components/skeletons/product-details-skeleton';
import ProductReviewsSkeleton from '@/shared/components/skeletons/product-reviews-skeleton';
import RelatedProductsSkeleton from '@/shared/components/skeletons/related-products-skeleton';

export default function Loading() {
  return (
    <div className="w-11/12 mx-auto">
      <ProductDetailsSkeleton />
      <ProductReviewsSkeleton />
      <RelatedProductsSkeleton />
    </div>
  );
}
