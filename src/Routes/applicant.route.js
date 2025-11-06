import express from "express";
import ApplicantController from "../Controllers/applicant.controller.js";

const applicantController = new ApplicantController();

export const applicantRouter = express.Router();

applicantRouter.post("/:jobId", (req, res, next) =>
  applicantController.applyJobById(req, res, next)
);
