import { Types } from "mongoose";
import type { IUser } from "../user/user.interface.js";
import type { IDesign } from "../design/design.interface.js";
import type { IPricingPlan } from "../pricingPlan/pricingPlan.interface.js";
export interface IPurchase {
    id: string;
    customer: Types.ObjectId | IUser;
    design: Types.ObjectId | IDesign;
    selectedPlan: Types.ObjectId | IPricingPlan;
    paymentStatus: "Pending" | "Paid" | "Cancelled";
    purchaseDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=purchase.interface.d.ts.map