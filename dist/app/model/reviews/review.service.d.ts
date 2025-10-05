import type { IReview } from "./review.interface.js";
export declare const reviewService: {
    createReviewService: (payLoad: IReview) => Promise<import("mongoose").Document<unknown, {}, IReview, {}, {}> & IReview & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllReviewService: () => Promise<(import("mongoose").Document<unknown, {}, IReview, {}, {}> & IReview & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getAReviewService: (id: any) => Promise<(import("mongoose").Document<unknown, {}, IReview, {}, {}> & IReview & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateReviewService: (id: any, payLoad: Partial<IReview>) => Promise<(import("mongoose").Document<unknown, {}, IReview, {}, {}> & IReview & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteReviewService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IReview, {}, {}> & IReview & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=review.service.d.ts.map