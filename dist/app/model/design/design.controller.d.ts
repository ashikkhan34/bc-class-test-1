import type { Request, Response } from "express";
export declare const designController: {
    createDesignController: (req: Request, res: Response) => Promise<void>;
    getAllDesignController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getADesignController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateDesignController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteDesignController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=design.controller.d.ts.map