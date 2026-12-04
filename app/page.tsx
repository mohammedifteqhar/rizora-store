"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { products } from "@/lib/products";
import AddToCart from "@/components/AddToCart";

export default function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <main className="w-full overflow-x-hidden bg-cream text-charcoal">
      <section className="relative overflow-hidden border-b-4 border-[#C9A227] bg-black sm:min-h-[70vh]">
        <video ref={videoRef} autoPlay muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute right-4 top-4 z-20 flex flex-col gap-3 lg:hidden">
          <Link href="/shop" aria-label="Search" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C9A227] bg-white/95 shadow-lg transition-all duration-200 active:scale-90">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C9A227] bg-white/95 shadow-lg transition-all duration-200 active:scale-90">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><path d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.6 5 6 5c2 0 3.4 1.1 4.2 2.3L12 9l1.8-1.7C14.6 6.1 16 5 18 5c3.4 0 5.3 3.6 3.7 6.8C19.5 16.1 12 21 12 21z" /></svg>
          </Link>
          <Link href="/cart" aria-label="Cart" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C9A227] bg-white/95 shadow-lg transition-all duration-200 active:scale-90">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7a3 3 0 016 0" /></svg>
          </Link>
        </div>
        <div className="relative flex flex-col items-start justify-center px-6 py-16 text-left sm:absolute sm:inset-0 sm:px-12">
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] text-[#E8C874] sm:text-xs">RIZORA LUXURY WALL DECOR <span className="h-px w-12 bg-[#E8C874]" /></p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-6xl">An Artful Touch<br />to Everyday <span className="italic text-[#E8C874]">Living.</span></h1>
          <p className="mt-4 max-w-md text-sm text-white/90 sm:text-base">Discover handcrafted decor that brings timeless beauty to your space.</p>
          <Link href="/shop" className="mt-6 rounded-full bg-gold px-8 py-3 text-sm font-semibold tracking-widest text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C9A227] hover:shadow-lg hover:shadow-gold/40">EXPLORE COLLECTION →</Link>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:px-6 lg:px-12">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#C9A227] sm:w-16" />
          <p className="text-center font-serif text-xs font-semibold tracking-[0.35em] text-[#8C6D1F] sm:text-sm">CURATED FOR YOUR HOME</p>
          <span className="h-px w-10 bg-[#C9A227] sm:w-16" />
        </div>
        <h2 className="mt-6 text-center font-serif text-4xl">Shop by <span className="italic text-gold">Category</span></h2>
        <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F] sm:text-lg">Hand-finished pieces, crafted for every wall and every room.</p>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
          <Link href="/shop?category=Canvas" className="group relative block h-56 w-full overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20 sm:h-80">
            <img src="/products/sapphire-drift-resin-canvas.jpg" alt="Canvas" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute bottom-0 left-0 right-0 bg-white/95 py-3 text-center text-xs font-bold tracking-widest sm:text-sm">CANVAS</span>
          </Link>
          <Link href="/shop?category=Clocks" className="group relative block h-56 w-full overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20 sm:h-80">
            <img src="/products/midnight-river-clock.jpg" alt="Clocks" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute bottom-0 left-0 right-0 bg-white/95 py-3 text-center text-xs font-bold tracking-widest sm:text-sm">CLOCKS</span>
          </Link>
          <Link href="/shop?category=All" className="group relative block h-56 w-full overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20 sm:h-80">
            <img src="/products/triple-rush-resin-canvas.jpg" alt="All Pieces" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute bottom-0 left-0 right-0 bg-white/95 py-3 text-center text-xs font-bold tracking-widest sm:text-sm">ALL PIECES</span>
          </Link>
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/shop" className="rounded-full border-2 border-gold bg-white px-8 py-3 font-semibold tracking-widest text-[#8C6D1F] shadow-sm transition-all duration-200 hover:bg-gold hover:text-charcoal">VIEW ALL PIECES</Link>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:px-6 lg:px-12">
        <h2 className="text-center font-serif text-4xl">Why <span className="text-gold">Rizora</span></h2>
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-gold/20">
            <h3 className="font-serif text-xl">Hand-finished</h3>
            <p className="mt-2 text-sm text-gray-600">Every piece is finished by hand, checked before packing.</p>
          </div>
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-gold/20">
            <h3 className="font-serif text-xl">Free delivery over Rs. 999</h3>
            <p className="mt-2 text-sm text-gray-600">Free delivery in Bengaluru on orders over Rs. 999.</p>
          </div>
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-gold/20">
            <h3 className="font-serif text-xl">Free consultation</h3>
            <p className="mt-2 text-sm text-gray-600">Book a free consultation and we will help you choose the right piece for your wall.</p>
          </div>
        </div>
      </section>
    </main>
  );
}