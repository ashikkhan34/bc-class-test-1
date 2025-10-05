import { pricingPlanModel } from "./procignPlan.model.js";
const createPricingPlanService = async (payLoad) => {
    const existingPricing = await pricingPlanModel.findOne({ id: payLoad.id });
    if (existingPricing) {
        const err = new Error("Pricing with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await pricingPlanModel.create(payLoad);
};
const getAllPricingPlanService = async () => {
    return await pricingPlanModel.find();
};
const getAPricingPlanService = async (id) => {
    return await pricingPlanModel.findById(id);
};
const updatePricingPlanService = async (id, payLoad) => {
    return await pricingPlanModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deleteAPricingPlanService = async (id) => {
    return await pricingPlanModel.findByIdAndDelete(id);
};
export const pricingPlanService = {
    createPricingPlanService,
    getAllPricingPlanService,
    getAPricingPlanService,
    updatePricingPlanService,
    deleteAPricingPlanService
};
//# sourceMappingURL=pricingPlan.service.js.map