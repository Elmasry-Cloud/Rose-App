import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getProductById } from '@/features/api/get-products/get-products.api';
import ProductDetails from '@/features/product-page/product-details/product-details';
import RelatedProducts, {
  carouselConfig,
} from '@/features/product-page/product-details/related-products';
import CarouselProductSkeleton from '@/shared/components/skeletons/carousel-skeleton';
import HeaderSection from '@/shared/components/header-section';
import ProductReviews from '@/features/product-page/product-reviews/product-reviews';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Params
  const { id } = await params;

  // get Product Detail
  const product = await getProductById(id);

  if (!product) notFound();

  const outOfStock = product.stock === 0;

  return (
    <div className="w-11/12 mx-auto">
      <ProductDetails product={product} outOfStock={outOfStock} />

      <Suspense
        fallback={
          <>
            <HeaderSection
              sectionText="Related Products"
              id="related-products-heading"
              className="items-start"
            />
            <div className="p-2.5 mt-4 mb-12.5">
              <CarouselProductSkeleton count={carouselConfig.itemsPerViewLg} {...carouselConfig} />
            </div>
          </>
        }
      >
        <RelatedProducts product={product} />
      </Suspense>
      <ProductReviews product={product} />
    </div>
  );
}
