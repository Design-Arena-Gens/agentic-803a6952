export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-semibold text-neutral-900">Get in touch</h1>
      <p className="mt-4 text-neutral-600">
        We would love to design something extraordinary for you. Share your celebration details and our concierge will respond within 24 hours.
      </p>
      <form className="card mt-8 space-y-4" aria-label="Contact form">
        <label className="block text-sm font-medium text-neutral-700">
          Name
          <input type="text" className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" required />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Email
          <input type="email" className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" required />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Event date
          <input type="date" className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Message
          <textarea className="mt-1 h-32 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" required />
        </label>
        <button type="submit" className="btn-primary w-full">Send message</button>
      </form>
    </section>
  );
}
