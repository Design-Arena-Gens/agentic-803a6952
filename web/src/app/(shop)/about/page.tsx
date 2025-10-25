export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-semibold text-neutral-900">About Cake Couture</h1>
      <p className="mt-4 text-neutral-600">
        Cake Couture is a boutique cake atelier based in New York, crafting couture desserts for celebrations across the globe.
        Our pastry chefs blend French techniques with modern aesthetics, honoring seasonal ingredients and sustainable sourcing.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900">Our Philosophy</h2>
          <p className="mt-2 text-sm text-neutral-600">
            From the first sketch to the final sugar petal, we chase beauty and balance. Each cake is a bespoke collaboration celebrating your story.
          </p>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900">Sustainability</h2>
          <p className="mt-2 text-sm text-neutral-600">
            We champion local farms, fair-trade chocolate, and compostable packaging to sweeten your day with care for our planet.
          </p>
        </div>
      </div>
    </section>
  );
}
