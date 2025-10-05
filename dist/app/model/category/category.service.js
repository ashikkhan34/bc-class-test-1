import { categoryModel } from "./category.model.js";
const createCategoryServie = async (payLoad) => {
    return await categoryModel.create(payLoad);
};
const getAllCategroyService = async () => {
    return await categoryModel.find();
};
const getACategoryService = async (id) => {
    return await categoryModel.findById(id);
};
const updateCategoryService = async (id, payLoad) => {
    return await categoryModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deleteCategoryService = async (id) => {
    return await categoryModel.findByIdAndDelete(id);
};
export const categoryService = {
    createCategoryServie,
    getAllCategroyService,
    getACategoryService,
    updateCategoryService,
    deleteCategoryService
};
//# sourceMappingURL=category.service.js.map