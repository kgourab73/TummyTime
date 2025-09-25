import express, { Router } from "express";
import { googleAuth, resetPassword, sendOtp, signIn, signOut, signUp, verifyOtp } from "../controllers/auth.controller.js";

const router=express.Router();

router.post("/signin",signIn);
router.post("/signup",signUp);
router.get("/signout",signOut);
router.post("/sendOtp",sendOtp);
router.post("/verifyOtp",verifyOtp);
router.post("/resetPassword",resetPassword);
router.post("/googleAuth",googleAuth)

export default router;

