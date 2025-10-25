"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { useState } from "react";

interface AddToCartFormProps {
  product: Product;
}

const AddToCartForm = ({ product }: AddToCartFormProps) => {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <form
      className="mt-6 flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        addItem(product, quantity);
      }}
    >
      <label className="flex w-fit items-center gap-3 rounded-full border border-neutral-200 bg-white/80 px-4 py-2 text-sm">
        Quantity
        <input
          type="number"
          min={1}
          max={99}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="w-16 rounded-full border border-neutral-200 px-2 py-1 text-center"
          aria-label="Quantity"
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Add to cart
      </button>
    </form>
  );
};

export default AddToCartForm;
