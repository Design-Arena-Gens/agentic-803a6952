"use client";

import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const averageRating = product.averageRating ?? 0;
  const reviewLabel = `${averageRating.toFixed(1)} out of 5 stars`;

  return (
    <article className="flex flex-col rounded-3xl border border-white/30 bg-white/80 shadow-md transition hover:-translate-y-1 hover:shadow-xl" aria-labelledby={`cake-${product.id}`}> 
      <Link href={`/cakes/${product.slug}`} className="group relative">
        <img
          src={`${product.imageUrl}?auto=format&fit=crop&w=600&q=80`}
          alt={product.name}
          className="h-56 w-full rounded-t-3xl object-cover"
        />
        <div className="absolute right-4 top-4 rounded-full bg-accent-500/90 px-3 py-1 text-xs font-semibold text-neutral-900 shadow">
          ${product.price.toFixed(2)}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <header className="flex flex-col gap-2">
          <h3 id={`cake-${product.id}`} className="text-lg font-semibold text-neutral-900">{product.name}</h3>
          <p className="line-clamp-2 text-sm text-neutral-600">{product.description}</p>
        </header>
        <div className="mt-auto flex items-center justify-between text-sm">
          <div aria-label={reviewLabel} className="flex items-center gap-1 text-accent-600">
            <span aria-hidden="true">★</span>
            <span>{averageRating.toFixed(1)}</span>
            <span className="text-neutral-500">({product.reviewCount ?? 0})</span>
          </div>
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className="rounded-full bg-primary-500 px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-primary-400"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
