import { connectDB } from "@/lib/db"
import { Event } from "@/models/mongoose/Event"
import { stripe } from "@/lib/stripe"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await connectDB()
  const { eventId } = await req.json()

  if (!eventId) return NextResponse.json({ error: "Event ID required" }, { status: 400 })

  const event = await Event.findById(eventId)
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 })

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{
      price_data: {
        currency: "inr",
        product_data: { name: event.title },
        unit_amount: event.price * 100,
      },
      quantity: 1,
    }],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || 'http://localhost:3000'}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || 'http://localhost:3000'}/payments/cancel`,
  })

  return NextResponse.json({ url: session.url })
}