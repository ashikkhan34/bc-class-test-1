import { model, Schema } from "mongoose";
const reviewSchema = new Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    reviewer: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    design: {
        type: Schema.Types.ObjectId,
        ref: "Design",
        required: true,
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    comment: {
        type: String,
        required: true,
        trim: true,
    },
});
export const reviewModel = model('reviews', reviewSchema);
//# sourceMappingURL=review.model.js.map