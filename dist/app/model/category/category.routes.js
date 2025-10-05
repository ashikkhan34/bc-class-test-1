import express from 'express';
import { categoryController } from './categroy.controller.js';
import { auth, authorize } from '../middleware/auth.middleware.js';
const router = express.Router();
// Only admin can manage categories
router.post('/create-category', categoryController.createCategoryController); //auth, authorize("admin")
router.get('/', categoryController.getAllCategoryController);
router.get('/:id', categoryController.getACategoryController);
router.put('/update-category/:id', categoryController.updateCategoryController);
router.delete('/delete-category/:id', categoryController.deleteCategoryController);
export const categoryRoute = router;
//# sourceMappingURL=category.routes.js.map