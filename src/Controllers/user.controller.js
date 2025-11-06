import { ApplicationError } from "../error-handler/applicationError.js";
import UserModel from "../Models/user.model.js";
import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

export default class UserController {
  constructor() {
    this.userModel = new UserModel();
  }

  async signUpRecruiter(req, res, next) {
    try {
      const { name, email, password } = req.body;

      // ✅ Check if email already exists
      const existingUser = UserModel.GetAllRecruiters().find(
        (user) => user.email === email
      );

      if (existingUser) {
        console.warn("⚠️ Recruiter with this email already exists:", email);
        return res
          .status(400)
          .send("Email is already registered. Please login.");
        // Or: return res.redirect("/user/login");
      }

      // ✅ Hash password
      const encryptPassword = await bcrypt.hash(password, 10);

      const newUser = UserModel.SignUpRecruiter({
        name,
        email,
        password: encryptPassword,
      });
      console.log(newUser);
      // res.status(201).send(newUser);
      return res.redirect(`/user/login`); //only work with GET request method
    } catch (err) {
      console.error("❌ signUpRecruiter error:", err);
      throw new ApplicationError("Resource can't Created", 404);
    }
  }

  signUpPageFetch(req, res, next) {
    try {
      // return res.render("user-login");
      res.send("Go back to the login page, PRESS BACK ");
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Resource can't Created", 404);
    }
  }
  logInPageFetch(req, res, next) {
    try {
      return res.render("user-login");
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Resource can't Created", 404);
    }
  }
  async logInRecruiter(req, res, next) {
    try {
      const { email, password } = req.body;
      // console.log(email, password);

      ////Match the password with existing password
      const allUsers = UserModel.GetAllRecruiters();
      // console.log("Users from UserModel: " + allUsers);

      const foundUser = allUsers.find((user) => user.email === email);

      // console.log(" After find method runs: " + foundUser);

      if (!foundUser) {
        return res.status(400).send("Incorrect Credential");
      } else {
        // console.log("password" + foundUser.password);
        ///Comapare plaintext password with in-memory hashed password
        const isMatch = await bcrypt.compare(password, foundUser.password);
        // console.log("isMatch:" + isMatch);
        if (isMatch) {
          ////1.Create/Use session ID based user authentication(stateful
          ///communication establish b/w 2 parties client/server)
          /// and sends back session ID to client , then client stroes
          /// inside their browser's cookie..
          // Step-2, So, here we will attach information to session object
          // and In step 3 , then on other req, we will check user has
          // the correct session information or not(do it inside
          // auth.middleware.js file, the step 3)
          req.session.userEmail = email; // with this line of code automatically creates cookie on the browser
          req.session.user = foundUser.name; // with this line of code automatically creates cookie on the browser

          // console.log("coming from user.controller", req.session);
          // 2.Create token and send to client, another mechanism for user authentication
          // const token = jwt.sign(
          //   { userID: user.id, email: user.email },
          //   process.env.JWT_SECRET,
          //   { expiresIn: "1h" }
          // );

          return res.redirect("/jobs");
          // return res.render("list-all-jobs");
        } else {
          return res.status(400).send("Incorrect Credential");
        }
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong..!!");
    }
  }
  logOutRecruiter(req, res) {
    ////destroy the session object
    req.session.destroy((err) => {
      if (err) {
        console.log(err);
      } else {
        res.redirect("/user/login");
      }
    });
  }
}
