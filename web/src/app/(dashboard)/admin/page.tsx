"use client";

import AdminDashboard from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" aria-labelledby="admin-dashboard-heading">
      <h1 id="admin-dashboard-heading" className="text-4xl font-semibold text-neutral-900">Admin dashboard</h1>
      <p className="mt-2 text-neutral-600">Manage inventory, monitor orders, and curate on-site content.</p>
      <div className="mt-10">
        <AdminDashboard />
      </div>
    </section>
  );
}
