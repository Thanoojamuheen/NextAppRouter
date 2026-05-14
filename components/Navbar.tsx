"use client";

import Link from "next/link";

import { FaShoppingCart } from "react-icons/fa";

import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link href="/" className="navbar-brand">
          ShopEasy
        </Link>

        <div className="d-flex gap-3 align-items-center">
          <Link
            href="/"
            className="nav-link text-white"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="nav-link text-white"
          >
            Products
          </Link>

          <Link
            href="/about"
            className="nav-link text-white"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="nav-link text-white"
          >
            Contact
          </Link>

          <Link
            href="/cart"
            className="nav-link text-white"
          >
            <FaShoppingCart />

            <span className="ms-1">
              ({cart.length})
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}