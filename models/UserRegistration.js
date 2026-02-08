const mongoose = require("mongoose");

const UserRegistrationSchema = new mongoose.Schema({
  u_name: String,
  u_password: String,
  u_email: { type: String, unique: true },
  u_mobile_number: String,
  otp: String,
  otp_status: { type: String, default: "pending" },
  token: String,
  u_status: { type: String, default: "active" },
  u_designation: String,
  State: String,
  panchayath: String,
  u_address: String,
  profile_status: { type: String, default: "incomplete" }
}, { timestamps: true });

module.exports = mongoose.model("UserRegistration", UserRegistrationSchema);