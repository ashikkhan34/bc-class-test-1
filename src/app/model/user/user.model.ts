import { model, Schema } from "mongoose";
import type { IUser } from "./user.interface.js";

const userSchema = new Schema<IUser>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "customer"], required: true },
  status: {
    type: String,
    enum: ["active", "blocked", "pending"],
    default: "active",
  },
  profileImg: { type: String },
  isDeleted: { type: Boolean, default: false },
});

export const userModel = model<IUser>('users',userSchema)
