import { Router, type NextFunction, type Request, type Response } from "express";
import { userController } from "./user.controller.js";
import auth from "../../middleware/auth.js";
import { USER_ROLE } from "../../types/index.js";

const router = Router();



router.post("/", userController.createUser)
router.get("/", auth(USER_ROLE.admin, USER_ROLE.agent), userController.allUsers)
router.get("/:id", auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user), userController.singleUser)
router.put("/:id", auth(USER_ROLE.admin, USER_ROLE.user), userController.updateUser)
router.delete("/:id", userController.deleteuser)

export const userRoute = router;