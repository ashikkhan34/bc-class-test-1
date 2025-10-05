import { categoryService } from "./category.service.js";
const createCategoryController = async (req, res) => {
    try {
        const category = await categoryService.createCategoryServie(req.body);
        res.status(201).json({
            message: 'category data create',
            success: true,
            data: category
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllCategoryController = async (req, res) => {
    try {
        const category = await categoryService.getAllCategroyService();
        res.status(201).json({
            message: 'get all category data',
            success: true,
            data: category
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getACategoryController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const category = await categoryService.getACategoryService(id);
        if (!category)
            return res.status(404).json({ message: 'category data not found', success: false });
        res.status(201).json({
            message: 'get a category data',
            success: true,
            data: category
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updateCategoryController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const category = await categoryService.updateCategoryService(id, req.body);
        if (!category)
            return res.status(404).json({ message: 'category data not found', success: false });
        res.status(201).json({
            message: 'update a category data',
            success: true,
            data: category
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deleteCategoryController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const category = await categoryService.deleteCategoryService(id);
        if (!category)
            return res.status(404).json({ message: 'category data not found', success: false });
        res.status(201).json({
            message: 'update a category data',
            success: true,
            data: category
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const categoryController = {
    createCategoryController,
    getAllCategoryController,
    getACategoryController,
    updateCategoryController,
    deleteCategoryController
};
//# sourceMappingURL=categroy.controller.js.map