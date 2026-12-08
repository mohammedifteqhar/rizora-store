"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { supabase } from "@/lib/supabase";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paymentId, setPaymentId] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function handlePay() {
    if (!name || !phone || !address) {
      alert("Please fill your name, phone and address.");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    setLoading(true);
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay could not load. Please check your internet and try again.");
      setLoading(false);
      return;
    }
    const res = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: total }),
    });
    const data = await res.json();
    if (!data.id) {
      alert("Could not create order. Please try again.");
      setLoading(false);
      return;
    }
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: total * 100,
      currency: "INR",
      name: "Rizora Store",
      description: "Rizora Wall and Home Decor",
      order_id: data.id,
      handler: async function (response: any) {
        const { error } = await supabase.from("orders").insert({
          customer_name: name,
          customer_phone: phone,
          customer_email: email,
          address: address,
          items: cart.map((item) => ({ id: item.id, name: item.name, price: item.price, qty: item.qty })),
          total_amount: total,
          payment_id: response.razorpay_payment_id,
          payment_status: "paid",
          order_status: "placed",
        });
        if (error) console.error(error);
        setPaymentId(response.razorpay_payment_id);
        setPaid(true);
        clearCart();
        setLoading(false);
      },
      prefill: { name, email, contact: phone },
      theme: { color: "#C9A227" },
    };
    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", function () {
      alert("Payment failed. Please try again.");
      setLoading(false);
    });
    rzp.open();
    setLoading(false);
  }

  if (paid) {
    return (
      <main className="w-full px-4 py-16 text-center sm:px-6 lg:px-12">
        <h1 className="font-serif text-4xl text-gold">Thank you, {name}!</h1>
        <p className="mt-4 text-lg">Your payment was successful.</p>
        <p className="mt-2 text-sm text-gray-500">Payment ID: {paymentId}</p>
        <p className="mt-2 text-sm text-gray-500">We will deliver your order to {address} within 0-7 days.</p>
        <a href="/shop" className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-charcoal">CONTINUE SHOPPING</a>
      </main>
    );
  }

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-12">
      <h1 className="border-b-2 border-gold pb-4 text-center font-serif text-4xl">Checkout</h1>
      <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F]">Test Mode: use a test UPI / card, no real money will move.</p>
      {cart.length === 0 ? (
        <p className="mt-10 text-center">Your cart is empty. <a href="/shop" className="font-semibold text-gold">Go to Shop</a></p>
      ) : (
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
            <h2 className="font-serif text-2xl">Your Order</h2>
            {cart.map((item) => (
              <div key={item.id} className="mt-3 flex justify-between border-b border-gray-100 pb-3 text-sm">
                <span>{item.name} x {item.qty}</span>
                <span className="font-bold">Rs. {item.price * item.qty}</span>
              </div>
            ))}
            <p className="mt-4 flex justify-between text-lg font-bold"><span>Total</span><span>Rs. {total}</span></p>
          </div>
          <div className="mt-6 rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
            <h2 className="font-serif text-2xl">Delivery Details</h2>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-4 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone, e.g. 9741599214" className="mt-3 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email, optional" className="mt-3 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Full delivery address" rows={3} className="mt-3 w-full rounded-3xl border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <button onClick={handlePay} disabled={loading} className="touch-gold mt-6 w-full rounded-full bg-gold py-4 font-bold tracking-widest text-charcoal hover:bg-charcoal hover:text-white active:scale-95 disabled:opacity-50">
              {loading ? "Please wait..." : `PAY Rs. ${total} WITH RAZORPAY`}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">Test Mode: no real money will move. Delivery in 0-7 days.</p>
          </div>
        </div>
      )}
    </main>
  );
}