import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { supabase } from "@/lib/supabase";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export async function POST(req: Request) {
  try {
    const { paymentId, phone } = await req.json();
    if (!paymentId || !phone) {
      return NextResponse.json({ error: "Payment ID and phone number are required." }, { status: 400 });
    }

    const { data: orders, error: findError } = await supabase
      .from("orders")
      .select("*")
      .eq("payment_id", paymentId)
      .eq("customer_phone", phone)
      .limit(1);

    if (findError || !orders || orders.length === 0) {
      return NextResponse.json({ error: "No order found with this Payment ID and phone number. Please check both and try again." }, { status: 404 });
    }

    const order = orders[0];

    if (order.order_status === "cancelled") {
      return NextResponse.json({ error: "This order is already cancelled." }, { status: 400 });
    }

    if (order.order_status !== "placed") {
      return NextResponse.json({ error: "This order cannot be cancelled now, it has already been shipped. Please refuse delivery, or contact us on WhatsApp +91 63625 20373 for a return." }, { status: 400 });
    }

    if (order.payment_status !== "paid") {
      return NextResponse.json({ error: "This order is not paid, so there is nothing to refund." }, { status: 400 });
    }

    await razorpay.payments.refund(paymentId, { speed: "normal" });

    const { error: updateError } = await supabase
      .from("orders")
      .update({ order_status: "cancelled", payment_status: "refunded" })
      .eq("payment_id", paymentId);

    if (updateError) {
      console.error(updateError);
      return NextResponse.json({ error: "Refund was done in Razorpay, but the order status could not be updated. Please contact us on WhatsApp +91 63625 20373." }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Order cancelled. Your refund will come back to your original UPI / card in 3 to 5 business days." });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not cancel this order. Please try again, or contact us on WhatsApp +91 63625 20373." }, { status: 500 });
  }
}