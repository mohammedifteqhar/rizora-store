"use client";
import { useWishlist } from "@/lib/wishlist-context";
import { Product } from "@/lib/products";

export default function WishlistButton({ product }: { product: Product }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(product.id);

  return (
    <button
      onClick={() => toggleWishlist(product)}
      aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all duration-200 hover:shadow-lg active:scale-90"
    >
      <span className={`text-xl transition-all duration-200 ${wished ? "text-[#C9A227]" : "text-gray-400"}`}>
        {wished ? "♥" : "♡"}
      </span>
    </button>
  );
}