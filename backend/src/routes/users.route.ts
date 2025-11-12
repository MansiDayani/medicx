import UserController from "../controllers/users.controller";
import { verifyToken } from "../middleware/auth";
import { Router } from "express";

const router = Router();

router.post(`/signIn`, UserController.signInUser);
router.post(`/signIn/verify-otp`, verifyToken, UserController.signInOtpVarify);
router.post(`/resend-otp`, UserController.otpResend);
router.delete(`/logout/:id`, UserController.logOut);

const userRoutes = router;

export default userRoutes;
