import express from 'express';
import { userController } from './user.controller.js';
const router = express.Router();
router.post('/create-user', userController.createUserController);
router.get('/', userController.getAllUserController);
router.get('/:id', userController.getAUserController);
router.put('/update-user/:id', userController.updateAUserController);
router.delete('/delete-user/:id', userController.deleteAUserController);
export const userRoute = router;
//# sourceMappingURL=user.route.js.map