import type { Request, Response } from "express";
export declare const pricingPlanController: {
    createPricingPlanController: (req: Request, res: Response) => Promise<void>;
    getAllPricingPlanController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAPricingPlanController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updatePricingPlanController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deletePricingPlanController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=pricingPlan.controller.d.ts.map