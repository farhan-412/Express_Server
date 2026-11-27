import { Router, type NextFunction, type Request, type Response} from "express";
import { userController } from "./user.controller.js";
import auth from "../../middleware/auth.js";

const router = Router();

router.post("/", userController.createUser)
router.get("/",auth, userController.allUsers)
router.get("/:id", userController.singleUser)
router.put("/:id", userController.updateUser)
router.delete("/:id",userController.deleteuser)

export const userRoute = router;