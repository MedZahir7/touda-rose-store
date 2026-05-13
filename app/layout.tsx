import "./globals.css";
import Link from "next/link";
import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <CartProvider>

          <nav className="flex justify-between p-4 bg-pink-600 text-white">
            <Link href="/">Touda Rose</Link>

            <div className="flex gap-4">
              <Link href="/shop">Shop</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/admin">Admin</Link>
            </div>
          </nav>

          {children}

        </CartProvider>

      </body>
    </html>
  );
}