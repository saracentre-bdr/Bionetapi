const mongoose = require("mongoose");

const observationSchema = new mongoose.Schema({
  state: String,
  district: String,
  block: String,
  panchayath: String,
  village: String,
  kingdom: String,
  species_name: String,
  botanical_name: String,
  local_name: String,
  endemic: String,
  description: String,
  latitude: String,
  longitude: String,
  address: String,
  picture: String, // Array of image URLs or file paths
  created_date: { type: Date, default: Date.now },
  notes: String,
  visibility: { type: String, default: "Visible" },
  approval_status: { type: String, default: "Pending" },
  licenses: { type: String, default: "Yes" },
  uploaded_by: String,
  uploaded_mobile: String,
  wrong_data_status: { type: String, default: "Pending" },
  verification_status: { type: String, default: "Pending" }
});

// ✅ Correct export for CommonJS
module.exports = mongoose.model("Observation", observationSchema);