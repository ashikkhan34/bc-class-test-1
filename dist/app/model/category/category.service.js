import { categoryModel } from "./category.model.js";
const createCategoryService = async (payLoad) => {
    const existingCategory = await categoryModel.findOne({ id: payLoad.id });
    if (existingCategory) {
        const err = new Error("category with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await categoryModel.create(payLoad);
};
const getAllCategoryService = async () => {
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
    createCategoryService,
    getAllCategoryService,
    getACategoryService,
    updateCategoryService,
    deleteCategoryService
};
//# sourceMappingURL=category.service.js.map