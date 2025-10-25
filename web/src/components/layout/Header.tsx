"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Cakes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const Header = () => {
  const { user, logout, hasRole } = useAuth();
  const { items } = useCart();
  const pathname = usePathname();

  const cartCount = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items]);

  return (
    <header className="bg-primary-500/90 backdrop-blur text-neutral-900 shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Cake Couture home">
          <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-primary-700">Cake Couture</span>
        </Link>
        <nav aria-label="Main" className="hidden gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-accent-600 ${
                pathname === link.href ? "text-accent-600" : "text-neutral-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/cart"
            className="relative rounded-full bg-secondary-200 px-4 py-2 text-secondary-800 transition hover:bg-secondary-300"
            aria-label={`Shopping cart with ${cartCount} item${cartCount === 1 ? "" : "s"}`}
          >
            Cart
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent-500 px-1 text-xs text-neutral-900">
              {cartCount}
            </span>
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/profile" className="rounded-full bg-white/70 px-4 py-2 text-neutral-800 transition hover:bg-white">
                {user.firstName}
              </Link>
              {hasRole("ROLE_ADMIN") && (
                <Link
                  href="/admin"
                  className="rounded-full border border-secondary-400 px-4 py-2 text-secondary-800 transition hover:bg-secondary-200"
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                className="rounded-full bg-neutral-900 px-4 py-2 text-white transition hover:bg-neutral-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-neutral-900 px-4 py-2 text-white transition hover:bg-neutral-800"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
