import { FiltersSidebar } from '@/features/products-page/components/filters-sidebar';

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <h1 className="sr-only">Shop all products</h1>

      <div className="grid w-full items-start gap-6 lg:grid-cols-[280px_1fr]">
        <FiltersSidebar />

        <section aria-labelledby="products-heading" className="min-w-0">
          <h2 id="products-heading" className="sr-only">
            Products
          </h2>
          {children}
        </section>
      </div>
    </main>
  );
}
