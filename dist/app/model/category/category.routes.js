import express from 'express';
import { categoryController } from './categroy.controller.js';
const router = express.Router();
router.post('/create-category', categoryController.createCategoryController);
router.get('/', categoryController.getAllCategoryController);
router.get('/:id', categoryController.getACategoryController);
router.put('/update-category/:id', categoryController.updateCategoryController);
router.delete('/delete-category/:id', categoryController.deleteCategoryController);
export const categoryRoute = router;
//# sourceMappingURL=category.routes.js.map