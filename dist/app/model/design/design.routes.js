import express from "express";
import { designController } from "./design.controller.js";
import { auth, authorize } from "../middleware/auth.middleware.js";
const router = express.Router();
// Only admin can create/update/delete
router.post("/create-design", designController.createDesignController);
router.get("/", designController.getAllDesignController);
router.get("/:id", designController.getADesignController);
router.put("/update-design/:id", designController.updateDesignController);
router.delete("/delete-design/:id", designController.deleteDesignController);
export const designRoute = router;
//# sourceMappingURL=design.routes.js.map