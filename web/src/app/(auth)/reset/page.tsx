"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

function ResetForm() {
  const { resetPassword } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const initialToken = useMemo(() => params.get("token") ?? "", [params]);
  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await resetPassword(token, password);
      setStatus("Password updated successfully. You may now sign in.");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <div className="card">
        <h1 className="text-3xl font-semibold text-neutral-900">Choose a new password</h1>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Reset token
            <input
              type="text"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            New password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Confirm password
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={8}
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
            />
          </label>
          {status && <p className="text-sm text-green-600" role="status">{status}</p>}
          {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Updating…" : "Reset password"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default function PasswordResetPage() {
  return (
    <Suspense fallback={<div className="px-4 py-20 text-center text-neutral-600">Loading…</div>}>
      <ResetForm />
    </Suspense>
  );
}
