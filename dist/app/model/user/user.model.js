import { model, Schema } from "mongoose";
const userSchema = new Schema({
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
export const userModel = model('users', userSchema);
//# sourceMappingURL=user.model.js.map