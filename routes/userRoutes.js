const express = require("express");
const router = express.Router();

const {
  registerUser,
  verifyOtp,
  loginUser,
  updateProfile,
  forgotPassword,
  resetPassword,
  viewProfile
} = require("../controllers/userController");

// User APIs
router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.put("/update-profile", updateProfile);
router.post("/view-profile", viewProfile);

module.exports = router;