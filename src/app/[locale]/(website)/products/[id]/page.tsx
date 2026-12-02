import { getProductById } from '@/features/api/get-products/get-products.api';
import { notFound } from 'next/navigation';
import ProductDetails from '@/features/product-page/product-details/product-details';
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

      <ProductReviews product={product} />
    </div>
  );
}
