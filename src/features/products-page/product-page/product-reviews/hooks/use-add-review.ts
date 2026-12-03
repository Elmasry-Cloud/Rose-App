import { useMutation } from '@tanstack/react-query';
import addReview from '../api/post-review/add-review';

export function useAddReview() {
  const { error, mutate, isPending } = useMutation({
    mutationFn: addReview,
  });

  return { error, addReview: mutate, isPending };
}
