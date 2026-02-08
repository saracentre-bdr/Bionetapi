const Observation = require("../models/Observation");
// // 🟢 Insert Observation
// exports.insertObservation = async (req, res) => {
//   try {
//     const observation = new Observation(req.body);
//     await observation.save();
//     res.json({ success: true, message: "Observation added", observation });
//   } catch (err) {
//     console.error("Insert error:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// 🟢 Insert Observation with Image
exports.insertObservation = async (req, res) => {
  try {
    const image = req.file ? req.file.path : ""; // single image path
    const observation = new Observation({
      ...req.body,
      picture: image
    });
    await observation.save();
    res.json({ success: true, message: "Observation added", observation });
  } catch (err) {
    console.error("Insert error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// 🔹 Update Observation with Image
exports.updateObservation = async (req, res) => {
  try {
    const { id, u_mobile_number, ...updateData } = req.body;

    if (!id || !u_mobile_number) {
      return res.status(400).json({ success: false, message: "ID and mobile number required" });
    }

    const observation = await Observation.findOne({ _id: id, uploaded_mobile: u_mobile_number });
    if (!observation) return res.status(404).json({ success: false, message: "Observation not found or unauthorized" });

    // Update image if uploaded
    if (req.file) observation.picture = req.file.path;

    Object.assign(observation, updateData);
    await observation.save();

    res.json({ success: true, message: "Observation updated", observation });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// 🔹 Get all Observations
exports.getObservations = async (req, res) => {
  try {
    const observations = await Observation.find();
    res.json({ success: true, observations });
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// 🔹 Get single Observation by ID and user mobile

// 🔹 Get all Observations by Mobile Number
exports.getObservationsByMobile = async (req, res) => {
  try {
    const { u_mobile_number } = req.body; // Mobile number used during registration

    if (!u_mobile_number) {
      return res.status(400).json({ success: false, message: "User mobile number is required" });
    }

    // Find all observations uploaded by this mobile number
    const observations = await Observation.find({ uploaded_mobile: u_mobile_number });

    if (!observations || observations.length === 0) {
      return res.status(404).json({ success: false, message: "No observations found for this mobile number" });
    }

    res.json({ success: true, observations });
  } catch (err) {
    console.error("Fetch by mobile error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// 🔹 Update Observation by ID and user mobile
// 🔹 Update Observation by ID & Mobile Number (JSON body)
// exports.updateObservation = async (req, res) => {
//   try {
//     const { id, u_mobile_number, ...updateData } = req.body;

//     if (!id) {
//       return res.status(400).json({ success: false, message: "Observation ID is required" });
//     }
//     if (!u_mobile_number) {
//       return res.status(400).json({ success: false, message: "User mobile number is required" });
//     }

//     // Update only if uploaded_mobile matches
//     const updated = await Observation.findOneAndUpdate(
//       { _id: id, uploaded_mobile: u_mobile_number },
//       updateData,
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({ success: false, message: "Observation not found or unauthorized" });
//     }

//     res.json({ success: true, message: "Observation updated", observation: updated });
//   } catch (err) {
//     console.error("Update error:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// 🔹 Delete Observation by ID & Mobile Number (JSON body)
exports.deleteObservation = async (req, res) => {
  try {
    const { id, u_mobile_number } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Observation ID is required" });
    }
    if (!u_mobile_number) {
      return res.status(400).json({ success: false, message: "User mobile number is required" });
    }

    // Delete only if uploaded_mobile matches
    const deleted = await Observation.findOneAndDelete({
      _id: id,
      uploaded_mobile: u_mobile_number
    });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Observation not found or unauthorized" });
    }

    res.json({ success: true, message: "Observation deleted" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};