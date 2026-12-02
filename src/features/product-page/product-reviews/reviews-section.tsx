import ReviewsList from './reviews-list';
import ReviewForm from './review-form';
import { Product } from '@/shared/lib/types/get-api-response';

export default async function ReviewsSection({ product }: { product: Product }) {
  return (
    <section className="border-y border-ds-border-muted py-4">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">
        {/* Reviews List */}
        <div className="relative flex-1 max-lg:h-120">
          <ReviewsList product={product} />
        </div>

        {/* Vertical Line */}
        <div className="h-px w-full bg-ds-border-muted lg:h-auto lg:w-px" />

        {/* Review Form */}
        <ReviewForm productId={product.id} />
      </div>
    </section>
  );
}
