"use client";

import { useCart } from "@/context/CartContext";

export default function ProductCard({
  name,
  price,
  image,
}: any) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-[420px]">

      {/* IMAGE FIXED SIZE */}
      <div className="w-full h-[250px] bg-gray-100 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5">

        <h2 className="text-xl font-bold">{name}</h2>

        <p className="text-pink-600 font-semibold mt-2">
          {price} MAD
        </p>

        <button
          onClick={() =>
            addToCart({ name, price, image })
          }
          className="mt-4 w-full bg-pink-600 text-white py-3 rounded-xl"
        >
          Add to Cart 🛒
        </button>

      </div>
    </div>
  );
}