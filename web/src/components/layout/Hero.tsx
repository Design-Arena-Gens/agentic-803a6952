const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-200 via-white to-secondary-100">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-primary-300 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-secondary-300 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-accent-200 blur-3xl" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-24 md:flex-row md:items-center">
        <div className="w-full md:w-1/2">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary-500">Boutique cake atelier</p>
          <h1 className="mt-4 text-4xl font-semibold text-neutral-900 md:text-5xl">
            Curating couture cakes for unforgettable celebrations.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-600">
            Each creation is meticulously crafted with seasonal ingredients, delicate detailing, and a pastel palette that delights the senses.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/cakes" className="btn-primary">Browse cakes</a>
            <a
              href="#featured-cakes"
              className="rounded-full border border-neutral-300 px-6 py-3 font-semibold text-neutral-700 transition hover:border-primary-300 hover:text-primary-500"
            >
              Explore collections
            </a>
          </div>
        </div>
        <div className="relative w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80"
            alt="Pastel pink cake with delicate florals"
            className="w-full rounded-[3rem] border-4 border-white/70 object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 left-6 rounded-3xl bg-white/80 p-4 shadow-soft backdrop-blur">
            <p className="text-sm font-semibold text-neutral-800">Pastel Palette</p>
            <p className="text-xs text-neutral-500">Custom palettes crafted to match your event aesthetic.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
