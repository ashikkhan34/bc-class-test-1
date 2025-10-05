import { reviewService } from "./review.service.js";
const createReviewController = async (req, res) => {
    try {
        const reviews = await reviewService.createReviewService(req.body);
        res.status(201).json({
            message: 'review created',
            success: true,
            data: reviews
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllReviewController = async (req, res) => {
    try {
        const reviews = await reviewService.getAllReviewService();
        if (!reviews)
            return res.status(404).json({ message: 'review not found', success: false });
        res.status(201).json({
            message: 'review created',
            success: true,
            data: reviews
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAReviewController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const reviews = await reviewService.getAllReviewService();
        if (!reviews)
            return res.status(404).json({ message: 'review not found', success: false });
        res.status(201).json({
            message: 'get all review',
            success: true,
            data: reviews
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updateReviewController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const reviews = await reviewService.updateReviewService(id, req.body);
        if (!reviews)
            return res.status(404).json({ message: 'review not found', success: false });
        res.status(201).json({
            message: 'review updated',
            success: true,
            data: reviews
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deleteReviewController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const reviews = await reviewService.deleteReviewService(id);
        if (!reviews)
            return res.status(404).json({ message: 'review not found', success: false });
        res.status(201).json({
            message: 'review deleted',
            success: true,
            data: reviews
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const reviewController = {
    createReviewController,
    getAllReviewController,
    getAReviewController,
    updateReviewController,
    deleteReviewController
};
//# sourceMappingURL=review.controller.js.map