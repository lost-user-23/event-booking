import { connectDB } from "@/lib/db"
import { Event } from "@/models/mongoose/Event"
import { RSVP } from "@/models/mongoose/RSVP"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"
import { sendRSVPConfirmation } from "@/lib/email"

export async function POST(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await connectDB()
  const { eventId } = await req.json()

  if (!eventId) return NextResponse.json({ error: "Event ID required" }, { status: 400 })

  // Check if already RSVP'd
  const existing = await RSVP.findOne({ event: eventId, user: token.id })
  if (existing) return NextResponse.json({ error: "Already RSVP'd" }, { status: 409 })

  // Count confirmed RSVPs
  const confirmedCount = await RSVP.countDocuments({ event: eventId, status: "confirmed" })
  const event = await Event.findById(eventId)
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 })

  const isFull = confirmedCount >= event.capacity

  // Get waitlist position if full
  const position = isFull
    ? await RSVP.countDocuments({ event: eventId, status: "waitlist" }) + 1
    : null

  const rsvp = await RSVP.create({
  event: eventId,
  user: token.id,
  status: isFull ? "waitlist" : "confirmed",
  position,
});

// Send confirmation email only for confirmed RSVPs
if (!isFull) {
  await sendRSVPConfirmation(
    token.email as string,
    token.name as string,
    event.title,
    event.date.toISOString(),
    event.location
  );
}

return NextResponse.json(rsvp, { status: 201 });
}

// GET user's RSVPs
export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await connectDB()
  const rsvps = await RSVP.find({ user: token.id }).populate("event")
  return NextResponse.json(rsvps)
}
