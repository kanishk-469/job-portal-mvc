// import multer from "multer";

import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

// const storageConfig = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "public/images/");
//   },
//   filename: (req, file, cb) => {
//     const name = Date.now() + "-" + file.originalname;
//     cb(null, name);
//   },
// });

// export const uploadFile = multer({
//   storage: storageConfig,
// });

/**
 * npm i multer , 3rd party module which help us to
 * read multipart form data like text , number as well
 * as file (.pdf, .png , .jpg etc ), on server side.
 *  req.body , req.file , add as a middleware
 *  */

// Reconstruct __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/*
__filename = /Users/you/project/src/middlewares/file-upload.middleware.js
__dirname  = /Users/you/project/src/middlewares
*/

const storageConfig = multer.diskStorage({
  destination: path.join(__dirname, "../../public/uploads"), // ✅ inside public now

  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${unique}-${safeName}`);
  },
});

export const fileUpload = multer({ storage: storageConfig });

//// multer setup for recieving "multipart/form-data" , files are in binary form,ex:- .pdf ,.png file etc
// const storage = multer.diskStorage({
//   destination: path.join(__dirname, "/src/uploads"),
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
//   },
// });

// const upload = multer({ storage });
