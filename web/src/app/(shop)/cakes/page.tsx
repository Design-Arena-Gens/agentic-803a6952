import ProductGallery from "@/components/product/ProductGallery";

export default function CakesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-500">cake collection</p>
        <h1 className="mt-3 text-4xl font-semibold text-neutral-900">Our Signature Cakes</h1>
        <p className="mt-4 text-neutral-600">
          Explore our curated selection of couture cakes, designed to enchant weddings, celebrations, and intimate gatherings.
        </p>
      </header>
      <ProductGallery pageSize={12} />
    </section>
  );
}
