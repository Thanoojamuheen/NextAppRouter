"use client";

import { useCart } from "../context/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function AddToCart({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();

  return (
    <button
      className="btn btn-dark w-100"
      onClick={() => addToCart(product)}
    >
      Add To Cart
    </button>
  );
}