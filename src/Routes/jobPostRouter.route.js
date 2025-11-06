import express from "express";
import JobPostController from "../Controllers/jobPost.controller.js";

export const jobPostRouter = express.Router();

const jobPostController = new JobPostController();

jobPostRouter.get("/", jobPostController.fetchJobForm);
// jobPostRouter.post("/", jobPostController.postJob);
