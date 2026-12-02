import { cn } from '@/shared/lib/utils';
import { Star } from 'lucide-react';

type StarRatingProps = {
  value: number;
  size?: number;
  className?: string;
  onChange?: (value: number) => void;
};

export default function StarRating({ value, size = 20, className, onChange }: StarRatingProps) {
  return (
    <div className={cn('flex items-center', className)} role="group">
      {Array.from({ length: 5 }, (_, i) => {
        const star = (
          <Star
            aria-hidden="true"
            size={size}
            className={cn(
              'text-orange-500',
              i < value && 'fill-orange-500',
              onChange && 'cursor-pointer'
            )}
          />
        );

        return onChange ? (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i + 1)}
            aria-label={`${i + 1} stars`}
            aria-pressed={value === i + 1}
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ds-bg-primary focus-visible:ring-offset-2"
          >
            {star}
          </button>
        ) : (
          <span key={i}>{star}</span>
        );
      })}
    </div>
  );
}
