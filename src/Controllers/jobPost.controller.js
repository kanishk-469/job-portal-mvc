export default class JobPostController {
  constructor() {}

  fetchJobForm(req, res) {
    // console.log("Inside JobPostController");
    const userName = req.session.user || null;

    const user = userName ? { name: userName } : null;

    res.render("new-job", {
      locals: { user }, // this makes `<% if (locals.user)` valid
      user, // this makes `<%= user.name %>` work
    });
  }
}
