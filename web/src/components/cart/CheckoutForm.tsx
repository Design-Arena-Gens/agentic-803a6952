"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { createApiClient } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  addressLine1: z.string().min(3, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(3, "Postal code is required"),
  country: z.string().min(2, "Country is required"),
  phone: z.string().min(6, "Phone number is required"),
});

export type CheckoutFormValues = z.infer<typeof schema>;

const cardStyle = {
  style: {
    base: {
      color: "#1f1b23",
      fontFamily: "var(--font-lato)",
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#bdbdbd",
      },
    },
    invalid: {
      color: "#d32f2f",
    },
  },
};

const CheckoutForm = () => {
  const { items, clearCart, subtotal } = useCart();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: CheckoutFormValues) => {
    if (!stripe || !elements || !user) {
      setError("Please sign in and ensure payment form loaded correctly.");
      return;
    }
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const client = createApiClient(user.token);
      const paymentIntentResponse = await client.post<{ clientSecret: string; amount: number; currency: string }>(
        "/api/payments/intent",
        {
          items: items.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        }
      );

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error("Card element not loaded");
      }

      const confirmation = await stripe.confirmCardPayment(paymentIntentResponse.data.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: values.fullName,
            email: user.email,
            phone: values.phone,
          },
        },
      });

      if (confirmation.error) {
        throw new Error(confirmation.error.message ?? "Payment failed");
      }

      const orderResponse = await client.post("/api/orders", {
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
        fullName: values.fullName,
        addressLine1: values.addressLine1,
        addressLine2: values.addressLine2,
        city: values.city,
        state: values.state,
        postalCode: values.postalCode,
        country: values.country,
        phone: values.phone,
        paymentIntentId: confirmation.paymentIntent?.id,
      });

      clearCart();
      setSuccess("Payment successful! Your order is confirmed.");
      setTimeout(() => router.push(`/profile/orders/${orderResponse.data.id ?? ""}`), 1800);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to process payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Full name
          <input
            type="text"
            {...register("fullName")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="name"
          />
          {errors.fullName && <span className="text-xs text-red-500">{errors.fullName.message}</span>}
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Phone
          <input
            type="tel"
            {...register("phone")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="tel"
          />
          {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Address line 1
          <input
            type="text"
            {...register("addressLine1")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="address-line1"
          />
          {errors.addressLine1 && <span className="text-xs text-red-500">{errors.addressLine1.message}</span>}
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Address line 2
          <input
            type="text"
            {...register("addressLine2")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="address-line2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          City
          <input
            type="text"
            {...register("city")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="address-level2"
          />
          {errors.city && <span className="text-xs text-red-500">{errors.city.message}</span>}
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          State / Region
          <input
            type="text"
            {...register("state")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="address-level1"
          />
          {errors.state && <span className="text-xs text-red-500">{errors.state.message}</span>}
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Postal code
          <input
            type="text"
            {...register("postalCode")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="postal-code"
          />
          {errors.postalCode && <span className="text-xs text-red-500">{errors.postalCode.message}</span>}
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Country
          <input
            type="text"
            {...register("country")}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            autoComplete="country"
          />
          {errors.country && <span className="text-xs text-red-500">{errors.country.message}</span>}
        </label>
      </div>

      <div>
        <label className="text-sm font-medium text-neutral-700">Payment details</label>
        <div className="mt-2 rounded-2xl border border-neutral-200 bg-white/80 p-4">
          <CardElement options={cardStyle} />
        </div>
      </div>

      <dl className="space-y-2 rounded-2xl border border-neutral-200 bg-white/70 p-4 text-sm text-neutral-700">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>${subtotal.toFixed(2)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Tax (8%)</dt>
          <dd>${(subtotal * 0.08).toFixed(2)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>{subtotal >= 200 ? "Included" : "$14.99"}</dd>
        </div>
        <div className="flex justify-between text-base font-semibold text-neutral-900">
          <dt>Total due</dt>
          <dd>${(subtotal * 1.08 + (subtotal >= 200 ? 0 : 14.99)).toFixed(2)}</dd>
        </div>
      </dl>

      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="text-sm text-green-600" role="status">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !stripe}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Processing payment…" : "Confirm and pay"}
      </button>
    </form>
  );
};

export default CheckoutForm;
