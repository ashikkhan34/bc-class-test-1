import { pricingPlanService } from "./pricingPlan.service.js";
const createPricingPlanController = async (req, res) => {
    try {
        const pricingPlan = await pricingPlanService.createPricingPlanService(req.body);
        res.status(201).json({
            message: 'pricingPlan data created',
            success: true,
            data: pricingPlan
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllPricingPlanController = async (req, res) => {
    try {
        const pricingPlan = await pricingPlanService.getAllPricingPlanService();
        if (!pricingPlan)
            return res.status(404).json({ message: 'data not found', success: false });
        res.status(201).json({
            message: 'get a pricingPlan data',
            success: true,
            data: pricingPlan
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAPricingPlanController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const pricingPlan = await pricingPlanService.getAPricingPlanService(id);
        if (!pricingPlan)
            return res.status(404).json({ message: 'data not found', success: false });
        res.status(201).json({
            message: 'get a pricingPlan data',
            success: true,
            data: pricingPlan
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updatePricingPlanController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const pricingPlan = await pricingPlanService.updatePricingPlanService(id, req.body);
        if (!pricingPlan)
            return res.status(404).json({ message: 'data not found', success: false });
        res.status(201).json({
            message: 'pricingPlan data updated',
            success: true,
            data: pricingPlan
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deletePricingPlanController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const pricingPlan = await pricingPlanService.deleteAPricingPlanService(id);
        if (!pricingPlan)
            return res.status(404).json({ message: 'data not found', success: false });
        res.status(201).json({
            message: 'pricingPlan data updated',
            success: true,
            data: pricingPlan
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const pricingPlanController = {
    createPricingPlanController,
    getAllPricingPlanController,
    getAPricingPlanController,
    updatePricingPlanController,
    deletePricingPlanController
};
//# sourceMappingURL=pricingPlan.controller.js.map