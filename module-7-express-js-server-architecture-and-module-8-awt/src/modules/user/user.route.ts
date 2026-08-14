import { Router, type Request, type Response } from "express";
import { pool } from "../../db";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";


const router = Router();



router.post("/", userController.createUser)

router.get('/',auth(USER_ROLE.admin),userController.getUser)


router.get('/:id', userController.getUserById)


router.put("/:id", userController.putUser)


router.delete("/:id", userController.deleteUser)


export const userRouter = router;