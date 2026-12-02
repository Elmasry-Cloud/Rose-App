import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Package, Star } from 'lucide-react';
import AddToWishlist from '@/shared/components/cart/add-to-wishlist';
import AddToCart from '@/shared/components/cart/add-cart';
import { Product } from '@/shared/lib/types/get-api-response';

export default async function ProductDetails({
  product,
  outOfStock,
}: {
  product: Product;
  outOfStock: boolean;
}) {
  // Translations
  const t = await getTranslations('product-detail');
  return (
    <div className="py-8 flex flex-col md:flex-row gap-12">
      {/* Image */}
      <div className="relative aspect-3/2 w-full md:flex-1 rounded-2xl overflow-hidden">
        <Image
          src={product.cover}
          alt={product.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      {/* Info */}
      <div className="info w-full md:flex-1 flex flex-col">
        <h1 className="text-3xl font-bold text-ds-text-plain">{product.title}</h1>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-3 pb-4 mt-1">
          {product.discountValue && (
            <span className="text-3xl font-bold text-ds-text-subtle line-through">
              {parseInt(product.price) + parseInt(product.discountValue)}
            </span>
          )}
          <span className="text-3xl font-bold text-ds-text-plain">
            {product.price} <span className="text-lg">{t('currency')}</span>
          </span>

          {outOfStock && (
            <span className="inline-flex items-center gap-2 rounded-full bg-ds-bg-danger-fade px-3 py-1.5 text-sm text-ds-text-danger">
              <Package className="size-4" />
              {t('outOfStock')}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 py-4 border-y border-ds-border-muted text-sm text-ds-text-plain">
          <Star className="size-5 fill-amber-400 text-amber-400" />
          <span>
            {t('rating')}: {product.rating.toFixed(1)}/5
          </span>
          <span className="text-ds-text-info">{t('ratingsCount', { count: product.ratings })}</span>
        </div>

        {/* Description */}
        <p className="py-4 text-ds-text-muted leading-relaxed">{product.description}</p>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          {/* Add to Wishlist Button */}
          <AddToWishlist
            product={product}
            className="size-14 rounded-xl border border-ds-border-muted bg-ds-bg-muted text-ds-text-plain hover:bg-ds-bg-soft hover:text-ds-text-plain"
            activeClassName="bg-ds-bg-primary text-ds-text-inverse hover:bg-ds-bg-primary-fade hover:text-ds-text-plain"
          />

          {/* Add to Cart Button */}
          <AddToCart
            product={product}
            outOfStock={outOfStock}
            className="h-14 flex-1 w-auto rounded-xl"
            iconClassName="size-5"
            label={t('addToCart')}
            activeLabel={t('removeFromCart')}
          />
        </div>
      </div>
    </div>
  );
}
