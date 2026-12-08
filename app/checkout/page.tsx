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
  const { items, total, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [house, setHouse] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paymentId, setPaymentId] = useState("");
  const [formError, setFormError] = useState("");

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

  function validateForm() {
    if (name.trim().length < 3) return "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(phone)) return "Please enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address. We will send your order confirmation to this email.";
    if (house.trim().length < 2) return "Please enter your house / flat number.";
    if (street.trim().length < 3) return "Please enter your street and area.";
    if (city.trim().length < 2) return "Please enter your city.";
    if (state.trim().length < 2) return "Please enter your state.";
    if (!/^\d{6}$/.test(pincode)) return "Please enter a valid 6-digit pincode.";
    return "";
  }

  async function handlePay() {
    const error = validateForm();
    if (error) {
      setFormError(error);
      return;
    }
    setFormError("");
    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    const fullAddress = `${house.trim()}, ${street.trim()}, ${city.trim()}, ${state.trim()} - ${pincode}`;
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
          customer_name: name.trim(),
          customer_phone: phone,
          customer_email: email.trim(),
          address: fullAddress,
          items: items.map((item) => ({ id: item.product.id, name: item.product.name, price: item.product.price, qty: item.qty })),
          total_amount: total,
          payment_id: response.razorpay_payment_id,
          payment_status: "paid",
          order_status: "placed",
        });
        if (error) console.error(error);
        await fetch("/api/send-order-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone,
            email: email.trim(),
            address: fullAddress,
            items: items.map((item) => ({ id: item.product.id, name: item.product.name, price: item.product.price, qty: item.qty })),
            total,
            paymentId: response.razorpay_payment_id,
          }),
        });
        setPaymentId(response.razorpay_payment_id);
        setPaid(true);
        clearCart();
        setLoading(false);
      },
      prefill: { name: name.trim(), email: email.trim(), contact: phone },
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
        <p className="mt-2 text-sm text-gray-500">We have sent your order confirmation to {email}.</p>
        <p className="mt-2 text-sm text-gray-500">We will deliver your order to {city}, {state} - {pincode} within 0-7 days.</p>
        <a href="/shop" className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-charcoal">CONTINUE SHOPPING</a>
      </main>
    );
  }

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-12">
      <h1 className="border-b-2 border-gold pb-4 text-center font-serif text-4xl">Checkout</h1>
      <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F]">Test Mode: use a test UPI / card, no real money will move.</p>
      {items.length === 0 ? (
        <p className="mt-10 text-center">Your cart is empty. <a href="/shop" className="font-semibold text-gold">Go to Shop</a></p>
      ) : (
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
            <h2 className="font-serif text-2xl">Your Order</h2>
            {items.map((item) => (
              <div key={item.product.id} className="mt-3 flex justify-between border-b border-gray-100 pb-3 text-sm">
                <span>{item.product.name} x {item.qty}</span>
                <span className="font-bold">Rs. {item.product.price * item.qty}</span>
              </div>
            ))}
            <p className="mt-4 flex justify-between text-lg font-bold"><span>Total</span><span>Rs. {total}</span></p>
          </div>

          <div className="mt-6 rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
            <h2 className="font-serif text-2xl">Delivery Details</h2>

            <label className="mt-4 block text-sm font-semibold">Full Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />

            <label className="mt-4 block text-sm font-semibold">Mobile Number *</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit mobile number" inputMode="numeric" maxLength={10} className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <p className="mt-1 text-xs text-gray-500">{phone.length}/10 digits</p>

            <label className="mt-4 block text-sm font-semibold">Email Address *</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" type="email" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <p className="mt-1 text-xs text-gray-500">Required. We will send your order confirmation to this email.</p>

            <label className="mt-4 block text-sm font-semibold">Delivery Address *</label>
            <input value={house} onChange={(e) => setHouse(e.target.value)} placeholder="House / Flat No., Building Name" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
            <input value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Street, Area, Landmark" className="mt-3 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold">City *</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold">State *</label>
                <input value={state} onChange={(e) => setState(e.target.value)} placeholder="State" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
              </div>
            </div>

            <label className="mt-4 block text-sm font-semibold">Pincode *</label>
            <input value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit pincode" inputMode="numeric" maxLength={6} className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />

            {formError && <p className="mt-4 rounded-full bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">{formError}</p>}

            <button onClick={handlePay} disabled={loading} className="touch-gold mt-6 w-full rounded-full bg-gold py-4 font-bold tracking-widest text-charcoal hover:bg-charcoal hover:text-white active:scale-95 disabled:opacity-50">
              {loading ? "Please wait..." : `PAY Rs. ${total} WITH RAZORPAY`}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">Test Mode: no real money will move. Delivery in 0-7 days. Your email is required for order confirmation and delivery.</p>
            <p className="mt-2 text-center text-xs text-gray-500">You can cancel free of charge before shipping, with a full refund in 3 to 5 business days. <a href="/track-order" className="font-semibold text-gold underline">Track / Cancel Order</a></p>
          </div>
        </div>
      )}
    </main>
  );
}