"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const play = (freq: number, delay: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.4);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.4);
      };
      play(523.25, 0);
      play(783.99, 0.12);
    } catch {}
    try { navigator.vibrate(50); } catch {}
  };

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    playChime();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full border-2 border-[#C9A227]/60 bg-white">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="touch-gold flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-[#8C6D1F]">-</button>
          <span className="w-8 text-center text-sm font-bold">{qty}</span>
          <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="touch-gold flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-[#8C6D1F]">+</button>
        </div>
        <span className="text-xs text-gray-500">Qty</span>
      </div>
      <button
        onClick={handleAdd}
        className={`touch-gold w-full rounded-full px-6 py-3 text-sm font-semibold tracking-widest transition-all duration-300 active:scale-95 ${added ? "bg-[#8C6D1F] text-white" : "bg-gold text-charcoal hover:bg-charcoal hover:text-white"}`}
      >
        {added ? `Added ${qty} to Cart ✓` : "ADD TO CART"}
      </button>
    </div>
  );
}