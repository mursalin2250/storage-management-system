import express from "express";
import { userLogin } from "./user.controller.js";

const router = express.Router();

router.post("/login", userLogin);

export default router;
