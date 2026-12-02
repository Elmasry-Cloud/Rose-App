import { z } from 'zod';

export const formReviewSchema = z.object({
  productId: z.string(),
  headline: z.string().min(1, 'headline-required'),
  content: z.string().min(1, 'content-required'),
  rating: z.number().min(1, 'rating-required').max(5, 'rating-max'),
});

export type TFormReviewSchema = z.infer<typeof formReviewSchema>;
