import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const { name, phone, email, address, items, total, paymentId } = await req.json();
    if (!email || !paymentId) {
      return NextResponse.json({ error: "Email and Payment ID are required." }, { status: 400 });
    }

    // Create Resend inside POST only, so the build does not crash if the API key is missing on Vercel.
    const resend = new Resend(process.env.RESEND_API_KEY || "");

    const storeEmail = process.env.STORE_EMAIL || "rizorastore1@gmail.com";
    const itemsList = items.map((item: any) => `${item.name} x ${item.qty} - Rs. ${item.price * item.qty}`).join("\n");

    const customerSubject = `Your Rizora order is confirmed - ${paymentId}`;
    const customerText = `Hi ${name},\n\nThank you for shopping with Rizora Wall Decor.\n\nYour payment was successful.\nPayment ID: ${paymentId}\nTotal: Rs. ${total}\n\nItems:\n${itemsList}\n\nDelivery to:\n${address}\nPhone: ${phone}\n\nWe will deliver your order within 0-7 days.\n\nTrack or cancel your order here:\nhttps://rizoraa.com/track-order\n\nThank you,\nRizora Wall Decor\nWhatsApp: +91 63625 20373`;

    const ownerSubject = `New Rizora order - ${paymentId} - Rs. ${total}`;
    const ownerText = `New order on Rizora Wall Decor.\n\nCustomer: ${name}\nPhone: ${phone}\nEmail: ${email}\nPayment ID: ${paymentId}\nTotal: Rs. ${total}\n\nItems:\n${itemsList}\n\nDelivery to:\n${address}\n\nPlease pack and ship this order.`;

    // Domain rizoraa.com is now verified in Resend, so the customer email can go to the customer,
    // from orders@rizoraa.com. The owner email still goes to rizorastore1@gmail.com, so you do not miss any order.
    await resend.emails.send({ from: "Rizora Store <orders@rizoraa.com>", to: [email], subject: customerSubject, text: customerText });
    await resend.emails.send({ from: "Rizora Store <orders@rizoraa.com>", to: [storeEmail], subject: ownerSubject, text: ownerText });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not send order email." }, { status: 500 });
  }
}