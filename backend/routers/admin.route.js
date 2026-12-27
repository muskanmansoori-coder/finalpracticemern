import express from "express";
import { adminUsersController, deleteuserbyadmin, singleUserController, updatesingleUserController } from "../controllers/Adminusers.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { adminMiddleware } from "../middleware/admin.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { updateSchema } from "../validators/auth-validator.js";
import { adminContactssController, deletecontactbyadmin } from "../controllers/Admincontacts.controller.js";

const router = express.Router();


router.route("/adminusers").get(authMiddleware,adminMiddleware, adminUsersController);
router.route("/adminusers/:id").get(authMiddleware,adminMiddleware, singleUserController);
router.route("/adminusers/update/:id").patch(validate(updateSchema), authMiddleware,adminMiddleware, updatesingleUserController);
router.route("/adminusers/delete/:id").delete(authMiddleware,adminMiddleware,deleteuserbyadmin);
router.route("/admicontacts").get(authMiddleware,adminMiddleware, adminContactssController);
router.route("/admincontacts/delete/:id").delete(authMiddleware,adminMiddleware, deletecontactbyadmin);
export default router;