import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/login",authController.logincontroller);
router.post("/refreshtoken",authController.refreshtoken);


export const loginRouter = router;