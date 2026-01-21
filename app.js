import express from "express";
import userRoute from "./src/module/user/user.route.js";

const router = express.Router();

router.get("/user", userRoute);

export default router;
