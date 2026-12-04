"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.qty, 0);

  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
  }, [pathname]);

  const menuLink = (href: string, label: string, icon: string) => {
    const active = pathname === href;
    return (
      <Link href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-semibold transition-all duration-200 active:scale-[0.98] ${active ? "border-l-4 border-[#C9A227] bg-[#F3E8D3] text-[#8C6D1F]" : "text-charcoal hover:bg-[#F3E8D3]"}`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/60 bg-white text-lg text-[#8C6D1F]">{icon}</span>
        <span className="flex-1">{label}</span>
        <span className="text-[#C9A227]">›</span>
      </Link>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b-2 border-[#C9A227]/40 bg-[#FBEEDC]">
        <div className="flex items-center justify-between px-3 py-1 lg:px-12 lg:py-2">
          <Link href="/" className="flex items-center gap-2 lg:gap-3">
            <img src="/logo.jpg" alt="Rizora" className="h-12 w-12 rounded-full object-cover lg:h-32 lg:w-32" />
            <span className="flex flex-col">
              <span className="bg-gradient-to-r from-[#8C6D1F] via-[#C9A227] to-[#8C6D1F] bg-clip-text font-serif text-xl font-bold tracking-[0.15em] text-transparent lg:text-4xl">RIZORA</span>
              <span className="text-[8px] font-semibold tracking-[0.2em] text-[#8C6D1F] lg:text-[10px]">WALL AND HOME DECOR</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm lg:flex">
            <Link href="/shop" className="rounded-full px-4 py-2 text-sm font-semibold tracking-widest text-charcoal transition-all hover:bg-[#FBEEDC] hover:text-[#8C6D1F]">SHOP</Link>
            <Link href="/collections" className="rounded-full px-4 py-2 text-sm font-semibold tracking-widest text-charcoal transition-all hover:bg-[#FBEEDC] hover:text-[#8C6D1F]">COLLECTIONS</Link>
            <Link href="/artisan" className="rounded-full px-4 py-2 text-sm font-semibold tracking-widest text-charcoal transition-all hover:bg-[#FBEEDC] hover:text-[#8C6D1F]">ARTISAN</Link>
            <Link href="/journal" className="rounded-full px-4 py-2 text-sm font-semibold tracking-widest text-charcoal transition-all hover:bg-[#FBEEDC] hover:text-[#8C6D1F]">JOURNAL</Link>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="hidden h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90 lg:flex">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            </button>
            <Link href="/wishlist" aria-label="Wishlist" className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90 lg:h-11 lg:w-11">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><path d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.6 5 6 5c2 0 3.4 1.1 4.2 2.3L12 9l1.8-1.7C14.6 6.1 16 5 18 5c3.4 0 5.3 3.6 3.7 6.8C19.5 16.1 12 21 12 21z" /></svg>
            </Link>
            <Link href="/cart" aria-label="Cart" className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90 lg:h-11 lg:w-11">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.5"><path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7a3 3 0 016 0" /></svg>
              {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A227] text-[10px] font-bold text-white">{cartCount}</span>}
            </Link>
            <Link href="/book" className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:bg-[#C9A227] hover:shadow-md active:scale-95 lg:block">BOOK</Link>
            <Link href="/login" className="hidden rounded-full border-2 border-gold bg-white px-5 py-2 text-sm font-semibold tracking-widest text-[#8C6D1F] transition-all duration-200 hover:bg-[#FBEEDC] active:scale-95 lg:block">SIGN IN</Link>
            <button onClick={() => setMenuOpen(true)} aria-label="Menu" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90 lg:hidden">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="hidden border-t border-[#C9A227]/30 bg-[#FBEEDC] px-12 py-3 lg:block">
            <input type="text" placeholder="Search Rizora..." className="w-full rounded-full border border-[#C9A227]/60 bg-white px-5 py-2.5 text-sm outline-none focus:border-[#C9A227]" />
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50 transition-opacity duration-500" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-full max-w-xs flex-col overflow-y-auto bg-[#FBEEDC] p-4 shadow-2xl transition-transform duration-500" style={{ animation: "slideIn 500ms cubic-bezier(0.22,1,0.36,1)" }}>
            <div className="flex items-center justify-between" style={{ animation: "fadeSlide 500ms ease 75ms both" }}>
              <Link href="/" className="flex items-center gap-2">
                <img src="/logo.jpg" alt="Rizora" className="h-14 w-14 rounded-full object-cover" />
                <span className="font-serif text-xl font-bold tracking-[0.15em] text-[#8C6D1F]">RIZORA</span>
              </Link>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:rotate-90 active:scale-90">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <div className="mt-5" style={{ animation: "fadeSlide 500ms ease 120ms both" }}>
              <input type="text" placeholder="Search Rizora..." className="w-full rounded-full border border-[#C9A227]/60 bg-white px-5 py-3 text-sm outline-none focus:border-[#C9A227]" />
            </div>

            <div className="mt-6 flex items-center gap-3" style={{ animation: "fadeSlide 500ms ease 160ms both" }}>
              <span className="h-px flex-1 bg-[#C9A227]/50" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-[#8C6D1F]">DISCOVER</span>
              <span className="h-px flex-1 bg-[#C9A227]/50" />
            </div>

            <nav className="mt-4 flex flex-col gap-1" style={{ animation: "fadeSlide 500ms ease 200ms both" }}>
              <button onClick={() => setShopOpen(!shopOpen)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-semibold transition-all duration-200 active:scale-[0.98] ${pathname.startsWith("/shop") ? "border-l-4 border-[#C9A227] bg-[#F3E8D3] text-[#8C6D1F]" : "text-charcoal hover:bg-[#F3E8D3]"}`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/60 bg-white text-lg text-[#8C6D1F]">🛍</span>
                <span className="flex-1 text-left">Shop</span>
                <span className={`text-[#C9A227] transition-transform duration-300 ${shopOpen ? "rotate-180" : ""}`}>⌄</span>
              </button>
              {shopOpen && (
                <div className="ml-12 flex flex-col gap-1 overflow-hidden">
                  <Link href="/shop?category=All" className="rounded-lg px-3 py-2 text-sm font-semibold text-charcoal hover:bg-[#F3E8D3]">All Pieces</Link>
                  <Link href="/shop?category=Canvas" className="rounded-lg px-3 py-2 text-sm font-semibold text-charcoal hover:bg-[#F3E8D3]">Canvas</Link>
                  <Link href="/shop?category=Clocks" className="rounded-lg px-3 py-2 text-sm font-semibold text-charcoal hover:bg-[#F3E8D3]">Clocks</Link>
                  <Link href="/shop?category=Best Selling" className="rounded-lg px-3 py-2 text-sm font-semibold text-charcoal hover:bg-[#F3E8D3]">Best Selling</Link>
                </div>
              )}
              {menuLink("/collections", "Collections", "✦")}
              {menuLink("/artisan", "Artisan", "✋")}
              {menuLink("/journal", "Journal", "✎")}
              {menuLink("/wishlist", "Wishlist", "♥")}
              {menuLink("/cart", "Cart", "🛒")}
            </nav>

            <Link href="/shop?category=Best Selling" className="mt-6 overflow-hidden rounded-2xl border-2 border-[#C9A227]/60 bg-white shadow-sm" style={{ animation: "fadeSlide 500ms ease 260ms both" }}>
              <img src="/products/midnight-river-clock.jpg" alt="The Rizora Edit" className="h-32 w-full object-cover" />
              <div className="p-4">
                <p className="text-[10px] font-bold tracking-[0.3em] text-[#8C6D1F]">THE RIZORA EDIT</p>
                <p className="mt-1 font-serif text-lg">Crafted with intention</p>
              </div>
            </Link>

            <div className="mt-auto flex flex-col gap-3 pt-6" style={{ animation: "fadeSlide 500ms ease 300ms both" }}>
              <Link href="/book" className="rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:bg-[#C9A227] active:scale-[0.98]">BOOK AN EXPERIENCE</Link>
              <Link href="/login" className="rounded-full border-2 border-gold bg-white px-6 py-3 text-center text-sm font-semibold tracking-widest text-[#8C6D1F] transition-all duration-200 hover:bg-[#FBEEDC] active:scale-[0.98]">SIGN IN / LOGIN</Link>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } } @keyframes fadeSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </>
  );
}