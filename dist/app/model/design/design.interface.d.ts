import type { Types } from "mongoose";
import type { ICategory } from "../category/category.interface.js";
export interface IDesign {
    id: string;
    title: string;
    category: Types.ObjectId | ICategory;
    description: string;
    previewImage: string;
    designerName: string;
    usedTools: string[];
    effectsUsed: string[];
    price: number;
    process: string;
    complexity: "Basic" | "Intermediate" | "Advanced";
    tags: string[];
    status: "Active" | "Draft" | "Archived";
    likesCount: number;
    downloadsCount: number;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=design.interface.d.ts.map