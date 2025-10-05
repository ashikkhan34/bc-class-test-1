import type { ICategory } from "./category.interface.js"
import { categoryModel } from "./category.model.js"


const createCategoryService = async (payLoad:ICategory) => {
    const existingCategory = await categoryModel.findOne({ id: payLoad.id });
  if (existingCategory) {
    const err: any = new Error("category with this ID already exists");
    err.code = 409;
    throw err;
  }
    return await categoryModel.create(payLoad)
}

const getAllCategoryService = async () => {
    return await categoryModel.find()
}

const getACategoryService = async(id:any) =>{
    return await categoryModel.findById(id)
}

const updateCategoryService = async (id:any , payLoad:Partial<ICategory>) =>{
    return await categoryModel.findByIdAndUpdate(
        id,
        {$set:payLoad},
        {new:true, runValidators:true}
    )
}

const deleteCategoryService = async (id:any) => {
    return await categoryModel.findByIdAndDelete(id)
}

export const categoryService = {
    createCategoryService,
    getAllCategoryService,
    getACategoryService,
    updateCategoryService,
    deleteCategoryService
}