'use client';

import { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/components/ui/field';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';
import { Link, useRouter } from '@/i18n/navigation';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import StarRating from './star-rating';
import { useAddReview } from '@/features/products-page/product-page/product-reviews/hooks/use-add-review';
import { formReviewSchema, TFormReviewSchema } from './types/form-review.schema';
import ErrorMessage from '@/shared/components/error-message';
import { toast } from 'sonner';

// Must match the backend message exactly
const ALREADY_REVIEWED_MESSAGE = 'You have already reviewed this product.';

export default function ReviewForm({ productId }: { productId: string }) {
  // Translation
  const t = useTranslations('product-detail');

  // Navigation
  const router = useRouter();

  // Get session
  const { data: session } = useSession();
  const isAuthenticated = !!session;

  // Disable button after "already reviewed" response
  const [isAlreadyReviewed, setIsAlreadyReviewed] = useState(false);

  // Get add review function
  const { addReview, error, isPending } = useAddReview();

  // Form
  const form = useForm<TFormReviewSchema>({
    resolver: zodResolver(formReviewSchema),
    defaultValues: {
      productId,
      headline: '',
      content: '',
      rating: 0,
    },
  });

  // Handle form submission
  function onSubmit(data: TFormReviewSchema) {
    addReview(data, {
      onSuccess: () => {
        toast.success('Review added successfully');
        form.reset();
        router.refresh();
      },
      onError: (err) => {
        if (err.message === ALREADY_REVIEWED_MESSAGE) {
          setIsAlreadyReviewed(true);
        }
      },
    });
  }

  return (
    <div className="relative flex w-full flex-col gap-2.75 overflow-hidden rounded-xl pt-5 lg:w-2/5 lg:p-5 lg:pt-0">
      {/* Overlay */}
      {!isAuthenticated && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/20 backdrop-blur-[2px]">
          <Link
            href="/login"
            className="rounded-lg px-4 py-3.5 text-base font-semibold text-ds-text-plain"
          >
            {t('form-login-link')}
          </Link>
        </div>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} id="review-form">
        <FieldGroup className="gap-2.75">
          {/* Rating */}
          <Controller
            name="rating"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center gap-2.5 text-base font-medium text-ds-text-plain">
                  {t('form-rating')}
                  <StarRating value={field.value} onChange={field.onChange} />
                </div>
                {fieldState.invalid && fieldState.error?.message && (
                  <FieldError errors={[{ message: t(fieldState.error.message as never) }]} />
                )}
              </Field>
            )}
          />

          {/* Title */}
          <Controller
            name="headline"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="headline">{t('form-title')}</FieldLabel>
                <Input
                  {...field}
                  id="headline"
                  aria-invalid={fieldState.invalid}
                  placeholder={t('form-title-placeholder')}
                  autoComplete="off"
                />
                {fieldState.invalid && fieldState.error?.message && (
                  <FieldError errors={[{ message: t(fieldState.error.message as never) }]} />
                )}
              </Field>
            )}
          />

          {/* Review */}
          <Controller
            name="content"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="content">{t('form-review')}</FieldLabel>
                <Textarea
                  {...field}
                  id="content"
                  aria-invalid={fieldState.invalid}
                  placeholder={t('form-review-placeholder')}
                />
                {fieldState.invalid && fieldState.error?.message && (
                  <FieldError errors={[{ message: t(fieldState.error.message as never) }]} />
                )}
              </Field>
            )}
          />

          {/* Error Message */}
          {error && (
            <ErrorMessage
              message={isAlreadyReviewed ? t('error-already-reviewed') : t('form-error')}
            />
          )}

          {/* Submit Button */}
          <Button
            form="review-form"
            variant="primary"
            type="submit"
            isLoading={isPending}
            disabled={isAlreadyReviewed}
            className="cursor-pointer disabled:cursor-not-allowed"
          >
            {t('form-button')}
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
}
