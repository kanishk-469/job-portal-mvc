import express from "express";
import path from "path";
import { configDotenv } from "dotenv";
import { fileURLToPath } from "url";
// import multer from "multer";
import expressEjsLayouts from "express-ejs-layouts";
import { jobRouter } from "./src/Routes/job.route.js";
import { applicantRouter } from "./src/Routes/applicant.route.js";
import { userRouter } from "./src/Routes/user.route.js";
import { ApplicationError } from "./src/error-handler/applicationError.js";
import session from "express-session";
import { fileUpload } from "./src/middlewares/file-upload.middleware.js";
import { jobPostRouter } from "./src/Routes/jobPostRouter.route.js";
import { authUsingSession } from "./src/middlewares/authUsingSession.middleware.js";

const server = express();

configDotenv();
const PORT = process.env.PORT;

/*Step-1, Session Configuration at applicational level, by doing this
this session is applied to all the request which is coming from client*/
/*
Here is what each option means:
● secret: A string used to sign the session ID cookie to prevent tampering.
● resave: Specifies whether the session should be saved back to the session
store on each request.
● saveUninitialized: Determines if an uninitialized session should be saved to
the session store.
● cookie: Configures the session cookie options. {secure:false} ,
means i can send session id to unsecure http protocol where https 
is not present
*/
server.use(
  session({
    secret: "secretKeyalphabetagama",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

///Application level middleware configuration i am doing here or Entry Level configuration
/////Template Engine for dynamic embed JS to html page. Change to .ejs page on server
server.use(expressEjsLayouts);
server.set("view engine", "ejs");
server.set("views", path.resolve("src", "views"));

// Reconstruct __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
server.use(
  express.static(path.join(__dirname, "public"))
); /*Here i have given client to access all files inside public folder*/

// server.use(expressEjsLayouts());
// server.set("view engine", "ejs");
// server.set("views", path.join(path.resolve("views"), "layouts"));

// Body parsers
server.use(express.urlencoded({ extended: true })); // <== for HTML form data
server.use(express.json()); // <== for JSON bodies

// default get requires
server.get("/", (req, res, next) => {
  try {
    res.render("landing-page");
  } catch (err) {
    console.log(err);
  }
});

////set routes using express router module
server.use("/jobs", jobRouter);
server.use("/job", jobRouter);
server.use("/postjob", authUsingSession, jobPostRouter);
server.use(
  "/apply",
  fileUpload.single("resume") /* middleware to handle file*/,
  applicantRouter
);
// server.use("/user", userRouter);
server.use("/user", userRouter);

////error handling at application/entry point
//////Error Handler Middleware, should be at Last position
server.use((err, req, res, next) => {
  console.log(err);

  //for duplicate email error handle
  if (err.code === 11000) {
    return res.status(400).json({ Email: "Email Already Exit.!" });
  }

  //For Application Level ERROR
  //Now we need to check, instanceof is a keyword in JS, which tells us instance of this type
  if (err instanceof ApplicationError) {
    res.status(err.code).send(err.message);
  }

  //Also I can log those errors and store in logs or log file
  //Server Error
  res.status(500).send("Something went Wrong!! Please try again later!");
});

////Last position where non of the above path matches, we need to send response, "Resource not found"
/// Basically "API Not Found"
///4. Middleware to handle 404 requests.(path mismatched)
server.use((req, res) => {
  res.status(404).render("404");
  // .send(
  //   "API Not Found!! Please check our documentation for more information at URL:http://localhost:8080/api-docs"
  // );
  // .json({
  //   success: false,
  //   error: `Invalid Path ${req.originalUrl}`,
  //   message:
  //     "API Not Found!! Please check our documentation for more information at URL:http://localhost:8080/api-docs",
  // });
});

server.listen(PORT, () => {
  console.log(`Server is listening at port number: ${PORT}`);
});
