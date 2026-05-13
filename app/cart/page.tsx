"use client";

import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        🛒 Cart
      </h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item: any) => (
          <div
            key={item.id}
            className="flex justify-between bg-white p-4 mb-3 shadow"
          >

            <div>
              <h2 className="font-bold">
                {item.name}
              </h2>
              <p>{item.price} MAD</p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500"
            >
              Remove
            </button>

          </div>
        ))
      )}

    </main>
  );
}