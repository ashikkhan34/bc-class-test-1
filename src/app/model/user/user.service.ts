import type { IUser } from "./user.interface.js";
import { userModel } from "./user.model.js";

const createUserServece = async (payLoad:IUser) => {
    return await userModel.create(payLoad)
}

const getAllUerService = async () =>{
    return await userModel.find()
}


const getAUerService = async (id:any) =>{
    return await userModel.findById(id)
}


const updateUserService = async(id:any, payLoad:Partial<IUser>) =>{
    return await userModel.findByIdAndUpdate(
        id,
        {$set:payLoad},
        {new:true, runValidators:true}
    )
}

const deleteUserService = async (id:any) => {
    return await userModel.findByIdAndDelete(id)
}

export const userService = {
    createUserServece,
    getAllUerService,
    getAUerService,
    updateUserService,
    deleteUserService
}