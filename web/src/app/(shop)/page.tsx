import Hero from "@/components/layout/Hero";
import ProductGallery from "@/components/product/ProductGallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card">
            <h3 className="text-lg font-semibold text-neutral-900">Artisanal Ingredients</h3>
            <p className="mt-2 text-sm text-neutral-600">
              We source single-origin chocolate, organic dairy, and hand-picked florals to ensure every bite is exquisite.
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-neutral-900">Thoughtful Design</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Pastel palettes, silk ribbons, and bespoke sugar flowers tailored to your celebration.
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-neutral-900">Nationwide Delivery</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Precision logistics with insulated packaging to arrive picture-perfect and ready to serve.
            </p>
          </div>
        </div>
      </section>
      <ProductGallery />
    </>
  );
}
