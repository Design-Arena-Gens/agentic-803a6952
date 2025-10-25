"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "@/components/cart/CheckoutForm";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

export default function CheckoutPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-neutral-900">Sign in to continue</h1>
        <p className="mt-4 text-neutral-600">
          Please <Link href="/login" className="text-accent-500 underline">sign in</Link> to complete your purchase.
        </p>
      </section>
    );
  }

  if (!stripePromise) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-semibold text-neutral-900">Payment configuration required</h1>
        <p className="mt-4 text-neutral-600">
          The Stripe publishable key is missing. Please set <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> before proceeding.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-16" aria-labelledby="checkout-heading">
      <h1 id="checkout-heading" className="text-4xl font-semibold text-neutral-900">Checkout</h1>
      <p className="mt-2 text-neutral-600">Secure payment powered by Stripe. All transactions are encrypted.</p>
      <div className="card mt-10">
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </section>
  );
}
