import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { name, phone, email, address, items, total, paymentId } = await req.json();
    if (!email || !paymentId) {
      return NextResponse.json({ error: "Email and Payment ID are required." }, { status: 400 });
    }

    const storeEmail = process.env.STORE_EMAIL || "rizorastore1@gmail.com";
    const itemsList = items.map((item: any) => `${item.name} x ${item.qty} - Rs. ${item.price * item.qty}`).join("\n");

    const customerSubject = `Your Rizora order is confirmed - ${paymentId}`;
    const customerText = `Hi ${name},\n\nThank you for shopping with Rizora Wall Decor.\n\nYour payment was successful.\nPayment ID: ${paymentId}\nTotal: Rs. ${total}\n\nItems:\n${itemsList}\n\nDelivery to:\n${address}\nPhone: ${phone}\n\nWe will deliver your order within 0-7 days.\n\nTrack or cancel your order here:\nhttps://rizora-store.vercel.app/track-order\n\nThank you,\nRizora Wall Decor\nWhatsApp: +91 63625 20373`;

    const ownerSubject = `New Rizora order - ${paymentId} - Rs. ${total}`;
    const ownerText = `New order on Rizora Wall Decor.\n\nCustomer: ${name}\nPhone: ${phone}\nEmail: ${email}\nPayment ID: ${paymentId}\nTotal: Rs. ${total}\n\nItems:\n${itemsList}\n\nDelivery to:\n${address}\n\nPlease pack and ship this order.`;

    // In Resend test mode, without a verified domain, Resend can only send to the account owner's email.
    // So for now, both emails go to the store email. After we add a custom domain, the customer email will go to the customer.
    await resend.emails.send({ from: "Rizora Store <onboarding@resend.dev>", to: [storeEmail], subject: customerSubject, text: customerText });
    await resend.emails.send({ from: "Rizora Store <onboarding@resend.dev>", to: [storeEmail], subject: ownerSubject, text: ownerText });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not send order email." }, { status: 500 });
  }
}