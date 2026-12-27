import express from "express";
import { Currentuserdata } from "../controllers/Currentuserdata.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router= express.Router();

router.route("/user").get(authMiddleware, Currentuserdata);

export default router;