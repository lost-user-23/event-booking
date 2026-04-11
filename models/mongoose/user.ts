import mongoose, { Schema, model, models, Document } from "mongoose"

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: "user" | "organiser";
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, 
  image: { type: String },
  role: { type: String, enum: ["user", "organiser"], default: "user" },
}, { timestamps: true })

export const User = (models.User as mongoose.Model<IUser>) || model<IUser>("User", UserSchema)