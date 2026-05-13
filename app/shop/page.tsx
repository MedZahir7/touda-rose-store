"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Shop() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    setProducts(data || []);
  }

  return (
    <main className="p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-pink-700">
        🛍️ Shop Coopérative Touda Rose
      </h1>

      {products.length === 0 ? (
        <p className="text-red-500">No products found 😕</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {products.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow">

              <img
                src={p.image}
                className="w-full h-[250px] object-cover"
              />

              <div className="p-4">

                <h2 className="font-bold text-lg">
                  {p.name}
                </h2>

                <p className="text-pink-600 font-semibold">
                  {p.price} MAD
                </p>

              </div>

            </div>
          ))}

        </div>
      )}

    </main>
  );
}