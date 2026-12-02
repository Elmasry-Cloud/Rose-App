export function ReviewItemSkeleton() {
  return (
    <div className="border-b border-ds-border-muted py-4 first:pt-0">
      {/* Avatar + name + date */}
      <div className="flex items-center gap-3">
        <div className="size-11 rounded-full bg-gray-200" />
        <div className="flex flex-col gap-2">
          <div className="h-4 w-24 rounded bg-gray-200" />
          <div className="h-3 w-20 rounded bg-gray-200" />
        </div>
      </div>

      {/* Stars */}
      <div className="mt-3 flex items-center gap-2">
        <div className="h-5 w-28 rounded bg-gray-200" />
        <div className="h-4 w-8 rounded bg-gray-200" />
      </div>

      {/* Headline + content */}
      <div className="mt-3 h-4 w-2/3 rounded bg-gray-200" />
      <div className="mt-2 flex flex-col gap-2">
        <div className="h-4 w-full rounded bg-gray-200" />
        <div className="h-4 w-5/6 rounded bg-gray-200" />
      </div>
    </div>
  );
}

function ReviewFormSkeleton() {
  return (
    <div className="flex w-full flex-col gap-2.75 pt-5 lg:w-2/5 lg:p-5 lg:pt-0">
      {/* Rating */}
      <div className="flex items-center gap-2.5">
        <div className="h-5 w-16 rounded bg-gray-200" />
        <div className="h-5 w-28 rounded bg-gray-200" />
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2">
        <div className="h-4 w-12 rounded bg-gray-200" />
        <div className="h-10 w-full rounded-md bg-gray-200" />
      </div>

      {/* Review */}
      <div className="flex flex-col gap-2">
        <div className="h-4 w-14 rounded bg-gray-200" />
        <div className="h-24 w-full rounded-md bg-gray-200" />
      </div>

      {/* Button */}
      <div className="h-10 w-full rounded-md bg-gray-200" />
    </div>
  );
}

export default function ProductReviewsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="pt-2.5 my-12.5 flex flex-col gap-4 animate-pulse" aria-hidden="true">
      {/* Section Title */}
      <div className="h-8 w-40 rounded bg-gray-200 md:h-10 md:w-56" />

      {/* General Rating */}
      <div className="flex flex-col gap-2">
        <div className="h-6 w-36 rounded bg-gray-200" />
        <div className="h-8 w-28 rounded bg-gray-200" />
        <div className="h-5 w-28 rounded bg-gray-200" />
      </div>

      {/* Reviews Section */}
      <section className="border-y border-ds-border-muted py-4">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">
          {/* Reviews List */}
          <div className="relative flex-1 overflow-hidden max-lg:h-120">
            <div className="h-full pe-4 lg:absolute lg:inset-0">
              {Array.from({ length: count }).map((_, i) => (
                <ReviewItemSkeleton key={i} />
              ))}
            </div>
          </div>

          {/* Vertical Line */}
          <div className="h-px w-full bg-ds-border-muted lg:h-auto lg:w-px" />

          {/* Review Form */}
          <ReviewFormSkeleton />
        </div>
      </section>
    </div>
  );
}
