import { connectDB } from "@/lib/db"
import { User } from "@/models/mongoose/user"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"


export async function POST(req: Request) {
    try {
        await connectDB()

        const { name, email, password } = await req.json()

        if (!name || !email || !password) {
            return NextResponse.json({ error: "All fields are required"}, { status: 400 })
        }

        const existingUser = await User.findOne({email})
        if (existingUser) {
            return NextResponse.json({ error: "User already exists"}, { status: 409 })

        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        return NextResponse.json({ message: "User registered successfully"})
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal server error"}, { status: 500})
    }
}
