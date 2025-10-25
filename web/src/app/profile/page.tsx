"use client";

import { useAuth } from "@/context/AuthContext";
import OrderHistory from "@/components/profile/OrderHistory";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { user, profile, updateProfile, refreshProfile } = useAuth();
  const [form, setForm] = useState({
    firstName: profile?.firstName ?? "",
    lastName: profile?.lastName ?? "",
    phone: profile?.phone ?? "",
    addressLine1: profile?.addressLine1 ?? "",
    addressLine2: profile?.addressLine2 ?? "",
    city: profile?.city ?? "",
    state: profile?.state ?? "",
    postalCode: profile?.postalCode ?? "",
    country: profile?.country ?? "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profile && user) {
      refreshProfile().catch(() => {
        /* handled */
      });
    }
  }, [profile, refreshProfile, user]);

  useEffect(() => {
    if (profile) {
      setForm({
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone ?? "",
        addressLine1: profile.addressLine1 ?? "",
        addressLine2: profile.addressLine2 ?? "",
        city: profile.city ?? "",
        state: profile.state ?? "",
        postalCode: profile.postalCode ?? "",
        country: profile.country ?? "",
      });
    }
  }, [profile]);

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-neutral-900">Sign in required</h1>
        <p className="mt-4 text-neutral-600">Please sign in to view your profile.</p>
      </section>
    );
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    setError(null);
    try {
      await updateProfile(form);
      setStatus("Profile updated successfully.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-16" aria-labelledby="profile-heading">
      <h1 id="profile-heading" className="text-4xl font-semibold text-neutral-900">Your profile</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <form className="card space-y-4" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-neutral-900">Contact details</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-neutral-700">
              First name
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Last name
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Phone
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Country
              <input
                type="text"
                name="country"
                value={form.country}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="md:col-span-2 text-sm font-medium text-neutral-700">
              Address line 1
              <input
                type="text"
                name="addressLine1"
                value={form.addressLine1}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="md:col-span-2 text-sm font-medium text-neutral-700">
              Address line 2
              <input
                type="text"
                name="addressLine2"
                value={form.addressLine2}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              City
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              State
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Postal code
              <input
                type="text"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              />
            </label>
          </div>
          {status && <p className="text-sm text-green-600" role="status">{status}</p>}
          {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Saving…" : "Save changes"}
          </button>
        </form>
        <OrderHistory />
      </div>
    </section>
  );
}
