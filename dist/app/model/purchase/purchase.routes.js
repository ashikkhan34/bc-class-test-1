import express from "express";
import { purchaseController } from "./purchase.controller.js";
import { auth } from "../middleware/auth.middleware.js";
const router = express.Router();
// Only logged-in user can buy design or view their purchases
router.post("/create-purchase", auth, purchaseController.createPurchaseController);
router.get("/", auth, purchaseController.getAllPurchaseController);
router.get("/:id", purchaseController.getAPurchaseController);
router.put("/update-purchase/:id", purchaseController.updatePurchaseController);
router.delete("/delete-purchase/:id", purchaseController.deletePurchaseController);
export const purchaseRoute = router;
//# sourceMappingURL=purchase.routes.js.map