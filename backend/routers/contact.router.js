import express from "express";
import { contact } from "../controllers/contact.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { contactSchema } from "../validators/contact-validator.js";
const router=express.Router();


router.route("/contact").post(validate(contactSchema), contact);
export default router;