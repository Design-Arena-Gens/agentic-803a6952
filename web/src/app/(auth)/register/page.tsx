"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await registerUser(form);
      router.push("/profile");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-lg px-4 py-20">
      <div className="card">
        <h1 className="text-3xl font-semibold text-neutral-900">Create an account</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Join Cake Couture for exclusive previews, tastings, and concierge support.
        </p>
        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <label className="text-sm font-medium text-neutral-700">
            First name
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              autoComplete="given-name"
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
              autoComplete="family-name"
            />
          </label>
          <label className="text-sm font-medium text-neutral-700">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              autoComplete="email"
            />
          </label>
          <label className="text-sm font-medium text-neutral-700">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              autoComplete="new-password"
            />
          </label>
          {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="mt-6 text-sm text-neutral-600">
          Already a member? <Link href="/login" className="text-accent-500 underline">Sign in</Link>
        </p>
      </div>
    </section>
  );
}
