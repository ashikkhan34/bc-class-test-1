import type { IPricingPlan } from "./pricingPlan.interface.js";
export declare const pricingPlanService: {
    createPricingPlanService: (payLoad: IPricingPlan) => Promise<import("mongoose").Document<unknown, {}, IPricingPlan, {}, {}> & IPricingPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllPricingPlanService: () => Promise<(import("mongoose").Document<unknown, {}, IPricingPlan, {}, {}> & IPricingPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getAPricingPlanService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IPricingPlan, {}, {}> & IPricingPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updatePricingPlanService: (id: any, payLoad: Partial<IPricingPlan>) => Promise<(import("mongoose").Document<unknown, {}, IPricingPlan, {}, {}> & IPricingPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteAPricingPlanService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IPricingPlan, {}, {}> & IPricingPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=pricingPlan.service.d.ts.map