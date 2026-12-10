import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-gold bg-[#FBF3EA] px-4 py-12 sm:px-6 lg:px-12">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-widest text-charcoal">RIZORAA</h3>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.3em] text-[#B9975B]">WALL AND HOME DECOR</p>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">Rizoraa is a wall and home decor studio. We make hand-finished resin canvas and wall clocks that bring warmth, art and timeless beauty to everyday living spaces.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-widest text-charcoal">WHY RIZORAA</h3>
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
            <li className="flex items-center gap-2">
              <a href="tel:+916362520373" className="transition-colors hover:text-gold">+91 63625 20373</a>
              <a href="https://wa.me/916362520373" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Khalid Ahmed" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A227] bg-white shadow-sm transition-all duration-200 hover:bg-[#C9A227]/10 active:scale-90">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#8C6D1F"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm font-semibold text-charcoal">Syed Shuaib Ali</p>
          <ul className="mt-2 space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <a href="tel:+918019919514" className="transition-colors hover:text-gold">+91 80199 19514</a>
              <a href="https://wa.me/918019919514" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Syed Shuaib Ali" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A227] bg-white shadow-sm transition-all duration-200 hover:bg-[#C9A227]/10 active:scale-90">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#8C6D1F"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
            </li>
            <li className="flex items-center gap-2 pt-1">
              <a href="https://www.instagram.com/rizora_decor.boutique" target="_blank" rel="noopener noreferrer" aria-label="Instagram Rizoraa" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A227] bg-white shadow-sm transition-all duration-200 hover:bg-[#C9A227]/10 active:scale-90">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8C6D1F" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#8C6D1F" stroke="none" /></svg>
              </a>
              <a href="https://www.instagram.com/rizora_decor.boutique" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">@rizora_decor.boutique</a>
            </li>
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
        <p className="text-center text-xs text-gray-500">© 2026 Rizoraa Wall Decor. All rights reserved.</p>
        <div className="text-center text-xs leading-relaxed text-gray-500">
          <p>RIZORA HOME AND WALL DECOR | Proprietor: KHALID N</p>
          <p>GSTIN: 29JJTPK1157B1ZW</p>
          <p>Station Road, 4th Block, KGF, Robertsonpet, Kolar, Karnataka 563122</p>
        </div>
      </div>
    </footer>
  );
}