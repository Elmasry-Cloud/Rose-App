import CarouselProduct from '@/shared/components/carousel-product';
import getProducts from '@/features/api/get-products/get-products.api';
import { Product } from '@/shared/lib/types/get-api-response';
import HeaderSection from '@/shared/components/header-section';
import { getTranslations } from 'next-intl/server';

export const carouselConfig = {
  itemsPerView: 1,
  itemsPerViewSm: 2,
  itemsPerViewLg: 5,
};

export default async function RelatedProducts({ product }: { product: Product }) {
  // Translations
  const t = await getTranslations('product-detail');

  // Get Related Products by Filter
  const relatedProducts = await getProducts({
    categoryId: product?.categoryId,
    limit: 20,
  }).then((products) => ({ data: products.data.filter((p) => p.id !== product?.id) }));

  return (
    <>
      {/* Header Section */}
      <HeaderSection
        sectionText={t('relatedProducts')}
        id="related-products-heading"
        className="items-start"
      />

      {/* Products Carousel */}
      <div className="p-2.5 mt-4 mb-25">
        {relatedProducts.data.length > 0 ? (
          <CarouselProduct
            products={relatedProducts.data}
            label="Related Products"
            {...carouselConfig}
          />
        ) : (
          <p className="text-center text-ds-text-secondary">No related products found</p>
        )}
      </div>
    </>
  );
}
