import { Product } from "@/types";
import AddToCartForm from "@/components/product/AddToCartForm";
import ReviewSection from "@/components/product/ReviewSection";
import type { Metadata } from "next";

const API_BASE = process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function getProduct(slug: string): Promise<Product> {
  const response = await fetch(`${API_BASE}/api/products/${slug}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }
  return response.json();
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const product = await getProduct(params.slug);
    return {
      title: `${product.name} | Cake Couture`,
      description: product.description,
      openGraph: {
        title: product.name,
        description: product.description,
        images: [
          {
            url: `${product.imageUrl}?auto=format&fit=crop&w=1200&q=80`,
          },
        ],
      },
    };
  } catch {
    return {
      title: "Cake not found | Cake Couture",
    };
  }
}

export default async function CakeDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  const averageRating = product.averageRating ?? 0;

  return (
    <article className="mx-auto max-w-5xl px-4 py-16" aria-labelledby="cake-title">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <img
            src={`${product.imageUrl}?auto=format&fit=crop&w=800&q=80`}
            alt={product.name}
            className="w-full rounded-[3rem] border-4 border-white/70 object-cover shadow-2xl"
          />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-secondary-500">Cake couture</p>
          <h1 id="cake-title" className="mt-4 text-4xl font-semibold text-neutral-900">
            {product.name}
          </h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-neutral-600">
            <span className="rounded-full bg-accent-100 px-3 py-1 text-accent-500">{product.category}</span>
            <span aria-label={`${averageRating.toFixed(1)} out of 5 stars`} className="flex items-center gap-1 text-accent-500">
              <span aria-hidden="true">★</span>
              <span>{averageRating.toFixed(1)}</span>
              <span className="text-neutral-400">({product.reviewCount ?? 0} reviews)</span>
            </span>
          </div>
          <p className="mt-6 text-neutral-700">{product.description}</p>
          <dl className="mt-6 space-y-2 text-sm text-neutral-600">
            <div className="flex gap-3">
              <dt className="w-28 font-semibold text-neutral-800">Price</dt>
              <dd>${product.price.toFixed(2)}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 font-semibold text-neutral-800">Serves</dt>
              <dd>12 to 16 guests</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 font-semibold text-neutral-800">Lead time</dt>
              <dd>Order 5 days in advance for guaranteed delivery.</dd>
            </div>
          </dl>
          <AddToCartForm product={product} />
        </div>
      </div>
      <ReviewSection productId={product.id} reviews={product.reviews ?? []} />
    </article>
  );
}
