const express = require("express");
const upload = require("../middleware/upload");
const router = express.Router();

const {
  insertObservation,
  getObservations,
  getObservationsByMobile,
  updateObservation,
  deleteObservation,
} = require("../controllers/observationController");

// Insert
router.post("/insertObservation", upload.single("picture"), insertObservation);

// Others
router.get("/", getObservations);
router.post("/getObservationsByMobile", getObservationsByMobile);
router.put("/updateObservation", upload.single("picture"), updateObservation);
router.delete("/deleteObservation", deleteObservation);

module.exports = router;