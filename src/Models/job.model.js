import { applicants } from "./applicant.model.js";

export default class JobModel {
  constructor(
    id,
    logo,
    job_category,
    job_designation,
    job_location,
    company_name,
    salary,
    apply_by,
    skills_required,
    number_of_openings,
    job_posted,
    applicants,
    experience,
    employees,
    company_founded
  ) {
    this.id = id;
    this.logo = logo;
    this.job_category = job_category;
    this.job_designation = job_designation;
    this.job_location = job_location;
    this.company_name = company_name;
    this.salary = salary;
    this.apply_by = apply_by;
    this.skills_required = skills_required;
    this.number_of_openings = number_of_openings;
    this.job_posted = job_posted;
    this.applicants = applicants;
    this.experience = experience;
    this.employees = employees;
    this.company_founded = company_founded;
  }

  getAllJobs() {
    // console.log("inside Model");
    return jobs;
  }
  getJobById(id) {
    return jobs.filter((job, index) => job.id == id);
  }

  searchJobById(jobId) {
    // console.log(jobId);
    const job = jobs.find((job) => job.id == jobId);
    // console.log(job);
    return job;
  }

  updateJobById(
    jobId,
    job_category,
    job_designation,
    job_location,
    company_name,
    company_founded,
    employees,
    salary,
    number_of_openings,
    experience,
    skills_required,
    apply_by,
    logo
  ) {
    const existingjob = jobs.find((job) => job.id == jobId);

    const jobIndex = jobs.findIndex((job) => job.id == jobId);
    // const job = jobs.find((job) => job.id == jobId);
    const job_posted = Date.now().toLocaleString();
    let applicants = [...existingjob.applicants];
    // console.log("applicants", applicants);
    skills_required = skills_required || [];
    const updatedJob = new JobModel(
      jobId,
      logo,
      job_category,
      job_designation,
      job_location,
      company_name,
      salary,
      apply_by,
      skills_required,
      number_of_openings,
      job_posted,
      applicants,
      experience,
      employees,
      company_founded
    );
    // console.log(jobIndex);
    jobs.splice(jobIndex, 1, updatedJob);
    // console.log(jobs);
    // console.log(updatedJob);
    return updatedJob;
  }

  createNewJob(
    job_category,
    job_designation,
    job_location,
    company_name,
    company_founded,
    employees,
    salary,
    number_of_openings,
    experience,
    skills_required,
    apply_by,
    logo
  ) {
    const job_posted = Date.now().toLocaleString();
    let applicants = [];
    skills_required = skills_required || [];
    console.log("skills_required: ", skills_required);
    jobs.push(
      new JobModel(
        jobs.length + 1 /*This is not the best practice to create 
        id,conflict occurs, when we delete one job with id from array 
        and afterthat create a new id(menas new job)*/,
        logo,
        job_category,
        job_designation,
        job_location,
        company_name,
        salary,
        apply_by,
        skills_required,
        number_of_openings,
        job_posted,
        applicants,
        experience,
        employees,
        company_founded
      )
    );

    console.log(jobs);
  }

  numberOfApplicants(jobId) {
    const job = jobs.find((job, index) => job.id == jobId);
    return job.applicants;
  }

  deleteJobById(jobId) {
    try {
      console.log("Deleting Job ID:", jobId);

      const index = jobs.findIndex((job) => job.id == jobId);
      if (index === -1) {
        console.log("❌ Job not found");
        return false;
      }
      ////Also remove applicants from applicantsModel
      // 🧹 Delete applicants tied to this job
      for (let i = applicants.length - 1; i >= 0; i--) {
        if (applicants[i].jobId == jobId) {
          applicants.splice(i, 1);
        }
      }

      jobs.splice(index, 1); // ✅ removes the job in-place
      console.log("✅ Job deleted successfully");

      return jobs;
    } catch (err) {
      console.log(err);
      throw new Error("Something went wrong in In-momory Data storage!!");
    }
  }
}

export const jobs = [
  new JobModel(
    1,
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
    "Tech",
    "SDE III",
    "Bangalore",
    "Google",
    "25L-14L per year",
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toDateString(),
    ["React", "NodeJs", "Express", "MongoDB", "AI"],
    10,
    new Date().toDateString(),
    [
      {
        applicantId: 1,
        jobId: 1,
        name: "Kanishka Singh",
        email: "kanishk.singh469@gmail.com",
        contact: 7259278141,
        resumePath:
          "/uploads/resume-1753335249309-860707922-kanishka-mar24.pdf",
      },
      // {
      //   applicantId: 2,
      //   jobId: 1,
      //   name: "Kamal Singh",
      //   email: "kamal.singh469@gmail.com",
      //   contact: 6363282088,
      //   resumePath:
      //     "/uploads/resume-1753291309090-930720697-Confirmation_for_Booking_ID_#_1406425905.pdf",
      // },
    ],
    2,
    "1300++",
    1947
  ),
  new JobModel(
    2,
    "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    "Tech",
    "Full-Stack-Developer",
    "Bangalore",
    "Amazon",
    "25L-14L per year",
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toDateString(),
    ["React", "NodeJs", "Express", "MongoDB", "AI"],
    10,
    new Date().toDateString(),
    [
      // {
      //   applicantId: 1,
      //   jobId: 2,
      //   name: "Kanishka Singh",
      //   email: "kanishk.singh469@gmail.com",
      //   contact: 7259278141,
      //   resumePath:
      //     "/uploads/resume-1753291309090-930720697-Confirmation_for_Booking_ID_#_1406425905.pdf",
      // },
      // {
      //   applicantId: 2,
      //   jobId: 2,
      //   name: "Kamal Singh",
      //   email: "kamal.singh469@gmail.com",
      //   contact: 6363282088,
      //   resumePath:
      //     "/uploads/resume-1753291309090-930720697-Confirmation_for_Booking_ID_#_1406425905.pdf",
      // },
    ],
    2,
    "1300++",
    1950
  ),
];
