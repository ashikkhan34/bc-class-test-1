import { reviewModel } from "./review.model.js";
const createReviewService = async (payLoad) => {
    const existingReview = await reviewModel.findOne({ id: payLoad.id });
    if (existingReview) {
        const err = new Error("Review with this ID already exists");
        err.code = 409;
        throw err;
    }
    return await reviewModel.create(payLoad);
};
const getAllReviewService = async () => {
    return await reviewModel.find();
};
const getAReviewService = async (id) => {
    return await reviewModel.findById(id);
};
const updateReviewService = async (id, payLoad) => {
    return await reviewModel.findByIdAndUpdate(id, { $set: payLoad }, { new: true, runValidators: true });
};
const deleteReviewService = async (id) => {
    return await reviewModel.findByIdAndDelete(id);
};
export const reviewService = {
    createReviewService,
    getAllReviewService,
    getAReviewService,
    updateReviewService,
    deleteReviewService,
};
//# sourceMappingURL=review.service.js.map