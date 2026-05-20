import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = Router();

/**
 * POST api/auth/register
 */
authRouter.post('/register',authController.register);

/**
 * GET api/auth/get-me
 */
authRouter.get('/get-me', authMiddleware ,authController.getMe);

/**
 * POST api/auth/login
 */
authRouter.post('/login',authController.login);


export default authRouter;