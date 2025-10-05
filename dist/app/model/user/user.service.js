import { userModel } from "./user.model.js";
const createUserService = async (payLoad) => {
    const existingUser = await userModel.findOne({ id: payLoad.id });
    if (existingUser) {
        const err = new Error("user with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await userModel.create(payLoad);
};
const getAllUerService = async () => {
    return await userModel.find();
};
const getAUerService = async (id) => {
    return await userModel.findById(id);
};
const updateUserService = async (id, payLoad) => {
    return await userModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deleteUserService = async (id) => {
    return await userModel.findByIdAndDelete(id);
};
export const userService = {
    createUserService,
    getAllUerService,
    getAUerService,
    updateUserService,
    deleteUserService
};
//# sourceMappingURL=user.service.js.map