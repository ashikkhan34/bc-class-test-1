import { model, Schema } from "mongoose";
import type{ IPricingPlan } from "./pricingPlan.interface.js";


const pricingPlanSchema = new Schema<IPricingPlan>({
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
      validate: [(arr: string[]) => arr.length > 0, "At least one feature is required"],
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
})

export const pricingPlanModel = model<IPricingPlan>('pricingPlans',pricingPlanSchema)