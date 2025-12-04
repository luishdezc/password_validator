import { Router } from "express";
import { validatePassword } from "../controllers/passwordController.js";

const router = Router();

router.post("/validate", validatePassword);

export default router;
