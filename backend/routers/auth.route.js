import express from "express";
import {home,register, login} from "../controllers/auth.controller.js"
import { validate } from "../middleware/validate.middleware.js";
import { signupSchema,signinSchema } from "../validators/auth-validator.js";
const router=express.Router();

router.route("/register").post(validate(signupSchema), register);
router.route("/login").post(validate(signinSchema), login);
router.route("/").get(home);
export default router;