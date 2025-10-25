"use client";

import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

export default function PasswordResetRequestPage() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);
    try {
      await requestPasswordReset(email);
      setStatus("If an account exists, a reset email has been sent.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to process request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <div className="card">
        <h1 className="text-3xl font-semibold text-neutral-900">Reset your password</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Enter the email associated with your account and we&apos;ll send a secure reset link.
        </p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2"
            />
          </label>
          {status && <p className="text-sm text-green-600" role="status">{status}</p>}
          {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Sending…" : "Send reset link"}
          </button>
        </form>
      </div>
    </section>
  );
}
