import { asyncWrapProviders } from "async_hooks";
import { purchaseModel } from "./purchase.model.js";
const createPurchaseService = async (payLoad) => {
    const existingPurchase = await purchaseModel.findOne({ id: payLoad.id });
    if (existingPurchase) {
        const err = new Error("purchase with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await purchaseModel.create(payLoad);
};
const getAllPurchaseService = async () => {
    return await purchaseModel.find();
};
const getAPurchaseService = async (id) => {
    return await purchaseModel.findById(id);
};
const updatePurchaseService = async (id, payLoad) => {
    return await purchaseModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deletePurchaseService = async (id) => {
    return await purchaseModel.findByIdAndDelete(id);
};
export const purchaseService = {
    createPurchaseService,
    getAllPurchaseService,
    getAPurchaseService,
    updatePurchaseService,
    deletePurchaseService,
};
//# sourceMappingURL=purchase.service.js.map