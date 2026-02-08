const User = require("../models/UserRegistration.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendEmail } = require("../utils/mailer");

const JWT_SECRET = "MY_SUPER_SECRET_KEY"; // move to .env later

// 📧 Generate OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// 🟢 Register
exports.registerUser = async (req, res) => {
  try {
    const {
      u_name,
      u_email,
      u_password,
      u_mobile_number,
      u_designation,
      State,
      panchayath,
      u_address
    } = req.body;

    // ✅ Basic validation
    if (!u_name || !u_email || !u_password || !u_mobile_number) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    // ✅ Check if user already exists
    const existing = await User.findOne({ u_email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔐 Hash password
    const hashed = await bcrypt.hash(u_password, 10);
     console.log("DB password rajeev:", hashed);

    // 🔢 Generate OTP
    const otp = generateOTP();

    // 🧾 Create user
    const user = new User({
      u_name,
      u_email,
      u_password: hashed,
      u_mobile_number,
      u_designation,
      State,
      panchayath,
      u_address,
      otp,
      otp_status: "verified"
    });

    await user.save();

    // ⚠️ For now returning OTP (later send via SMS/Email)
    res.json({
      success: true,
      message: "Registered successfully. Please verify OTP.",
      otp
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// 🔐 Login with Email OR Mobile (HASHED password)
exports.loginUser = async (req, res) => {
  try {
    const { loginId, u_password } = req.body;

    if (!loginId || !u_password) {
      return res.status(400).json({
        success: false,
        message: "Login ID and password are required"
      });
    }

    // 🔍 Find user by email OR mobile
    const user = await User.findOne({
      $or: [
        { u_email: loginId },
        { u_mobile_number: loginId }
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 🔐 Compare plain password with hashed password in DB
    console.log("DB hash:", user.u_password);
    console.log("Entered password:", u_password);

    const isMatch = await bcrypt.compare(u_password, user.u_password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password"
      });
    }

    // 🧹 Remove password before sending response
    const userObj = user.toObject();
    delete userObj.u_password;

    return res.json({
      success: true,
      message: "Login successful",
      user: userObj
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};




// ✅ Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { u_email, otp } = req.body;

    if (!u_email || !otp) {
      return res.status(400).json({ success: false, message: "Email and OTP are required" });
    }

    const user = await User.findOne({ u_email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (user.otp && user.otp.trim() === otp.trim()) {
      user.otp_status = "verified";
      user.otp = "";
      await user.save();
      return res.json({ success: true, message: "OTP verified" });
    } else {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

  } catch (err) {
    console.error("OTP verification error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// Update Profile by Email or Mobile
exports.updateProfile = async (req, res) => {

  //console.log("am Update profile");


  try {
    const { loginId } = req.body; // email or mobile number

    if (!loginId) {
      return res.status(400).json({ success: false, message: "loginId is required" });
    }

    // 🔍 Find user by email or mobile
    const user = await User.findOne({
      $or: [
        { u_email: loginId },
        { u_mobile_number: loginId }
      ]
    });

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // 🔄 Update user
    Object.assign(user, req.body); // updates all fields passed in body
    await user.save();

    const userObj = user.toObject();
    delete userObj.u_password;

    res.json({ success: true, message: "Profile updated successfully", user: userObj });

  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// View Profile by Email or Mobile
exports.viewProfile = async (req, res) => {
  try {
    const { loginId } = req.body; // loginId = email or mobile number

    if (!loginId) {
      return res.status(400).json({ success: false, message: "loginId (email or mobile) is required" });
    }

    // 🔍 Find user by email or mobile
    const user = await User.findOne({
      $or: [
        { u_email: loginId },
        { u_mobile_number: loginId }
      ]
    });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // 🧹 Remove sensitive info
    const userObj = user.toObject();
    delete userObj.u_password;
    delete userObj.otp;

    res.json({
      success: true,
      message: "User profile fetched successfully",
      user: userObj
    });

  } catch (err) {
    console.error("View profile error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};

// 🔁 Forgot Password (send OTP via email)
exports.forgotPassword = async (req, res) => {
  try {
    const { u_email } = req.body;
    if (!u_email) return res.status(400).json({ success: false, message: "Email is required" });

    const user = await User.findOne({ u_email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const otp = generateOTP();
    user.otp = otp;
    user.otp_status = "pending";
    await user.save();

    // Send OTP via email
    await sendEmail(
      u_email,
      "Password Reset OTP",
      `Your OTP for password reset is: ${otp}. Please use this to reset your password.`
    );

    res.json({ success: true, message: "OTP sent to your email" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ success: false, message: "Failed to send OTP", error: err.message });
  }
};

// 🔁 Reset Password using OTP
exports.resetPassword = async (req, res) => {
  try {
    const { u_email, otp, newPassword } = req.body;
    if (!u_email || !otp || !newPassword) {
      return res.status(400).json({ success: false, message: "Email, OTP and new password are required" });
    }

    const user = await User.findOne({ u_email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (user.otp !== otp) return res.status(400).json({ success: false, message: "Invalid OTP" });

    // Hash the new password and save
    const hashed = await bcrypt.hash(newPassword, 10);
    user.u_password = hashed;
    user.otp = "";
    user.otp_status = "verified";
    await user.save();

    // Optionally send confirmation email
    await sendEmail(
      u_email,
      "Password Reset Successful",
      "Your password has been reset successfully. You can now login with your new password."
    );

    res.json({ success: true, message: "Password reset successfully" });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ success: false, message: "Failed to reset password", error: err.message });
  }
};