import { asyncWrapProviders } from "async_hooks";
import type { IPurchase } from "./purchase.interface.js";
import { purchaseModel } from "./purchase.model.js";

const createPurchaseService = async (payLoad: IPurchase) => {
  const existingPurchase = await purchaseModel.findOne({ id: payLoad.id });
  if (existingPurchase) {
    const err: any = new Error("purchase with this ID already exists");
    err.code = 409;
    throw err;
  }
  return await purchaseModel.create(payLoad);
};

const getAllPurchaseService = async () => {
  return await purchaseModel.find();
};

const getAPurchaseService = async (id: any) => {
  return await purchaseModel.findById(id);
};

const updatePurchaseService = async (id: any, payLoad: Partial<IPurchase>) => {
  return await purchaseModel.findByIdAndUpdate(
    id,
    { $set: payLoad },
    { new: true, runValidators: true }
  );
};

const deletePurchaseService = async (id: any) => {
  return await purchaseModel.findByIdAndDelete(id);
};

export const purchaseService = {
  createPurchaseService,
  getAllPurchaseService,
  getAPurchaseService,
  updatePurchaseService,
  deletePurchaseService,
};
