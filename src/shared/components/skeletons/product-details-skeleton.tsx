export default function ProductDetailsSkeleton() {
  return (
    <div className="py-8 flex flex-col md:flex-row gap-12 animate-pulse">
      {/* Image */}
      <div className="aspect-3/2 w-full md:flex-1 rounded-2xl bg-gray-200" />

      {/* Info */}
      <div className="info w-full md:flex-1 flex flex-col">
        {/* Title */}
        <div className="h-9 w-3/4 rounded bg-gray-200" />

        {/* Price */}
        <div className="flex flex-wrap items-center gap-3 pb-4 mt-1">
          <div className="h-9 w-24 rounded bg-gray-200" />
          <div className="h-9 w-32 rounded bg-gray-200" />
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 py-4 border-y border-ds-border-muted">
          <div className="size-5 rounded bg-gray-200" />
          <div className="h-4 w-28 rounded bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
        </div>

        {/* Description */}
        <div className="py-4 flex flex-col gap-2">
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-2/3 rounded bg-gray-200" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          <div className="size-14 shrink-0 rounded-xl bg-gray-200" />
          <div className="h-14 flex-1 rounded-xl bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
