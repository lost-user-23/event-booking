import { connectDB } from "@/lib/db"
import { Event } from "@/models/mongoose/Event"
import { RSVP } from "@/models/mongoose/RSVP"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

// Get all events (with RSVP counts)
export async function GET() {
  await connectDB()
  const events = await Event.find().sort({ date: 1 }).lean()

  // Aggregate RSVP counts per event
  const rsvpCounts = await RSVP.aggregate([
    { $match: { status: "confirmed" } },
    { $group: { _id: "$event", count: { $sum: 1 } } },
  ])
  const countMap = new Map(rsvpCounts.map((r) => [r._id.toString(), r.count]))

  const eventsWithCount = events.map((e) => ({
    ...e,
    rsvpCount: countMap.get(e._id.toString()) || 0,
  }))

  return NextResponse.json(eventsWithCount)
}

// POST create event
export async function POST(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await connectDB()
  const body = await req.json()
  const { title, description, date, location, capacity, price, category } = body

  if (!title || !date || !capacity) {
    return NextResponse.json({ error: "Title, date and capacity are required" }, { status: 400 })
  }

  const event = await Event.create({
    title,
    description,
    date,
    location,
    capacity,
    price: price || 0,
    category: category || "Other",
    isFree: !price || price === 0,
    organiser: token.id,
  })

  return NextResponse.json(event, { status: 201 })
}