import { userModel } from "./user.model.js";
const createUserServece = async (payLoad) => {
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
    createUserServece,
    getAllUerService,
    getAUerService,
    updateUserService,
    deleteUserService
};
//# sourceMappingURL=user.service.js.map