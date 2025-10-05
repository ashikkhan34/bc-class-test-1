import { Document } from "mongoose";

export interface IPricingPlan {
  id: string;
  name: "Basic" | "Standard" | "Premium";
  price: number;
  features: string[];
  duration: string; // e.g. "1 Month", "6 Months", "1 Year"
  status: "active" | "inactive";
  createdAt: Date;
  updatedAt: Date;
}
