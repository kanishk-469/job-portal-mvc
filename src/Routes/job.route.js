import express from "express";
import JobController from "../Controllers/job.controller.js";
import { fileUpload } from "../middlewares/file-upload.middleware.js";
import { authUsingSession } from "../middlewares/authUsingSession.middleware.js";

const jobController = new JobController();

export const jobRouter = express.Router();

jobRouter.get("/", jobController.allJobLists);
// jobRouter.post("/");
jobRouter.get(
  "/applicants/:jobId",
  authUsingSession,
  jobController.getAllApplicants
);
jobRouter.get("/:id", jobController.retrieveJobById);

jobRouter.post("/", fileUpload.single("logo"), jobController.createJob);

jobRouter.get("/update/:jobId", (req, res) => {
  jobController.editJobById(req, res);
});

////To control the "this" keyword behaviour
jobRouter.post("/update/:jobId", fileUpload.single("logo"), (req, res) => {
  jobController.updateJobById(req, res);
});

jobRouter.get("/delete/:jobId", (req, res) => {
  jobController.deleteJobById(req, res);
});
