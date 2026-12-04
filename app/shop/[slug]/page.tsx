import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import WishlistButton from "@/components/WishlistButton";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();

  const related = products.filter((item) => item.id !== product.id && item.category === product.category).concat(products.filter((item) => item.id !== product.id && item.category !== product.category)).slice(0, 2);

  return (
    <main className="w-full px-4 pb-40 sm:px-6 lg:px-12 lg:pb-12">
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="relative">
          <img src={product.image} alt={product.name} className="mx-auto mt-8 h-64 w-full max-w-xl rounded-3xl border-2 border-[#C9A227]/60 object-contain bg-[#FBF3EA] sm:h-80" />
          <WishlistButton product={product} />
          <div className="mt-4 flex justify-center gap-3">
            <img src={product.image} alt={product.name} className="h-20 w-20 rounded-2xl border-2 border-gold object-contain bg-[#FBF3EA]" />
            <img src={product.image} alt={product.name} className="h-20 w-20 rounded-2xl border border-[#E6DFD5] object-contain bg-[#FBF3EA]" />
            <img src={product.image} alt={product.name} className="h-20 w-20 rounded-2xl border border-[#E6DFD5] object-contain bg-[#FBF3EA]" />
          </div>
        </div>
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">{product.category}</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold text-gold">Rs. {product.price}</p>
          <p className="mt-1 text-sm text-gray-500">Inclusive of all taxes</p>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">{product.description}</p>
          <div className="mt-6 rounded-2xl border border-[#E6DFD5] bg-white p-4">
            <p className="text-sm font-semibold">In stock</p>
            <p className="mt-1 text-sm text-gray-600">Hand-finished, checked before packing.</p>
          </div>
          <div className="mt-6">
            <AddToCart product={product} />
          </div>
          <Link href="/checkout" className="mt-3 block w-full rounded-full bg-charcoal px-8 py-3 text-center text-sm font-semibold tracking-widest text-white transition-all duration-200 hover:bg-black active:scale-[0.98]">BUY NOW</Link>
          <p className="mt-3 text-center text-xs text-gray-500">Demo only. No payment is taken yet.</p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl">About this piece</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-5 text-center shadow-sm">
            <h3 className="font-serif text-lg">01 Crafted With Care</h3>
            <p className="mt-2 text-sm text-gray-600">Made by hand, finished with care.</p>
          </div>
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-5 text-center shadow-sm">
            <h3 className="font-serif text-lg">02 Small Batch</h3>
            <p className="mt-2 text-sm text-gray-600">Made in small batches, not mass produced.</p>
          </div>
          <div className="rounded-3xl border border-[#E6DFD5] bg-white p-5 text-center shadow-sm">
            <h3 className="font-serif text-lg">03 Checked Before Packing</h3>
            <p className="mt-2 text-sm text-gray-600">Every piece is checked before it is packed.</p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl">You Might Also Like</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {related.map((item) => (
            <div key={item.id} className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#C9A227]/60 bg-white p-3 shadow-sm sm:p-4">
              <div className="relative">
                <Link href={`/shop/${item.id}`}>
                  <img src={item.image} alt={item.name} className="h-40 w-full rounded-2xl object-contain bg-[#FBF3EA] sm:h-48" />
                </Link>
                <WishlistButton product={item} />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">{item.category}</p>
              <Link href={`/shop/${item.id}`}>
                <h3 className="mt-1 text-sm font-bold uppercase leading-snug sm:text-base">{item.name}</h3>
              </Link>
              <p className="mt-2 text-lg font-bold">Rs. {item.price}</p>
              <div className="mt-auto pt-4">
                <AddToCart product={item} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between gap-3 border-t-2 border-gold bg-white px-4 py-3 shadow-lg lg:hidden">
        <div>
          <p className="text-xs text-gray-500">{product.name}</p>
          <p className="text-lg font-bold">Rs. {product.price}</p>
        </div>
        <div className="w-56">
          <AddToCart product={product} />
        </div>
      </div>
    </main>
  );
}