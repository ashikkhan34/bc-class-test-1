import type { IPricingPlan } from "./pricingPlan.interface.js";
import { pricingPlanModel } from "./procignPlan.model.js";


const createPricingPlanService = async (payLoad:IPricingPlan) =>{
    const existingPricing = await pricingPlanModel.findOne({ id: payLoad.id });
  if (existingPricing) {
    const err: any = new Error("Pricing with this ID already exists");
    err.code = 409;
    throw err;
  }
    return await pricingPlanModel.create(payLoad)
}

const getAllPricingPlanService = async () => {
    return await pricingPlanModel.find()
}

const getAPricingPlanService = async (id:any) =>{
    return await pricingPlanModel.findById(id)
}

const updatePricingPlanService = async (id:any, payLoad:Partial<IPricingPlan>) =>{
    return await pricingPlanModel.findByIdAndUpdate(
        id,
        {$set:payLoad},
        {new:true, runValidators:true}
    )
}

const deleteAPricingPlanService = async (id:any) =>{
    return await pricingPlanModel.findByIdAndDelete(id)
}

export const pricingPlanService = {
    createPricingPlanService,
    getAllPricingPlanService,
    getAPricingPlanService,
    updatePricingPlanService,
    deleteAPricingPlanService
}