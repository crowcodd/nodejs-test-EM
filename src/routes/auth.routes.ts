import { Router, type Request, type Response } from "express";
import { validate } from "../utils/zodValidation";
import { loginSchema, registerSchema } from "../dtos/auth.dto";
import {
  handleAuthentication,
  handleRegister,
} from "../controllers/auth.controller";

const router = Router();

router.post("/register", validate(registerSchema), handleRegister);
router.post("/login", validate(loginSchema), handleAuthentication);

export default router;
