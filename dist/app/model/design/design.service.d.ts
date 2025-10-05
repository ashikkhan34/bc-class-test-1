import type { IDesign } from "./design.interface.js";
export declare const designService: {
    createDesignService: (payLoad: IDesign) => Promise<import("mongoose").Document<unknown, {}, IDesign, {}, {}> & IDesign & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllDesignService: () => Promise<(import("mongoose").Document<unknown, {}, IDesign, {}, {}> & IDesign & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getADesignService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IDesign, {}, {}> & IDesign & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateDesignService: (id: any, payLoad: Partial<IDesign>) => Promise<(import("mongoose").Document<unknown, {}, IDesign, {}, {}> & IDesign & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteDesignService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IDesign, {}, {}> & IDesign & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=design.service.d.ts.map