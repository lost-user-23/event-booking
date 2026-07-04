import mongoose, { Schema, model, models, Document } from "mongoose"

export interface IEvent extends Document {
  title: string
  description?: string
  date: Date
  location?: string
  capacity: number
  price: number
  category: string
  organiser: mongoose.Types.ObjectId
  isFree: boolean
  createdAt: Date
  updatedAt: Date
}

const EventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  location: { type: String },
  capacity: { type: Number, required: true },
  price: { type: Number, default: 0 },
  category: { type: String, enum: ["Music", "Tech", "Sports", "Food", "Art", "Other"], default: "Other" },
  organiser: { type: Schema.Types.ObjectId, ref: "User", required: true },
  isFree: { type: Boolean, default: true },
}, { timestamps: true })

export const Event = (models.Event as mongoose.Model<IEvent>) || model<IEvent>("Event", EventSchema)