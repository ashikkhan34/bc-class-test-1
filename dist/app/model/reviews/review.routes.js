import express from "express";
import { reviewController } from "./review.controller.js";
import { auth } from "../middleware/auth.middleware.js";
const router = express.Router();
// Only logged-in users can post review
router.post("/create-review", reviewController.createReviewController);
router.get("/", reviewController.getAllReviewController);
router.get("/:id", reviewController.getAReviewController);
router.put("/update-review/:id", reviewController.updateReviewController);
router.delete("/delete-review/:id", reviewController.deleteReviewController);
export const reviewRouter = router;
//# sourceMappingURL=review.routes.js.map