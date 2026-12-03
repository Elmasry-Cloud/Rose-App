import HeaderSection from '@/shared/components/header-section';
import CarouselProductSkeleton from '@/shared/components/skeletons/carousel-skeleton';
import { carouselConfig } from '@/features/products-page/product-page/product-details/related-products';

export default function RelatedProductsSkeleton() {
  return (
    <>
      <HeaderSection
        sectionText="Related Products"
        id="related-products-heading"
        className="items-start"
      />
      <div className="p-2.5 mt-4 mb-25">
        <CarouselProductSkeleton count={carouselConfig.itemsPerViewLg} {...carouselConfig} />
      </div>
    </>
  );
}
