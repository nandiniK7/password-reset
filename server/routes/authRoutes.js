const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  forgotPassword,
  verifyResetToken,
  resetPassword,
} = require("../controllers/authController");

// Register -> Login -> Forgot Password -> Reset Password.
// Login checks credentials only: no session/JWT is issued.
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.get("/verify-reset-token/:token", verifyResetToken);
router.post("/reset-password/:token", resetPassword);

module.exports = router;
