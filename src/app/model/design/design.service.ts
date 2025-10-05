import type { IDesign } from "./design.interface.js";
import { designModel } from "./design.model.js";

const createDesignService = async (payLoad: IDesign) => {
  const existingDesign = await designModel.findOne({ id: payLoad.id });
  if (existingDesign) {
    const err: any = new Error("design with this ID already exists");
    err.code = 409;
    throw err;
  }
  return await designModel.create(payLoad);
};

const getAllDesignService = async () => {
  return await designModel.find();
};

const getADesignService = async (id: any) => {
  return await designModel.findById(id);
};

const updateDesignService = async (id: any, payLoad: Partial<IDesign>) => {
  return await designModel.findByIdAndUpdate(
    id,
    { $set: payLoad },
    { new: true, runValidators: true }
  );
};

const deleteDesignService = async (id: any) => {
  return await designModel.findByIdAndDelete(id);
};

export const designService = {
  createDesignService,
  getAllDesignService,
  getADesignService,
  updateDesignService,
  deleteDesignService,
};
