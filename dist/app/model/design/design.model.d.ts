import mongoose from "mongoose";
import type { IDesign } from "./design.interface.js";
export declare const designModel: mongoose.Model<IDesign, {}, {}, {}, mongoose.Document<unknown, {}, IDesign, {}, {}> & IDesign & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
//# sourceMappingURL=design.model.d.ts.map