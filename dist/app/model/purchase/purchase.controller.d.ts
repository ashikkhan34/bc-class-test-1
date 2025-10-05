import type { Request, Response } from "express";
export declare const purchaseController: {
    createPurchaseController: (req: Request, res: Response) => Promise<void>;
    getAllPurchaseController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAPurchaseController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updatePurchaseController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deletePurchaseController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=purchase.controller.d.ts.map