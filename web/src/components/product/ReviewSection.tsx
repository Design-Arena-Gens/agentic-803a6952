"use client";

import { useAuth } from "@/context/AuthContext";
import { Review } from "@/types";
import { useEffect, useState } from "react";
import { createApiClient } from "@/lib/api";

interface ReviewSectionProps {
  productId: number;
  reviews: Review[];
}

const ReviewSection = ({ productId, reviews: initialReviews }: ReviewSectionProps) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setReviews(initialReviews);
  }, [initialReviews]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      setError("Please sign in to leave a review.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const client = createApiClient(user.token);
      const response = await client.post<Review>('/api/reviews', {
        productId,
        rating,
        comment,
      });
      setReviews((prev) => [response.data, ...prev]);
      setRating(5);
      setComment("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-12" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="text-2xl font-semibold text-neutral-900">
        Customer Reviews
      </h2>
      {reviews.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-600">No reviews yet. Be the first to share your thoughts!</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {reviews.map((review) => (
            <li key={review.id} className="card">
              <div className="flex items-center gap-2 text-sm text-accent-500" aria-label={`${review.rating} out of 5`}>
                {"★".repeat(review.rating)}
              </div>
              <p className="mt-3 text-neutral-700">{review.comment}</p>
              <p className="mt-3 text-xs uppercase tracking-widest text-neutral-400">
                {review.userName ?? "Guest"} · {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} className="card mt-8 space-y-4" aria-label="Leave a review">
        <div>
          <label htmlFor="rating" className="text-sm font-medium text-neutral-700">
            Rating
          </label>
          <select
            id="rating"
            name="rating"
            value={rating}
            onChange={(event) => setRating(Number(event.target.value))}
            className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2 text-sm"
          >
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value} {value === 1 ? "Star" : "Stars"}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="comment" className="text-sm font-medium text-neutral-700">
            Share your experience
          </label>
          <textarea
            id="comment"
            name="comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            required
            className="mt-1 w-full rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2 text-sm"
            placeholder="Tell us about the flavors, textures, and presentation."
          />
        </div>
        {error && (
          <p className="text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Submitting" : "Submit review"}
        </button>
      </form>
    </section>
  );
};

export default ReviewSection;
