import { NextResponse } from 'next/server';
import { getRazorpay } from "../razorpay.js";

export async function POST(req) {
  const { totalAmount, currency } = await req.json();

  if (!totalAmount) {
    return NextResponse.json({ error: 'Amount is required' }, { status: 400 });
  }

  try {
    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: Math.round(totalAmount * 100),
      currency: currency || "INR",
    });

    return NextResponse.json({ orderId: order.id, amount: order.amount }, { status: 200 });
  } catch (error) {
    console.error("Error creating order", error);
    return NextResponse.json({ error: "Error creating order" }, { status: 500 });
  }
}