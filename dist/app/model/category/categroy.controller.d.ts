import type { Request, Response } from "express";
export declare const categoryController: {
    createCategoryController: (req: Request, res: Response) => Promise<void>;
    getAllCategoryController: (req: Request, res: Response) => Promise<void>;
    getACategoryController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateCategoryController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteCategoryController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=categroy.controller.d.ts.map