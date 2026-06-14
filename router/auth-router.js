import { Router } from "express";
import * as authController from "../controllers/auth-contoller.js"
const router = Router()

router.get("/", (authController.home))
router.route("/register").get(authController.register)
router.route("/login").post(authController.login)

export const authRouter = router;