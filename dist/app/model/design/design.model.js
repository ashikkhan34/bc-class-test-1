import mongoose, { model, Schema } from "mongoose";
const designSchema = new Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category", // 👈 reference to Category model
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    previewImage: {
        type: String,
        required: true,
    },
    designerName: {
        type: String,
        required: true,
    },
    usedTools: {
        type: [String],
        required: true,
        validate: [(arr) => arr.length > 0, "At least one tool is required"],
    },
    effectsUsed: {
        type: [String],
        default: [],
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
    },
    process: {
        type: String,
        default: "",
    },
    complexity: {
        type: String,
        enum: ["Basic", "Intermediate", "Advanced"],
        default: "Basic",
    },
    tags: {
        type: [String],
        default: [],
    },
    status: {
        type: String,
        enum: ["Active", "Draft", "Archived"],
        default: "Active",
    },
    likesCount: {
        type: Number,
        default: 0,
    },
    downloadsCount: {
        type: Number,
        default: 0,
    },
});
export const designModel = model('designs', designSchema);
//# sourceMappingURL=design.model.js.map