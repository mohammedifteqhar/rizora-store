import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-gold bg-[#FBF3EA] px-4 py-12 sm:px-6 lg:px-12">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-widest text-charcoal">RIZORA</h3>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.3em] text-[#B9975B]">WALL AND HOME DECOR</p>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">Rizora is a wall and home decor studio. We make hand-finished resin canvas and wall clocks that bring warmth, art and timeless beauty to everyday living spaces.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-widest text-charcoal">WHY RIZORA</h3>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">Hand-finished with care. Every piece is made by hand, checked before packing, and made to last.</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">Made for your home. Designed for real walls and real rooms, not just for display.</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">Crafted with intention. Every design is made to bring art into everyday living.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-widest text-charcoal">EXPLORE</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li><Link href="/shop?category=All" className="transition-colors hover:text-gold">Shop All Pieces</Link></li>
            <li><Link href="/shop?category=Canvas" className="transition-colors hover:text-gold">Canvas</Link></li>
            <li><Link href="/shop?category=Clocks" className="transition-colors hover:text-gold">Clocks</Link></li>
            <li><Link href="/shop?category=Best Selling" className="transition-colors hover:text-gold">Best Selling</Link></li>
            <li><Link href="/collections" className="transition-colors hover:text-gold">Collections</Link></li>
            <li><Link href="/artisan" className="transition-colors hover:text-gold">Artisan</Link></li>
            <li><Link href="/journal" className="transition-colors hover:text-gold">Journal</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-widest text-charcoal">CONTACT</h3>
          <p className="mt-4 text-sm font-semibold text-charcoal">Khalid Ahmed</p>
          <ul className="mt-2 space-y-2 text-sm text-gray-600">
            <li><a href="tel:+916362520373" className="transition-colors hover:text-gold">+91 63625 20373</a></li>
            <li><a href="https://wa.me/916362520373" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">WhatsApp: +91 63625 20373</a></li>
            <li><a href="https://www.instagram.com/rizora_decor.boutique" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Instagram: @rizora_decor.boutique</a></li>
            <li>Kolar Gold Fields, K.G.F. taluk, Kolar district, Karnataka</li>
          </ul>
          <h3 className="mt-6 text-sm font-bold tracking-widest text-charcoal">HELP AND POLICIES</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li><Link href="/book" className="transition-colors hover:text-gold">Book an Experience</Link></li>
            <li><Link href="/shop" className="transition-colors hover:text-gold">Shipping Policy</Link></li>
            <li><Link href="/shop" className="transition-colors hover:text-gold">Returns and Refunds</Link></li>
            <li><Link href="/track-order" className="transition-colors hover:text-gold">Track / Cancel Order</Link></li>
            <li><Link href="/shop" className="transition-colors hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/shop" className="transition-colors hover:text-gold">Terms and Conditions</Link></li>
            <li><Link href="/shop" className="transition-colors hover:text-gold">Care Guide</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center gap-3 border-t border-[#E6DFD5] pt-6">
        <Link href="/book" className="rounded-full bg-gold px-8 py-3 text-sm font-semibold tracking-widest text-charcoal transition-all duration-200 hover:bg-[#C9A227] active:scale-95">BOOK A FREE CONSULTATION</Link>
        <p className="text-center text-xs text-gray-500">© 2026 Rizora Wall Decor. All rights reserved.</p>
      </div>
    </footer>
  );
}