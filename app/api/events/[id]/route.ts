import { connectDB } from "@/lib/db"
import { Event } from "@/models/mongoose/Event"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

// GET single event
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  await connectDB()
  const event = await Event.findById(params.id)
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 })
  return NextResponse.json(event)
}

// DELETE event 
export async function DELETE(req: NextRequest, {params}: {params: {id: string}}){
    const token = await getToken({req, secret: process.env.AUTH_SECRET})
    if(!token){
        return NextResponse.json({error: "Unauthorized"}, {status: 401})
    }

    await connectDB()
    const event = await Event.findById(params.id)
    if(!event){
        return NextResponse.json({error: "Event not found"}, {status: 404})
    }

    if(event.organiser.toString() !== token.id){
        return NextResponse.json({error: "Unauthorized"}, {status: 403})
    }

    await event.deleteOne()
    return NextResponse.json({message: "Event deleted"})
}