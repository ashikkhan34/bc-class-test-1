// import mongoose from "mongoose";
// import bcrypt from "bcrypt";
// import dotenv from "dotenv";
// import { userModel } from "../user/user.model.js";
export {};
// dotenv.config();
// const createAdmin = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URL!);
//     const existingAdmin = await userModel.findOne({ email: "ashikkhan314167@gmail.com" });
//     if (existingAdmin) {
//       console.log("Admin already exists");
//       process.exit(0);
//     }
//     const hashedPassword = await bcrypt.hash("123456", 10);
//     const adminUser = await userModel.create({
//       id: "admin001",
//       name: "Ashik khan",
//       email: "ashikkhan314167@gmail.com",
//       password: hashedPassword,
//       role: "admin",
//       status: "active",
//       isDeleted: false,
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     });
//     console.log("Admin created:", adminUser);
//     process.exit(0);
//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };
// createAdmin();
//# sourceMappingURL=createAdmin.js.map