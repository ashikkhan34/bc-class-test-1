import { Types } from "mongoose";
import type { IUser } from "../user/user.interface.js";
import type { IDesign } from "../design/design.interface.js";
export interface IReview {
    id: string;
    reviewer: Types.ObjectId | IUser;
    design: Types.ObjectId | IDesign;
    rating: number;
    comment: string;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=review.interface.d.ts.map