import IProductReviews from './types/product-reviews';
import StarRating from './star-rating';

export default function ReviewItem({ review }: { review: IProductReviews }) {
  return (
    <div className="border-b border-ds-border-muted py-4 first:pt-0">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-full bg-ds-bg-primary text-xl font-medium text-ds-text-inverse">
          {review.user.firstName.charAt(0).toLowerCase()}
        </div>
        <div>
          <p className="font-semibold text-ds-text-plain">{review.user.firstName}</p>
          <p className="font-medium text-sm text-ds-text-muted">
            {new Date(review.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <StarRating value={review.rating} />
        <span className="font-medium text-ds-text-primary">({review.rating.toFixed(1)})</span>
      </div>

      <p className="mt-3 font-semibold text-ds-text-plain">{review.headline}</p>
      <p className="mt-1 text-base font-normal text-ds-text-muted">{review.content}</p>
    </div>
  );
}
