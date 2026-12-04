"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products as localProducts, Product } from "@/lib/products";
import { supabase } from "@/lib/supabase";
import AddToCart from "@/components/AddToCart";
import WishlistButton from "@/components/WishlistButton";

const categories = ["All", "Canvas", "Clocks", "Best Selling"];
const bestSellerIds = ["midnight-river-resin-wall-clock", "triple-rush-resin-canvas", "sapphire-drift-resin-canvas"];

function ShopContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") || "All";
  const [category, setCategory] = useState(urlCategory);
  const [sort, setSort] = useState("featured");
  const [products, setProducts] = useState<Product[]>(localProducts);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase.from("products").select("*").order("name");
      if (!error && data && data.length > 0) {
        setProducts(data as Product[]);
      }
    }
    loadProducts();
  }, []);

  let filtered = category === "All" ? products : category === "Best Selling" ? products.filter((p) => bestSellerIds.includes(p.id)) : products.filter((p) => p.category === category);

  if (sort === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-12">
      <h1 className="border-b-2 border-gold pb-4 text-center font-serif text-4xl">Shop</h1>
      <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F]">Hand-finished pieces, crafted for every wall and every room.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`touch-gold rounded-full px-5 py-2.5 text-sm font-semibold tracking-widest transition-all duration-200 active:scale-95 ${category === c ? "bg-gold text-charcoal shadow-md" : "border-2 border-[#C9A227]/60 bg-white text-[#8C6D1F] hover:bg-[#FBEEDC]"}`}>
            {c === "All" ? "All Pieces" : c}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border-2 border-[#C9A227]/60 bg-white px-4 py-2.5 text-sm font-semibold text-[#8C6D1F] outline-none">
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <p className="mt-6 text-center text-sm text-gray-500">{filtered.length} pieces</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {filtered.map((product) => (
          <div key={product.id} className="shimmer-card flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#C9A227]/60 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20 sm:p-4">
            <div className="relative">
              <Link href={`/shop/${product.id}`}>
                <img src={product.image} alt={product.name} className="h-40 w-full rounded-2xl object-contain bg-[#FBF3EA] sm:h-48" />
              </Link>
              <WishlistButton product={product} />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">{product.category}</p>
            <Link href={`/shop/${product.id}`}>
              <h3 className="mt-1 text-sm font-bold uppercase leading-snug sm:text-base">{product.name}</h3>
            </Link>
            <p className="mt-2 text-lg font-bold">Rs. {product.price}</p>
            <div className="mt-auto pt-4">
              <AddToCart product={product} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<main className="w-full px-4 py-8 text-center">Loading shop...</main>}>
      <ShopContent />
    </Suspense>
  );
}