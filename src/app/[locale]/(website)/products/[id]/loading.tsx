import ProductDetailsSkeleton from '@/shared/components/skeletons/product-details-skeleton';

export default function Loading() {
  return (
    <div className="w-11/12 mx-auto">
      <ProductDetailsSkeleton />
    </div>
  );
}
