"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Admin() {
  const [products, setProducts] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    quantity: 1,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data } = await supabase.from("products").select("*");
    setProducts(data || []);
  }

  async function addProduct() {
    await supabase.from("products").insert([form]);
    setForm({ name: "", price: "", image: "", quantity: 1 });
    fetchProducts();
  }

  async function deleteProduct(id: string) {
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  }

  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        🛠️ Admin Panel
      </h1>

      {/* FORM */}
      <div className="bg-gray-100 p-4 rounded-xl mb-8">

        <input
          placeholder="Name"
          className="border p-2 w-full mb-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Price"
          className="border p-2 w-full mb-2"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Image URL"
          className="border p-2 w-full mb-2"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          placeholder="Quantity"
          type="number"
          className="border p-2 w-full mb-2"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
        />

        <button
          onClick={addProduct}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Add Product
        </button>

      </div>

      {/* LIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded-xl">

            <img src={p.image} className="h-40 w-full object-cover" />

            <h2 className="font-bold">{p.name}</h2>
            <p>{p.price} MAD</p>
            <p>Stock: {p.quantity}</p>

            <button
              onClick={() => deleteProduct(p.id)}
              className="bg-red-500 text-white px-3 py-1 mt-2"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </main>
  );
}