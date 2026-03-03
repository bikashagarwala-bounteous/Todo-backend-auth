import { Router } from "express";
import * as auth from "../controllers/auth.controller";

const router = Router();

router.post("/signup", auth.signup);
router.post("/login", auth.login);
router.post("/refresh", auth.refresh);
router.post("/logout", auth.logout);

export default router;