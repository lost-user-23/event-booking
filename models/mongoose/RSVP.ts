import mongoose, { Schema, model, models, Document } from "mongoose"

export interface IRSVP extends Document {
  event: mongoose.Types.ObjectId
  user: mongoose.Types.ObjectId
  status: "confirmed" | "waitlist" | "cancelled"
  position?: number
  stripePaymentId?: string
  createdAt: Date
  updatedAt: Date
}

const RSVPSchema = new Schema<IRSVP>({
  event: { type: Schema.Types.ObjectId, ref: "Event", required: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { 
    type: String, 
    enum: ["confirmed", "waitlist", "cancelled"], 
    default: "confirmed" 
  },
  position: { type: Number }, 
  stripePaymentId: { type: String },
}, { timestamps: true })

// Prevent duplicate RSVPs — one user can only RSVP once per event
RSVPSchema.index({ user: 1, event: 1 }, { unique: true })

export const RSVP = (models.RSVP as mongoose.Model<IRSVP>) || model<IRSVP>("RSVP", RSVPSchema)