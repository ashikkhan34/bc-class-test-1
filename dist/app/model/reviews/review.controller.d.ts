import type { Request, Response } from "express";
export declare const reviewController: {
    createReviewController: (req: Request, res: Response) => Promise<void>;
    getAllReviewController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAReviewController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateReviewController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteReviewController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=review.controller.d.ts.map