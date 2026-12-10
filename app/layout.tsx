import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";

export const metadata: Metadata = {
  title: "Rizoraa - Wall and Home Decor",
  description: "Hand-finished resin canvas and wall clocks that bring timeless beauty to your space.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen w-full bg-cream text-charcoal">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            {children}
            <Footer />
            <WhatsAppButton />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}