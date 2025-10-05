import { model, Schema } from "mongoose";
const purchaseSchema = new Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    customer: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    design: {
        type: Schema.Types.ObjectId,
        ref: "Design",
        required: true,
    },
    selectedPlan: {
        type: Schema.Types.ObjectId,
        ref: "PricingPlan",
        required: true,
    },
    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Cancelled"],
        default: "Pending",
        required: true,
    },
    purchaseDate: {
        type: Date,
        default: Date.now,
    },
});
export const purchaseModel = model('purchases', purchaseSchema);
//# sourceMappingURL=purchase.model.js.map