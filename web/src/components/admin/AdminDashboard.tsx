"use client";

import { useAuth } from "@/context/AuthContext";
import { createApiClient } from "@/lib/api";
import { Order, Product, PagedResponse, SiteContent, UserProfile } from "@/types";
import { useEffect, useMemo, useState } from "react";

const tabs = ["Products", "Orders", "Users", "Content"] as const;

type Tab = (typeof tabs)[number];

const AdminDashboard = () => {
  const { user, hasRole } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("Products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [contentEntries, setContentEntries] = useState<SiteContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const api = useMemo(() => (user ? createApiClient(user.token) : null), [user]);

  useEffect(() => {
    const loadAll = async () => {
      if (!api || !hasRole("ROLE_ADMIN")) return;
      try {
        setLoading(true);
        const [productRes, orderRes, userRes, contentRes] = await Promise.all([
          api.get<PagedResponse<Product>>("/api/products?page=0&size=50"),
          api.get<PagedResponse<Order>>("/api/orders?page=0&size=50"),
          api.get<PagedResponse<UserProfile>>("/api/users?page=0&size=50"),
          api.get<SiteContent[]>("/api/content"),
        ]);
        setProducts(productRes.data.content);
        setOrders(orderRes.data.content);
        setUsers(userRes.data.content);
        setContentEntries(contentRes.data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load admin data");
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, [api, hasRole]);

  if (!user || !hasRole("ROLE_ADMIN")) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-neutral-900">Access restricted</h2>
        <p className="mt-2 text-sm text-neutral-600">Administrator role required to view this dashboard.</p>
      </div>
    );
  }

  const handleCreateProduct = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!api) return;
    const formData = new FormData(event.currentTarget);
    const entries = Object.fromEntries(formData.entries());
    const body = {
      ...entries,
      price: parseFloat((entries.price as string) ?? "0"),
      stock: entries.stock ? Number(entries.stock) : undefined,
      featured: true,
      active: true,
    };
    try {
      setLoading(true);
      const response = await api.post<Product>("/api/products", body);
      setProducts((prev) => [response.data, ...prev]);
      event.currentTarget.reset();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to create product");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, status: string) => {
    if (!api) return;
    try {
      setLoading(true);
      const response = await api.patch<Order>(`/api/orders/${orderId}`, { status });
      setOrders((prev) => prev.map((order) => (order.id === orderId ? response.data : order)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to update order");
    } finally {
      setLoading(false);
    }
  };

  const handleUpsertContent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!api) return;
    const formData = new FormData(event.currentTarget);
    try {
      setLoading(true);
      const response = await api.post<SiteContent>("/api/content", Object.fromEntries(formData.entries()));
      setContentEntries((prev) => {
        const exists = prev.find((entry) => entry.slug === response.data.slug);
        if (exists) {
          return prev.map((entry) => (entry.slug === response.data.slug ? response.data : entry));
        }
        return [response.data, ...prev];
      });
      event.currentTarget.reset();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to save content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Admin dashboard navigation">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeTab === tab ? "bg-neutral-900 text-white" : "bg-white/80 text-neutral-700 hover:bg-white"
            }`}
            role="tab"
            aria-selected={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </div>
      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      {loading && <p className="text-sm text-neutral-600">Processing request…</p>}
      {activeTab === "Products" && (
        <div className="space-y-6">
          <form className="card space-y-3" onSubmit={handleCreateProduct} aria-label="Create product">
            <h2 className="text-lg font-semibold text-neutral-900">Add new cake</h2>
            <div className="grid gap-3 md:grid-cols-2">
              <input name="name" placeholder="Name" required className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
              <input name="slug" placeholder="Slug" required className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
              <input
                name="price"
                type="number"
                step="0.01"
                placeholder="Price"
                required
                className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
              />
              <input name="imageUrl" placeholder="Image URL" required className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
              <input name="category" placeholder="Category" className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
              <input name="stock" type="number" placeholder="Stock" className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
            </div>
            <textarea
              name="description"
              placeholder="Description"
              required
              className="min-h-[120px] rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            />
            <button type="submit" className="btn-primary w-full md:w-auto">Create product</button>
          </form>
          <div className="grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <div key={product.id} className="card">
                <h3 className="text-lg font-semibold text-neutral-900">{product.name}</h3>
                <p className="mt-1 text-sm text-neutral-600">{product.category}</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">${product.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {activeTab === "Orders" && (
        <div className="card space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-neutral-200 bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-600">
                <span className="font-semibold text-neutral-900">Order #{order.id}</span>
                <span>{new Date(order.createdAt ?? "").toLocaleString()}</span>
                <select
                  value={order.status}
                  onChange={(event) => handleUpdateOrderStatus(order.id, event.target.value)}
                  className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs"
                >
                  {[
                    "PENDING_PAYMENT",
                    "PROCESSING",
                    "SHIPPED",
                    "DELIVERED",
                    "CANCELLED",
                    "REFUNDED",
                  ].map((status) => (
                    <option key={status} value={status}>
                      {status.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.name}</span>
                    <span>{item.quantity} × ${item.unitPrice.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-right text-sm font-semibold text-neutral-900">
                Total: ${order.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === "Users" && (
        <div className="card space-y-3">
          {users.map((account) => (
            <div key={account.id} className="rounded-2xl border border-neutral-200 bg-white/70 p-4">
              <p className="text-sm font-semibold text-neutral-900">{account.firstName} {account.lastName}</p>
              <p className="text-xs text-neutral-500">{account.email}</p>
              <p className="text-xs text-neutral-500">Roles: {account.roles.join(", ")}</p>
            </div>
          ))}
        </div>
      )}
      {activeTab === "Content" && (
        <div className="space-y-6">
          <form className="card space-y-3" onSubmit={handleUpsertContent} aria-label="Site content editor">
            <h2 className="text-lg font-semibold text-neutral-900">Update site content</h2>
            <input name="slug" placeholder="slug" required className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
            <input name="title" placeholder="Title" required className="rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2" />
            <textarea
              name="body"
              placeholder="Rich description"
              required
              className="min-h-[140px] rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2"
            />
            <button type="submit" className="btn-primary w-full md:w-auto">Save content</button>
          </form>
          <div className="grid gap-4 md:grid-cols-2">
            {contentEntries.map((entry) => (
              <div key={entry.id} className="card">
                <p className="text-xs uppercase tracking-[0.35em] text-secondary-400">{entry.slug}</p>
                <h3 className="mt-2 text-lg font-semibold text-neutral-900">{entry.title}</h3>
                <p className="mt-3 text-sm text-neutral-700">{entry.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
