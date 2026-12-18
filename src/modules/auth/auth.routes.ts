import {Router} from "express";
import {validateBody} from "../../middlewares/validate.middleware";
import {loginSchema, registerSchema} from "./auth.schema";
import {login, register} from "./auth.controller";

const router = Router();

router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);

export default router;
