"use client";
import { useState } from "react";
import { useWishlist } from "@/lib/wishlist-context";
import { Product } from "@/lib/products";

export default function WishlistButton({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [sparks, setSparks] = useState<number[]>([]);
  const [pop, setPop] = useState(false);
  const active = isWishlisted(product.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!active) {
      const ids = [1, 2, 3, 4, 5, 6];
      setSparks(ids);
      setPop(true);
      setTimeout(() => setSparks([]), 650);
      setTimeout(() => setPop(false), 450);
    }
    toggleWishlist(product);
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Add to wishlist"
      className="touch-gold absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all duration-200 hover:shadow-lg active:scale-90"
    >
      <span className={pop ? "heart-pop text-2xl leading-none" : "text-2xl leading-none"} style={{ color: active ? "#C9A227" : "#9CA3AF" }}>
        {active ? "♥" : "♡"}
      </span>
      {sparks.map((id) => (
        <span
          key={id}
          className="heart-spark text-sm"
          style={{
            color: "#C9A227",
            left: `${8 + id * 5}px`,
            top: "6px",
          }}
        >
          ♥
        </span>
      ))}
    </button>
  );
}