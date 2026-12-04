"use client";
import Link from "next/link";
import { useWishlist } from "@/lib/wishlist-context";
import AddToCart from "@/components/AddToCart";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <main className="w-full px-4 py-12 text-center sm:px-6 lg:px-12">
        <div className="mx-auto max-w-md rounded-3xl border-2 border-[#C9A227]/60 bg-white p-8 shadow-sm">
          <p className="text-5xl text-[#C9A227]">♡</p>
          <h1 className="mt-4 font-serif text-3xl">Your Wishlist is empty</h1>
          <p className="mt-2 text-sm text-gray-600">Tap the heart on any product you like, and it will be saved here.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-gold px-8 py-3 text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:bg-[#C9A227] active:scale-95">GO TO SHOP</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full px-4 py-12 sm:px-6 lg:px-12">
      <div className="h-1 w-full bg-gradient-to-r from-[#8C6D1F] via-[#C9A227] to-[#E8C874]" />
      <div className="flex justify-center">
        <p className="mt-6 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-[0.3em] text-gold shadow-sm">♥ WISHLIST ♥</p>
      </div>
      <h1 className="mt-6 border-b-2 border-gold pb-4 text-center font-serif text-4xl text-gold">Your Wishlist</h1>
      <p className="mt-4 text-center text-gray-500">{wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"} saved.</p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {wishlist.map((product) => (
          <div key={product.id} className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#C9A227]/60 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20 sm:p-4">
            <Link href={`/shop/${product.id}`}>
              <img src={product.image} alt={product.name} className="h-40 w-full rounded-2xl object-contain bg-[#FBF3EA] transition-transform duration-300 group-hover:scale-105 sm:h-48" />
            </Link>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">{product.category}</p>
            <Link href={`/shop/${product.id}`}>
              <h3 className="mt-1 min-h-[3rem] text-sm font-bold uppercase leading-snug sm:min-h-[3.5rem] sm:text-base">{product.name}</h3>
            </Link>
            <p className="mt-2 text-lg font-bold">Rs. {product.price}</p>
            <div className="mt-auto space-y-2 pt-4">
              <AddToCart product={product} />
              <button onClick={() => removeFromWishlist(product.id)} className="w-full rounded-full border-2 border-gold bg-white px-4 py-2 text-sm font-semibold text-[#8C6D1F] transition-all duration-200 hover:bg-[#FBF3EA] active:scale-95">Remove from Wishlist</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/shop" className="rounded-full bg-gold px-8 py-3 text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:bg-[#C9A227] active:scale-95">CONTINUE SHOPPING</Link>
      </div>
    </main>
  );
}