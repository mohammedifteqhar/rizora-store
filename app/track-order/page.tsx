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
  const [orders, setOrders] = useState<Order[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cancellingId, setCancellingId] = useState("");
  const [reason, setReason] = useState(CANCEL_REASONS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleFind() {
    setMessage("");
    setError("");
    setOrders([]);
    setSearched(false);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("customer_phone", phone)
      .order("created_at", { ascending: false });
    setLoading(false);
    setSearched(true);
    if (error || !data || data.length === 0) {
      setError("No orders found for this phone number. Please check the number you used at checkout.");
      return;
    }
    setOrders(data as Order[]);
  }

  async function handleCancel(order: Order) {
    if (!window.confirm("Are you sure you want to cancel this order? Your full amount will be refunded to your original UPI / card in 3 to 5 business days.")) return;
    setCancellingId(order.payment_id);
    setError("");
    setMessage("");
    const res = await fetch("/api/cancel-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentId: order.payment_id, phone: order.customer_phone, reason }),
    });
    const data = await res.json();
    setCancellingId("");
    if (!res.ok) {
      setError(data.error || "Could not cancel this order. Please try again.");
      return;
    }
    setMessage(data.message || "Order cancelled. Your refund will come back in 3 to 5 business days.");
    setOrders((prev) => prev.map((o) => o.payment_id === order.payment_id ? { ...o, order_status: "cancelled", payment_status: "refunded" } : o));
  }

  function statusText(status: string) {
    if (status === "placed") return "Order Placed";
    if (status === "shipped") return "Shipped";
    if (status === "delivered") return "Delivered";
    if (status === "cancelled") return "Cancelled";
    return status;
  }

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-12">
      <h1 className="border-b-2 border-gold pb-4 text-center font-serif text-4xl">My Orders</h1>
      <p className="mt-3 text-center font-serif text-base italic text-[#8C6D1F]">Enter your phone number to see all your orders, track them, and cancel an order before it ships.</p>

      <div className="mx-auto mt-8 max-w-2xl rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
        <label className="block text-sm font-semibold">Mobile Number *</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit mobile number used at checkout" inputMode="numeric" maxLength={10} className="mt-1 w-full rounded-full border-2 border-[#C9A227]/60 px-4 py-3 outline-none" />
        <button onClick={handleFind} disabled={loading} className="touch-gold mt-6 w-full rounded-full bg-gold py-4 font-bold tracking-widest text-charcoal hover:bg-charcoal hover:text-white active:scale-95 disabled:opacity-50">
          {loading ? "Finding your orders..." : "FIND MY ORDERS"}
        </button>
        {error && <p className="mt-4 rounded-full bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">{error}</p>}
        {message && <p className="mt-4 rounded-full bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700">{message}</p>}
      </div>

      {searched && orders.length > 0 && (
        <div className="mx-auto mt-6 max-w-2xl">
          <h2 className="font-serif text-2xl">Your Orders ({orders.length})</h2>
          {orders.map((order) => (
            <div key={order.payment_id} className="mt-4 rounded-3xl border-2 border-[#C9A227]/60 bg-white p-6">
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <span><span className="font-semibold">Ordered on:</span> {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                <span className="font-bold capitalize text-[#8C6D1F]">{statusText(order.order_status)}</span>
              </div>
              <p className="mt-2 text-sm"><span className="font-semibold">Payment ID:</span> {order.payment_id}</p>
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
                  <button onClick={() => handleCancel(order)} disabled={cancellingId === order.payment_id} className="mt-4 w-full rounded-full border-2 border-red-600 py-4 font-bold tracking-widest text-red-600 hover:bg-red-600 hover:text-white active:scale-95 disabled:opacity-50">
                    {cancellingId === order.payment_id ? "Cancelling..." : "CANCEL ORDER"}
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
          ))}
        </div>
      )}
    </main>
  );
}