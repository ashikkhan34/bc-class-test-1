import express from "express";
import { pricingPlanController } from "./pricingPlan.controller.js";
import { auth, authorize } from "../middleware/auth.middleware.js";
const router = express.Router();
// Only admin can create plans
router.post("/create-pricingPlan", pricingPlanController.createPricingPlanController);
router.get("/", pricingPlanController.getAllPricingPlanController);
router.get("/:id", pricingPlanController.getAPricingPlanController);
router.put("/update-pricingPlan/:id", pricingPlanController.updatePricingPlanController);
router.delete("/delete-pricingPlan/:id", pricingPlanController.deletePricingPlanController);
export const pricingPlanRouter = router;
//# sourceMappingURL=pricingPlan.routes.js.map