import type { IPurchase } from "./purchase.interface.js";
export declare const purchaseService: {
    createPurchaseService: (payLoad: IPurchase) => Promise<import("mongoose").Document<unknown, {}, IPurchase, {}, {}> & IPurchase & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllPurchaseService: () => Promise<(import("mongoose").Document<unknown, {}, IPurchase, {}, {}> & IPurchase & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getAPurchaseService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IPurchase, {}, {}> & IPurchase & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updatePurchaseService: (id: any, payLoad: Partial<IPurchase>) => Promise<(import("mongoose").Document<unknown, {}, IPurchase, {}, {}> & IPurchase & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deletePurchaseService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IPurchase, {}, {}> & IPurchase & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=purchase.service.d.ts.map