"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginMessage("Login is demo only. Real login will be added in Phase 3.");
  }

  function openLogin() {
    setMenuOpen(false);
    setLoginOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
    setShopOpen(false);
  }

  function menuLink(href: string) {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return active
      ? "relative flex items-center gap-3 rounded-xl bg-[#EDE3D0] px-3 py-2.5 text-base font-semibold text-[#B45309] shadow-sm transition-all duration-300 active:scale-[0.98] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-full before:bg-[#B45309]"
      : "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-semibold text-charcoal transition-all duration-300 hover:bg-white active:scale-[0.98] active:bg-white";
  }

  function subLink(category: string) {
    return "block rounded-xl px-3 py-2 pl-14 text-sm font-semibold text-charcoal transition-all duration-300 hover:bg-white hover:text-[#B45309] active:scale-[0.98]";
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6DFD5] bg-[#FBEEDC]">
        <div className="h-1 w-full bg-gradient-to-r from-[#8C6D1F] via-[#C9A227] to-[#E8C874]" />
        <div className="flex w-full flex-nowrap items-center justify-between gap-2 px-3 py-1 lg:px-12">
          <Link href="/" className="flex shrink-0 items-center gap-3 transition-transform duration-200 active:scale-95">
            <img src="/logo.jpg" alt="Rizora logo" className="h-20 w-20 shrink-0 object-contain lg:h-32 lg:w-32" />
            <span className="flex flex-col leading-none">
              <span className="bg-gradient-to-r from-[#8C6D1F] via-[#C9A227] to-[#E8C874] bg-clip-text font-serif text-2xl font-semibold tracking-widest text-transparent lg:text-4xl">RIZORA</span>
              <span className="mt-1 text-[8px] font-semibold tracking-[0.2em] text-[#B9975B] lg:text-[10px]">WALL AND HOME DECOR</span>
            </span>
          </Link>
          <nav className="mx-auto hidden w-fit items-center gap-6 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-widest text-charcoal shadow-sm lg:flex">
            <Link href="/" className="transition-colors duration-200 hover:text-gold">HOME</Link>
            <Link href="/shop" className="transition-colors duration-200 hover:text-gold">SHOP</Link>
            <Link href="/collections" className="transition-colors duration-200 hover:text-gold">COLLECTIONS</Link>
            <Link href="/artisan" className="transition-colors duration-200 hover:text-gold">ARTISAN</Link>
            <Link href="/journal" className="transition-colors duration-200 hover:text-gold">JOURNAL</Link>
          </nav>
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link href="/shop" className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </Link>
            <Link href="/wishlist" className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Open wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 21s-7.5-4.7-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1 4.5 2.5l1 1.5 1-1.5C14 6 15.5 5 17.5 5 21 5 23 8.5 21.5 12c-2 4.3-9.5 9-9.5 9z" /></svg>
            </Link>
            <button onClick={() => setLoginOpen(true)} className="rounded-full bg-white px-5 py-3 text-xs font-semibold tracking-widest shadow-sm transition-all duration-200 hover:shadow-md hover:text-gold active:scale-95">SIGN IN</button>
            <Link href="/cart" className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Open cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M6 7h12l1.2 13.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 7z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" /></svg>
            </Link>
          </div>
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link href="/shop" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </Link>
            <Link href="/wishlist" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Open wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 21s-7.5-4.7-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1 4.5 2.5l1 1.5 1-1.5C14 6 15.5 5 17.5 5 21 5 23 8.5 21.5 12c-2 4.3-9.5 9-9.5 9z" /></svg>
            </Link>
            <Link href="/cart" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Open cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M6 7h12l1.2 13.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 7z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" /></svg>
            </Link>
            <button onClick={() => setMenuOpen(true)} className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-full bg-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-90" aria-label="Open menu">
              <span className="h-0.5 w-5 bg-[#B45309] transition-all duration-300" />
              <span className="h-0.5 w-5 bg-[#B45309] transition-all duration-300" />
              <span className="h-0.5 w-5 bg-[#B45309] transition-all duration-300" />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-50 flex justify-end bg-black/50 transition-opacity duration-500 ease-out ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={closeMenu}>
        <div className={`flex h-full w-4/5 max-w-xs flex-col overflow-y-auto bg-[#FBEEDC] p-4 shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "translate-x-0" : "translate-x-full"}`} onClick={(e) => e.stopPropagation()}>
          <div className={`flex items-center justify-between transition-all duration-500 ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <div className="flex items-center gap-3">
              <img src="/logo.jpg" alt="Rizora logo" className="h-14 w-14 object-contain" />
              <span className="font-serif text-2xl tracking-[0.2em] text-charcoal">RIZORA</span>
            </div>
            <button onClick={closeMenu} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-sm transition-all duration-200 hover:rotate-90 hover:shadow-md active:scale-90" aria-label="Close menu">X</button>
          </div>
          <div className={`mt-4 flex items-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-500 delay-75 ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5 shrink-0"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="text" placeholder="Search Rizora..." className="w-full bg-transparent text-sm outline-none" />
          </div>
          <div className={`mt-5 flex items-center gap-3 transition-all duration-500 delay-100 ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <span className="h-px flex-1 bg-[#D9C7A8]" />
            <span className="text-xs font-semibold tracking-[0.3em] text-[#8C6D1F]">DISCOVER</span>
            <span className="h-px flex-1 bg-[#D9C7A8]" />
          </div>
          <nav className={`mt-3 flex flex-col gap-1.5 transition-all duration-500 delay-150 ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <Link href="/" onClick={closeMenu} className={menuLink("/")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></svg></span> Home <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
            <div>
              <button onClick={() => setShopOpen(!shopOpen)} className={menuLink("/shop") + " w-full text-left"}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M6 7h12l1.2 13.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 7z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" /></svg></span> Shop <span className={`ml-auto transition-transform duration-300 ${shopOpen ? "rotate-180" : ""}`}>∨</span>
              </button>
              <div className={`grid transition-all duration-300 ease-out ${shopOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="mt-1 flex flex-col gap-1">
                    <Link href="/shop?category=All" onClick={closeMenu} className={subLink("All")}>All Pieces</Link>
                    <Link href="/shop?category=Canvas" onClick={closeMenu} className={subLink("Canvas")}>Canvas</Link>
                    <Link href="/shop?category=Clocks" onClick={closeMenu} className={subLink("Clocks")}>Clocks</Link>
                    <Link href="/shop?category=Best Selling" onClick={closeMenu} className={subLink("Best Selling")}>Best Selling</Link>
                  </div>
                </div>
              </div>
            </div>
            <Link href="/collections" onClick={closeMenu} className={menuLink("/collections")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m3 17 5-4 4 3 4-3 5 4" /></svg></span> Collections <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
            <Link href="/artisan" onClick={closeMenu} className={menuLink("/artisan")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.3l5-.7L12 3z" /></svg></span> Artisan <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
            <Link href="/journal" onClick={closeMenu} className={menuLink("/journal")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" /><path d="M19 19H6a2 2 0 0 0-2 2" /></svg></span> Journal <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
            <Link href="/book" onClick={closeMenu} className={menuLink("/book")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg></span> Book an Experience <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
            <Link href="/wishlist" onClick={closeMenu} className={menuLink("/wishlist")}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-white"><svg viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 21s-7.5-4.7-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1 4.5 2.5l1 1.5 1-1.5C14 6 15.5 5 17.5 5 21 5 23 8.5 21.5 12c-2 4.3-9.5 9-9.5 9z" /></svg></span> Wishlist <span className="ml-auto text-[#B9975B]">›</span>
            </Link>
          </nav>
          <Link href="/shop" onClick={closeMenu} className={`relative mt-5 block overflow-hidden rounded-3xl shadow-sm transition-all duration-500 delay-200 hover:shadow-lg active:scale-[0.98] ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <img src="/products/midnight-river-clock.jpg" alt="The Rizora Edit" className="h-40 w-full object-cover" />
            <span className="absolute inset-0 bg-black/50" />
            <span className="absolute inset-0 flex flex-col justify-end p-5">
              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#E8C874]">THE RIZORA EDIT</span>
              <span className="mt-1 font-serif text-2xl leading-tight text-white">Crafted with<br />intention.</span>
              <span className="mt-1 text-xs text-white/80">Discover the art of handcrafted living.</span>
              <span className="mt-2 text-xs font-semibold tracking-widest text-white">EXPLORE →</span>
            </span>
          </Link>
          <div className={`mt-5 transition-all duration-500 delay-300 ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
            <Link href="/book" onClick={closeMenu} className="block w-full rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:shadow-lg hover:bg-[#C9A227] active:scale-[0.98]">BOOK AN EXPERIENCE</Link>
            <button onClick={openLogin} className="mt-2 block w-full rounded-full border-2 border-gold bg-white px-6 py-3 text-center text-sm font-semibold tracking-widest text-[#8C6D1F] transition-all duration-200 hover:bg-[#F3E8D3] active:scale-[0.98]">SIGN IN / LOGIN</button>
          </div>
        </div>
      </div>

      {loginOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 transition-opacity duration-300">
          <div className="h-full w-full max-w-sm bg-cream p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl">Login</h2>
              <button onClick={() => setLoginOpen(false)} className="text-xl transition-transform duration-200 hover:rotate-90 active:scale-90">X</button>
            </div>
            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <input required type="email" placeholder="Email" className="w-full border border-[#E6DFD5] bg-white p-3" />
              <input required type="password" placeholder="Password" className="w-full border border-[#E6DFD5] bg-white p-3" />
              <button type="submit" className="w-full bg-charcoal px-8 py-3 text-white transition-all duration-200 active:scale-[0.98]">Login</button>
            </form>
            {loginMessage && <p className="mt-4 text-sm text-gray-600">{loginMessage}</p>}
            <p className="mt-4 text-sm text-gray-500">Demo only. No account is created yet.</p>
          </div>
        </div>
      )}
    </>
  );
}