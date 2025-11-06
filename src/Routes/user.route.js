import express from "express";
import UserController from "../Controllers/user.controller.js";

export const userRouter = express.Router();
const userController = new UserController();

userRouter.get("/register", userController.signUpPageFetch);

userRouter.post("/register", userController.signUpRecruiter);
userRouter.get("/login", userController.logInPageFetch);
userRouter.post("/login", userController.logInRecruiter);
userRouter.get("/logout", userController.logOutRecruiter);
