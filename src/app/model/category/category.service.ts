import type { ICategory } from "./category.interface.js"
import { categoryModel } from "./category.model.js"


const createCategoryServie = async (payLoad:ICategory) => {
    return await categoryModel.create(payLoad)
}

const getAllCategroyService = async () => {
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
    createCategoryServie,
    getAllCategroyService,
    getACategoryService,
    updateCategoryService,
    deleteCategoryService
}