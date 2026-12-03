import { getTranslations } from 'next-intl/server';
import { Product } from '@/shared/lib/types/get-api-response';
import HeaderSection from '@/shared/components/header-section';
import StarRating from './star-rating';
import ReviewsSection from './reviews-section';

export default async function ProductReviews({ product }: { product: Product }) {
  // Translations
  const t = await getTranslations('product-detail');

  const rating = product?.rating ?? 0;
  const ratingsCount = product?.ratings ?? 0;
  const ratingsLabel =
    ratingsCount > 0 ? t('ratingsCount', { count: ratingsCount }) : `(${t('no-ratings')})`;

  return (
    <div className="pt-2.5 my-12.5 flex flex-col gap-4">
      {/* Section Title */}
      <HeaderSection sectionText={t('reviews')} id="reviews-heading" className="items-start" />

      {/* General Rating */}
      <div className="general-rating flex flex-col gap-1">
        <h3 className="font-semibold text-xl text-ds-text-plain">{t('general-rating')}</h3>

        <p className="font-bold text-2xl text-ds-text-plain">
          {rating.toFixed(1)}{' '}
          <span className="font-medium text-sm text-ds-text-soft">{ratingsLabel}</span>
        </p>

        <StarRating value={Math.round(rating)} />
      </div>

      {/* Reviews */}
      <ReviewsSection product={product} />
    </div>
  );
}
