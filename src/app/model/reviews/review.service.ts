import type { IReview } from "./review.interface.js";
import { reviewModel } from "./review.model.js";

const createReviewService = async (payLoad: IReview) => {
  const existingReview = await reviewModel.findOne({ id: payLoad.id });
  if (existingReview) {
    const err: any = new Error("Review with this ID already exists");
    err.code = 409;
    throw err;
  }
  return await reviewModel.create(payLoad);
};

const getAllReviewService = async () => {
  return await reviewModel.find();
};

const getAReviewService = async (id: any) => {
  return await reviewModel.findById(id);
};

const updateReviewService = async (id: any, payLoad: Partial<IReview>) => {
  return await reviewModel.findByIdAndUpdate(
    id,
    { $set: payLoad },
    { new: true, runValidators: true }
  );
};

const deleteReviewService = async (id: string) => {
  return await reviewModel.findByIdAndDelete(id);
};

export const reviewService = {
  createReviewService,
  getAllReviewService,
  getAReviewService,
  updateReviewService,
  deleteReviewService,
};
