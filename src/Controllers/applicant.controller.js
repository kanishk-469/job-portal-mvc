import ApplicantModel from "../Models/applicant.model.js";

export default class ApplicantController {
  constructor() {
    this.applicantModel = new ApplicantModel();
    // this.applyJobById = this.applyJobById.bind(this)
  }

  applyJobById(req, res, next) {
    ///Also Upload a resume.pdf
    const { name, email, contact } = req.body;
    const { jobId } = req.params;
    const resumePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newApplicant = {
      name,
      email,
      contact,
      resumePath,
    };

    // console.log(name, email, contact, resumePath);

    try {
      const applicantAdded = this.applicantModel.newApplicantAdd(
        newApplicant,
        jobId
      );
      // return res.success(201).end("failed");
      // console.log(applicantAdded);

      // return res.status(201).json({
      //   message: "New Applicant has been created!!",
      //   newApplicant: applicantAdded,
      // });
      return res.redirect(`/jobs/${jobId}`);
    } catch (err) {
      console.log(err);
      console.log("Something went wrong");
    }
  }
}
