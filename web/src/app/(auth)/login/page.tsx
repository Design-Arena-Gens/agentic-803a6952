"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const initialEmail = useMemo(() => params.get("email") ?? "", [params]);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      router.push("/profile");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <div className="card">
        <h1 className="text-3xl font-semibold text-neutral-900">Welcome back</h1>
        <p className="mt-2 text-sm text-neutral-600">Sign in to manage orders, favorites, and deliveries.</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              autoComplete="email"
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
              autoComplete="current-password"
            />
          </label>
          {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <div className="mt-6 text-sm text-neutral-600">
          <p>
            New to Cake Couture? <Link href="/register" className="text-accent-500 underline">Create an account</Link>
          </p>
          <p className="mt-2">
            Forgot password? <Link href="/reset/request" className="text-accent-500 underline">Reset it</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="px-4 py-20 text-center text-neutral-600">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}
