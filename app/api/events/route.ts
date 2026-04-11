import {connectDB} from "@/lib/db"
import {Event} from "@/models/mongoose/Event"
import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

// Get all events
export async function GET(){
    await connectDB()
    const events = (await Event.find().sort({date: 1}))
    return NextResponse.json(events)
}

// POST create event
export async function POST(req: NextRequest){
    const token = await getToken({req,  secret:process.env.AUTH_SECRET})
    if(!token){
        return NextResponse.json({error: "Unauthorized"}, {status: 401})
    }

    await connectDB()
    const body = await req.json()
    const { title, description, date, location, capacity,price} = body

    if (!title || !date || !capacity){
        return NextResponse.json({error: "Title, date and capacity are required"}, {status: 400})
    }

    const event = await Event.create({
        title,
        description,
        date,
        location,
        capacity,
        price: price || 0,
        isFree: !price || price === 0,
        organiser: token.id,
    })

    return NextResponse.json(event, {status: 201})
}