///Data structure , In - memory data storage, not persistent

import { jobs } from "./job.model.js";

export default class ApplicantModel {
  constructor(applicantId, jobId, name, email, contact, resumePath) {
    this.applicantId = applicantId;
    this.jobId = jobId;
    this.name = name;
    this.email = email;
    this.contact = contact;
    this.resumePath = resumePath;
  }

  newApplicantAdd(newApplicant, jobId) {
    try {
      // console.log(newApplicant, jobId);
      const newCandidate = new ApplicantModel(
        applicants.length + 1,
        jobId,
        newApplicant.name,
        newApplicant.email,
        newApplicant.contact,
        newApplicant.resumePath
      );

      ////also add newCandidate details to JobModel file,
      //// add to jobs.applicants array

      const findJobById = jobs.find((job, index) => job.id == jobId);
      const applicantArray = findJobById.applicants;
      // console.log(findJobById);

      applicantArray.push(newCandidate);
      // console.log(applicantArray);
      // console.log(jobs);
      // console.log(findJobById);

      applicants.push(newCandidate);
      // console.log(applicants);
      return newCandidate;
    } catch (err) {
      console.log(err);
      console.log("Something went wrong in In memory database");
    }
  }
  getApplicants() {
    return applicants;
  }
}

// export const applicants = [];
export const applicants = [
  new ApplicantModel(
    {
      applicantId: 1,
      jobId: 1,
      name: "Kanishka Singh",
      email: "kanishk.singh469@gmail.com",
      contact: 7259278141,
      resumePath: "/uploads/resume-1753335249309-860707922-kanishka-mar24.pdf",
    }
    //   ),
    //   new ApplicantModel(
    //     2,
    //     33,
    //     "Kamal Singh",
    //     "kamal.singh469@gmail.com",
    //     6363282088,
    //     "/uploads/resume-1753291309090-930720697-Confirmation_for_Booking_ID_#_1406425905.pdf"
  ),
];
