import { userService } from "./user.service.js";
const createUserController = async (req, res) => {
    try {
        const users = await userService.createUserServece(req.body);
        res.status(201).json({
            success: true,
            message: 'user data created',
            data: users
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllUserController = async (req, res) => {
    try {
        const users = await userService.getAllUerService();
        if (!users)
            return res.status(404).json({ message: "user not found", success: false });
        res.status(202).json({
            success: true,
            message: 'get all user data',
            data: users
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAUserController = async (req, res) => {
    try {
        const id = req.params.id;
        const users = await userService.getAUerService(id);
        if (!users)
            return res.status(404).json({ message: "user not found", success: false });
        res.status(202).json({
            success: true,
            message: 'get all user data',
            data: users
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updateAUserController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const users = await userService.updateUserService(id, req.body);
        if (!users)
            return res.status(404).json({ message: "user not found", success: false });
        res.status(202).json({
            success: true,
            message: 'update a user data',
            data: users
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deleteAUserController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const users = await userService.deleteUserService(id);
        if (!users)
            return res.status(404).json({ message: "user not found", success: false });
        res.status(202).json({
            success: true,
            message: 'delte a user data',
            data: users
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const userController = {
    createUserController,
    getAllUserController,
    getAUserController,
    updateAUserController,
    deleteAUserController
};
//# sourceMappingURL=user.controller.js.map