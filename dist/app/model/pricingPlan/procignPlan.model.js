import { model, Schema } from "mongoose";
const pricingPlanSchema = new Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    name: {
        type: String,
        enum: ["Basic", "Standard", "Premium"],
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
    },
    features: {
        type: [String],
        required: true,
        validate: [(arr) => arr.length > 0, "At least one feature is required"],
    },
    duration: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
});
export const pricingPlanModel = model('pricingPlans', pricingPlanSchema);
//# sourceMappingURL=procignPlan.model.js.map