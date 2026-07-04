import { connectDB } from "@/lib/db"
import { Event } from "@/models/mongoose/Event"
import { RSVP } from "@/models/mongoose/RSVP"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

// GET single event (with rsvpCount)
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  await connectDB()
  const event = await Event.findById(id).lean()
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 })

  const rsvpCount = await RSVP.countDocuments({ event: id, status: "confirmed" })

  return NextResponse.json({ ...event, rsvpCount })
}

// DELETE event
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await connectDB()
  const event = await Event.findById(id)
  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 })
  }

  if (event.organiser.toString() !== token.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  await event.deleteOne()
  return NextResponse.json({ message: "Event deleted" })
}