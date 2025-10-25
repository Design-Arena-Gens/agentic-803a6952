"use client";

import { createApiClient } from "@/lib/api";
import { Order, PagedResponse } from "@/types";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return;
      setLoading(true);
      setError(null);
      try {
        const client = createApiClient(user.token);
        const response = await client.get<PagedResponse<Order>>("/api/orders/me?page=0&size=10");
        setOrders(response.data.content);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Unable to load orders");
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, [user]);

  if (!user) {
    return null;
  }

  return (
    <section className="card" aria-labelledby="order-history-heading">
      <h2 id="order-history-heading" className="text-xl font-semibold text-neutral-900">Order history</h2>
      {loading && <p className="mt-3 text-sm text-neutral-600">Loading orders…</p>}
      {error && (
        <p className="mt-3 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      {orders.length === 0 && !loading ? (
        <p className="mt-3 text-sm text-neutral-600">No orders yet. Treat yourself to something sweet!</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-2xl border border-white/60 bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-600">
                <span className="font-semibold text-neutral-900">Order #{order.id}</span>
                <span>Status: {order.status}</span>
                <span>{new Date(order.createdAt ?? "").toLocaleDateString()}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.name}</span>
                    <span>{item.quantity} × ${item.unitPrice.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-end text-sm font-semibold text-neutral-900">
                Total: ${order.total.toFixed(2)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default OrderHistory;
