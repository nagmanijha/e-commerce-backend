import express from "express";
import {
  login,
  register,
  isAuth,
} from "../controllers/user.controller.js";

import authUser from "../middlewares/authUser.js";

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/is-auth", authUser, isAuth);


export default userRouter;