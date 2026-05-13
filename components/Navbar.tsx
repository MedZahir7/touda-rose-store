"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md">

      <Link
        href="/"
        className="text-2xl font-bold text-pink-600"
      >
        Touda Rose 🌹
      </Link>

      <div className="flex gap-6 font-medium">

        <Link href="/">Home</Link>

        <Link href="/shop">Shop</Link>

        <Link href="/admin">Admin</Link>

        <Link href="/cart">
          Cart ({cart.length})
        </Link>

      </div>

    </nav>
  );
}