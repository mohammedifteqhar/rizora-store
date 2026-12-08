"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

type OrderItem = { id: string; name: string; price: number; qty: number };
type Order = {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  address: string;
  items: OrderItem[];
  total_amount: number;
  payment_id: string;
  payment_status: string;
  order_status: string;
  created_at: string;
};

const CANCEL_REASONS = [
  "Changed my mind",
  "Ordered by mistake",
  "Found it cheaper elsewhere",
  "Delivery is taking too long",
  "Other reason",
];

export default function TrackOrderPage() {
  const [phone, setPhone] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState(CANCEL_REASONS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleFind() {
    setMessage("");
    setError("");
    setOrder(null);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (paymentId.trim().length < 5) {
      setError("Please enter your Payment ID. You will find it on the Thank You page and in your order confirmation.");
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("payment_id", paymentId.trim())
      .eq("customer_phone", phone)
      .limit(1);
    setLoading(false);
    if (error || !data || data.length === 0) {
      setError("No order found with this Payment ID and phone number. Please check both and try again.");
      return;
    }
    setOrder(data[0] as Order);
  }

  async function handleCancel() {
    if (!order) return;
    if (!window.confirm("Are you sure you want to cancel this order? Your full amount will be refunded to your original UPI / card in 3 to 5 business days.")) return;
    setCancelling(true);
    setError("");
    setMessage("");
    const res = await fetch("/api/cancel-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentId: order.payment_id, phone: order.customer_phone, reason }),
    });
    const data = await res.json();
    setCancelling(false);
    if (!res.ok) {
      setError(data.error || "Could not cancel this order. Please try again.");
      return;
    }
    setMessage(data.message || "Order cancelled. Your refund will come back in 3 to 5 business days.");
    setOrder({ ...order, order_status: "cancelled", payment_status: "refunded" });
  }

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-12">
      <h1 className="border-b-2 border-gold pb-4 text-center font-serif text-4xl">Track / Cancel Order</h1>
      <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F]">Enter the phone number and Payment ID from your order to see its status, or cancel it before it ships.</p>

      <div className="mx-auto mt-8 max-w-2xl rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
        <label className="block text-sm font-semibold">Mobile Number *</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit mobile number" inputMode="numeric" maxLength={10} className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
        <label className="mt-4 block text-sm font-semibold">Payment ID *</label>
        <input value={paymentId} onChange={(e) => setPaymentId(e.target.value)} placeholder="e.g. pay_xxxxxxxxxxxxxx" className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
        <button onClick={handleFind} disabled={loading} className="touch-gold mt-6 w-full rounded-full bg-gold py-4 font-bold tracking-widest text-charcoal hover:bg-charcoal hover:text-white active:scale-95 disabled:opacity-50">
          {loading ? "Finding your order..." : "FIND MY ORDER"}
        </button>
        {error && <p className="mt-4 rounded-full bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">{error}</p>}
        {message && <p className="mt-4 rounded-full bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700">{message}</p>}
      </div>

      {order && (
        <div className="mx-auto mt-6 max-w-2xl rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
          <h2 className="font-serif text-2xl">Your Order</h2>
          <p className="mt-3 text-sm"><span className="font-semibold">Name:</span> {order.customer_name}</p>
          <p className="mt-1 text-sm"><span className="font-semibold">Payment ID:</span> {order.payment_id}</p>
          <p className="mt-1 text-sm"><span className="font-semibold">Order status:</span> <span className="font-bold capitalize text-[#8C6D1F]">{order.order_status}</span></p>
          <p className="mt-1 text-sm"><span className="font-semibold">Payment:</span> <span className="font-bold capitalize">{order.payment_status}</span></p>
          <p className="mt-1 text-sm"><span className="font-semibold">Delivery to:</span> {order.address}</p>
          {order.items.map((item) => (
            <div key={item.id} className="mt-3 flex justify-between border-b border-gray-100 pb-3 text-sm">
              <span>{item.name} x {item.qty}</span>
              <span className="font-bold">Rs. {item.price * item.qty}</span>
            </div>
          ))}
          <p className="mt-4 flex justify-between text-lg font-bold"><span>Total</span><span>Rs. {order.total_amount}</span></p>

          {order.order_status === "placed" && (
            <div className="mt-6 rounded-3xl bg-[#FBF3EA] p-4">
              <h3 className="font-serif text-xl">Cancel this order?</h3>
              <p className="mt-2 text-sm text-gray-600">You can cancel free of charge, before it ships. Your full amount will be refunded to your original UPI / card in 3 to 5 business days.</p>
              <label className="mt-4 block text-sm font-semibold">Reason for cancellation</label>
              <select value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 bg-white px-4 py-3 outline-none">
                {CANCEL_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <button onClick={handleCancel} disabled={cancelling} className="mt-4 w-full rounded-full border-2 border-red-600 py-4 font-bold tracking-widest text-red-600 hover:bg-red-600 hover:text-white active:scale-95 disabled:opacity-50">
                {cancelling ? "Cancelling..." : "CANCEL ORDER"}
              </button>
            </div>
          )}

          {order.order_status === "cancelled" && (
            <p className="mt-6 rounded-full bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">This order is cancelled. Your refund will come back to your original UPI / card in 3 to 5 business days.</p>
          )}

          {(order.order_status === "shipped" || order.order_status === "delivered") && (
            <p className="mt-6 rounded-full bg-[#FBF3EA] px-4 py-3 text-center text-sm font-semibold text-[#8C6D1F]">This order has already been shipped and cannot be cancelled. You can refuse delivery, or contact us on WhatsApp +91 63625 20373 for a return.</p>
          )}
        </div>
      )}
    </main>
  );
}