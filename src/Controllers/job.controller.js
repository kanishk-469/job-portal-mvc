import JobModel from "../Models/job.model.js";

export default class JobController {
  constructor() {
    this.JobModel = new JobModel();

    // Bind methods
    this.allJobLists = this.allJobLists.bind(this);
    this.retrieveJobById = this.retrieveJobById.bind(this);
    this.createJob = this.createJob.bind(this);
    this.getAllApplicants = this.getAllApplicants.bind(this);
  }

  allJobLists(req, res, next) {
    try {
      // console.log("inside controller");
      const allJobsData = this.JobModel.getAllJobs();
      // console.log(
      //   "inside controller",
      //   allJobsData,
      //   req.session.userEmail,
      //   req.session.user
      // );

      const userName = req.session.user || null;

      const user = userName
        ? { name: userName } // Mock a user object with `.name`
        : null;

      res.render("list-all-jobs", {
        jobs: allJobsData,
        locals: { user }, // this makes `<% if (locals.user)` valid
        user, // this makes `<%= user.name %>` work
      });
      // console.log(allJobsData);
      // res.status(200).json(allJobsData);
    } catch (err) {
      console.log(err);
      return res.status(200).send("Something went wrong");
    }
  }
  createJob(req, res) {
    console.log("inside createJob of job.controller");

    const {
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
    } = req.body;

    // const logo = req.file ? `/src/uploads/${req.file.filename}` : null;
    const logo = req.file ? `/uploads/${req.file.filename}` : null;

    ////Now store all the job details inside the jobs array inside JobModel
    const newJob = this.JobModel.createNewJob(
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
    );

    const allJobsData = this.JobModel.getAllJobs();

    const userName = req.session.user || null;

    const user = userName
      ? { name: userName } // Mock a user object with `.name`
      : null;

    res.render("list-all-jobs", {
      jobs: allJobsData,
      locals: { user }, // this makes `<% if (locals.user)` valid
      user, // this makes `<%= user.name %>` work
    });
  }

  retrieveJobById(req, res, next) {
    const { id } = req.params;

    const user = req.session.user || null;

    // const user = userName ? { name: userName } : null;
    // console.log("id", id);
    const data = this.JobModel.getJobById(id);
    // console.log(data);
    return res.render("job-details", {
      data: data[0],
      user: { user },
      locals: { user },
    });
  }

  getAllApplicants(req, res) {
    const { jobId } = req.params;

    const userName = req.session.user || null;

    const user = userName ? { name: userName } : null;
    const totalApplicants = this.JobModel.numberOfApplicants(jobId);
    console.log(totalApplicants);

    res.render("all-applicants", {
      allApplicants: totalApplicants,
      locals: { user },
      user,
    });
  }

  editJobById(req, res) {
    try {
      const { jobId } = req.params;

      const userName = req.session.user || null;

      const user = userName ? { name: userName } : null;
      ///search that job with jobId inside jobs array
      const searchedJob = this.JobModel.searchJobById(jobId);
      // console.log(searchedJob);
      return res.render("update-job", {
        job: searchedJob,
        locals: { user },
        user,
      });
    } catch (err) {
      console.log(err);
    }
  }
  updateJobById(req, res) {
    try {
      const { jobId } = req.params;

      const {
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
      } = req.body;

      // const logo = req.file ? `/src/uploads/${req.file.filename}` : null;
      const logo = req.file ? `/uploads/${req.file.filename}` : null;

      ////Now store all the job details inside the jobs array inside JobModel
      const updatedJob = this.JobModel.updateJobById(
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
      );

      const allJobsData = this.JobModel.getAllJobs();

      const userName = req.session.user || null;

      const user = userName
        ? { name: userName } // Mock a user object with `.name`
        : null;
      console.log(allJobsData);
      console.log(updatedJob);
      res.render("list-all-jobs", {
        jobs: allJobsData,
        locals: { user }, // this makes `<% if (locals.user)` valid
        user, // this makes `<%= user.name %>` work
      });
    } catch (err) {
      console.log(err);
    }
  }
  deleteJobById(req, res) {
    try {
      const { jobId } = req.params;

      this.JobModel.deleteJobById(jobId);

      res.redirect("/jobs");
    } catch (err) {
      console.log(err);
    }
  }
}
