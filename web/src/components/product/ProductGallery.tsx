"use client";

import useSWR from "swr";
import { useState } from "react";
import { PagedResponse, Product } from "@/types";
import Pagination from "@/components/common/Pagination";
import ProductCard from "@/components/product/ProductCard";
import { fetcher } from "@/lib/fetcher";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

interface ProductGalleryProps {
  pageSize?: number;
  showFilters?: boolean;
}

const ProductGallery = ({ pageSize = 8, showFilters = true }: ProductGalleryProps) => {
  const [page, setPage] = useState(0);
  const [category, setCategory] = useState<string | null>(null);
  const { data, error, isLoading } = useSWR<PagedResponse<Product>>(
    `${API_BASE}/api/products?page=${page}&size=${pageSize}${category ? `&category=${encodeURIComponent(category)}` : ""}`,
    fetcher<PagedResponse<Product>>
  );

  const categories = ["All", "Signature", "Celebration", "Chocolate", "Classic"];

  return (
    <section className="mx-auto mt-12 max-w-6xl px-4" aria-labelledby="featured-cakes">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="featured-cakes" className="text-3xl font-semibold text-neutral-900">
            Discover Our Cakes
          </h2>
          <p className="text-neutral-600">Handcrafted indulgences, delivered with grace.</p>
        </div>
        {showFilters && (
          <div className="flex flex-wrap gap-3" role="toolbar" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setPage(0);
                  setCategory(cat === "All" ? null : cat);
                }}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  category === (cat === "All" ? null : cat)
                    ? "border-primary-400 bg-primary-200 text-neutral-900"
                    : "border-neutral-200 bg-white/80 text-neutral-700 hover:border-primary-200"
                }`}
                aria-pressed={category === (cat === "All" ? null : cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </header>
      {isLoading && <p className="text-center text-neutral-600">Loading cakes…</p>}
      {error && (
        <p className="rounded-2xl bg-red-50 p-4 text-center text-red-600" role="alert">
          We couldn&apos;t load the cakes. Please refresh to try again.
        </p>
      )}
      {data && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.content.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
        </>
      )}
    </section>
  );
};

export default ProductGallery;
