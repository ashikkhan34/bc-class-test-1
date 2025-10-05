import { designModel } from "./design.model.js";
const createDesignService = async (payLoad) => {
    const existingDesign = await designModel.findOne({ id: payLoad.id });
    if (existingDesign) {
        const err = new Error("design with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await designModel.create(payLoad);
};
const getAllDesignService = async () => {
    return await designModel.find();
};
const getADesignService = async (id) => {
    return await designModel.findById(id);
};
const updateDesignService = async (id, payLoad) => {
    return await designModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deleteDesignService = async (id) => {
    return await designModel.findByIdAndDelete(id);
};
export const designService = {
    createDesignService,
    getAllDesignService,
    getADesignService,
    updateDesignService,
    deleteDesignService,
};
//# sourceMappingURL=design.service.js.map