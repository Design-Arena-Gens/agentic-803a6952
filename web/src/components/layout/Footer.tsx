const Footer = () => {
  return (
    <footer className="border-t border-white/20 bg-secondary-100/80 text-neutral-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <p className="font-semibold">© {new Date().getFullYear()} Cake Couture. Crafted with love.</p>
        <div className="flex flex-wrap items-center gap-6" aria-label="Footer navigation">
          <a href="/privacy" className="hover:text-accent-600">Privacy</a>
          <a href="/terms" className="hover:text-accent-600">Terms</a>
          <a href="mailto:hello@cakecouture.com" className="hover:text-accent-600">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
