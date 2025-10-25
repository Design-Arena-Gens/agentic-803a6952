"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const tax = subtotal * 0.08;
  const shipping = subtotal >= 200 ? 0 : 14.99;
  const total = subtotal + tax + shipping;

  return (
    <section className="mx-auto max-w-5xl px-4 py-16" aria-labelledby="cart-heading">
      <h1 id="cart-heading" className="text-4xl font-semibold text-neutral-900">Your Cart</h1>
      {items.length === 0 ? (
        <div className="card mt-8 text-center">
          <p className="text-neutral-600">Your cart is empty. Explore our <Link href="/cakes" className="text-accent-500 underline">cake collection</Link>.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 md:grid-cols-[2fr_1fr]">
          <ul className="space-y-6">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="card flex gap-6">
                <img
                  src={`${product.imageUrl}?auto=format&fit=crop&w=240&q=80`}
                  alt={product.name}
                  className="h-32 w-32 rounded-2xl object-cover"
                />
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-neutral-900">{product.name}</h2>
                      <p className="text-sm text-neutral-500">{product.category}</p>
                    </div>
                    <p className="text-lg font-semibold text-neutral-800">${(product.price * quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <label className="flex items-center gap-2 text-neutral-600">
                      Qty
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={quantity}
                        onChange={(event) => updateQuantity(product.id, Number(event.target.value))}
                        className="w-16 rounded-full border border-neutral-200 px-2 py-1 text-center"
                        aria-label={`Quantity for ${product.name}`}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="text-sm font-medium text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="card space-y-4" aria-label="Order summary">
            <h2 className="text-xl font-semibold text-neutral-900">Order Summary</h2>
            <div className="space-y-2 text-sm text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Included" : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-neutral-200 pt-3 text-lg font-semibold text-neutral-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              className="btn-primary block text-center"
            >
              Proceed to checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
