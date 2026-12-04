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
          <Link href="/shop?category=Canvas" className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20">
            <div className="flex aspect-square items-center justify-center bg-[#F3E8D3] p-2">
              <img src="/products/sapphire-drift-resin-canvas.jpg" alt="Canvas" className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <span className="px-2 py-4 text-center text-xs font-bold tracking-widest sm:text-sm">CANVAS</span>
          </Link>
          <Link href="/shop?category=Clocks" className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20">
            <div className="flex aspect-square items-center justify-center bg-[#F3E8D3] p-2">
              <img src="/products/midnight-river-clock.jpg" alt="Clocks" className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <span className="px-2 py-4 text-center text-xs font-bold tracking-widest sm:text-sm">CLOCKS</span>
          </Link>
          <Link href="/shop?category=All" className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-lg hover:shadow-gold/20">
            <div className="flex aspect-square items-center justify-center bg-[#F3E8D3] p-2">
              <img src="/products/triple-rush-resin-canvas.jpg" alt="All Pieces" className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <span className="px-2 py-4 text-center text-xs font-bold tracking-widest sm:text-sm">ALL PIECES</span>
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