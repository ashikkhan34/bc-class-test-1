import { purchaseService } from "./purchase.service.js";
const createPurchaseController = async (req, res) => {
    try {
        const purchaseData = await purchaseService.createPurchaseService(req.body);
        res.status(201).json({
            message: 'purchase data created',
            success: true,
            data: purchaseData
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllPurchaseController = async (req, res) => {
    try {
        const purchaseData = await purchaseService.getAllPurchaseService();
        if (!purchaseData)
            return res.status(404).json({ message: 'purchase data not found', success: false });
        res.status(201).json({
            message: 'get all purchase data',
            success: true,
            data: purchaseData
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAPurchaseController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const purchaseData = await purchaseService.getAPurchaseService(id);
        if (!purchaseData)
            return res.status(404).json({ message: 'purchase data not found', success: false });
        res.status(201).json({
            message: 'get a purchase data ',
            success: true,
            data: purchaseData
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updatePurchaseController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const purchaseData = await purchaseService.updatePurchaseService(id, req.body);
        if (!purchaseData)
            return res.status(404).json({ message: 'purchase data not found', success: false });
        res.status(201).json({
            message: 'purchase data updated',
            success: true,
            data: purchaseData
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deletePurchaseController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const purchaseData = await purchaseService.deletePurchaseService(id);
        if (!purchaseData)
            return res.status(404).json({ message: 'purchase data not found', success: false });
        res.status(201).json({
            message: 'purchase data deleted',
            success: true,
            data: purchaseData
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const purchaseController = {
    createPurchaseController,
    getAllPurchaseController,
    getAPurchaseController,
    updatePurchaseController,
    deletePurchaseController
};
//# sourceMappingURL=purchase.controller.js.map