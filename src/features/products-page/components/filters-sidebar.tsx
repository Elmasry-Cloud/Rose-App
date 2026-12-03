import Image from 'next/image';
import { RotateCcw, Star, X } from 'lucide-react';

const categories = [
  { id: 'cards', label: 'Cards', icon: '/icons/cards.svg' },
  { id: 'chocolate', label: 'Chocolate', icon: '/icons/chocolate.svg' },
  { id: 'flowers', label: 'Flowers', icon: '/icons/flowers.svg' },
  { id: 'gifts', label: 'Gifts', icon: '/icons/gifts.svg' },
];

const occasions = [
  { id: 'wedding', label: 'Wedding', image: '/images/occasions/wedding.webp' },
  { id: 'apology', label: 'Apology', image: '/images/occasions/apology.webp' },
  { id: 'graduation', label: 'Graduation', image: '/images/occasions/graduation.webp' },
  { id: 'fathers-day', label: "Father's Day", image: '/images/occasions/fathers-day.webp' },
];

const ratings = [5, 4, 3, 2, 1]; // reverse order on purpose (see notes)

function GroupHeader({ title }: { title: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <legend className="float-left text-sm font-semibold text-neutral-900">{title}</legend>
      <button
        type="button"
        className="flex items-center gap-1 text-xs text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <X aria-hidden className="size-3" />
        Reset<span className="sr-only"> {title} filter</span>
      </button>
    </div>
  );
}

export function FiltersSidebar() {
  return (
    <aside aria-labelledby="filters-heading" className="w-full">
      <h2 id="filters-heading" className="sr-only">
        Filter products
      </h2>

      <form method="get" className="space-y-5 rounded-lg border border-blue-500 p-4">
        {/* Category */}
        <fieldset className="border-b border-neutral-200 pb-4">
          <GroupHeader title="Category" />
          <ul
            tabIndex={0}
            aria-label="Categories list"
            className="max-h-44 space-y-1.5 overflow-y-auto pe-1"
          >
            {categories.map((c) => (
              <li key={c.id}>
                <input
                  type="checkbox"
                  id={`cat-${c.id}`}
                  name="category"
                  value={c.id}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`cat-${c.id}`}
                  className="flex cursor-pointer items-center gap-2 rounded bg-neutral-200 px-2 py-1.5 text-xs text-neutral-800 transition-colors hover:bg-neutral-300 peer-checked:bg-red-100 peer-checked:text-red-800 peer-focus-visible:outline-2 peer-focus-visible:outline-red-700"
                >
                  <Image src={c.icon} alt="" width={20} height={20} />
                  {c.label}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        {/* Occasion */}
        <fieldset className="border-b border-neutral-200 pb-4">
          <GroupHeader title="Occasion" />
          <ul className="grid grid-cols-2 gap-2">
            {occasions.map((o) => (
              <li key={o.id} className="relative">
                <input
                  type="checkbox"
                  id={`occ-${o.id}`}
                  name="occasion"
                  value={o.id}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`occ-${o.id}`}
                  className="relative flex h-14 cursor-pointer items-center justify-center overflow-hidden rounded-md text-[11px] font-medium text-white ring-red-700 peer-checked:ring-2 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2"
                >
                  <Image src={o.image} alt="" fill sizes="100px" className="object-cover" />
                  <span aria-hidden className="absolute inset-0 bg-black/50" />
                  <span className="relative">{o.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        {/* Rating */}
        <fieldset className="border-b border-neutral-200 pb-4">
          <GroupHeader title="Rating" />
          <div className="flex flex-row-reverse justify-end gap-1">
            {ratings.map((r) => (
              <span key={r} className="contents">
                <input
                  type="radio"
                  id={`rating-${r}`}
                  name="rating"
                  value={r}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`rating-${r}`}
                  className="cursor-pointer text-amber-400 [&_svg]:fill-transparent [input:checked~&_svg]:fill-amber-400 [input:focus-visible+&]:outline-2 [input:focus-visible+&]:outline-red-700"
                >
                  <Star aria-hidden className="size-5" />
                  <span className="sr-only">
                    {r} {r === 1 ? 'star' : 'stars'} & up
                  </span>
                </label>
              </span>
            ))}
          </div>
        </fieldset>

        {/* Price */}
        <fieldset className="border-b border-neutral-200 pb-4">
          <GroupHeader title="Price" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="price-min" className="mb-1 block text-xs text-neutral-500">
                From
              </label>
              <input
                id="price-min"
                name="minPrice"
                type="number"
                inputMode="numeric"
                min={0}
                placeholder="0"
                className="w-full rounded border border-neutral-300 px-2 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-red-700"
              />
            </div>
            <div>
              <label htmlFor="price-max" className="mb-1 block text-xs text-neutral-500">
                To
              </label>
              <input
                id="price-max"
                name="maxPrice"
                type="number"
                inputMode="numeric"
                min={0}
                placeholder="1000000"
                className="w-full rounded border border-neutral-300 px-2 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-red-700"
              />
            </div>
          </div>
        </fieldset>

        {/* Reset all */}
        <button
          type="reset"
          className="flex w-full items-center justify-center gap-2 rounded bg-red-100 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <RotateCcw aria-hidden className="size-3.5" />
          Reset All
        </button>
      </form>
    </aside>
  );
}
