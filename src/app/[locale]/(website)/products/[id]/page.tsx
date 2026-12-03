import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getProductById } from '@/features/api/get-products/get-products.api';
import ProductDetails from '@/features/products-page/product-page/product-details/product-details';
import RelatedProducts from '@/features/products-page/product-page/product-details/related-products';
import RelatedProductsSkeleton from '@/shared/components/skeletons/related-products-skeleton';
import ProductReviews from '@/features/products-page/product-page/product-reviews/product-reviews';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Params
  const { id } = await params;

  // get Product Detail
  const product = await getProductById(id);

  if (!product) notFound();

  const outOfStock = product.stock === 0;

  return (
    <div className="w-11/12 mx-auto">
      {/* Product Details */}
      <ProductDetails product={product} outOfStock={outOfStock} />

      {/* Product Reviews */}
      <ProductReviews product={product} />

      {/* Related Products */}
      <Suspense fallback={<RelatedProductsSkeleton />}>
        <RelatedProducts product={product} />
      </Suspense>
    </div>
  );
}
