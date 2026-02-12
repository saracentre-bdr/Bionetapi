const express = require("express");
const upload = require("../middleware/upload");
const router = express.Router();
const {
    insertObservation,
    getObservations,
    getObservationsByMobile,
    updateObservation,
    deleteObservation
} = require("../controllers/observationController");

// ✅ Routes
//router.post("/", insertObservation); 
// ✅ Insert Observation (single image)
router.post("/insertObservation", upload.single("picture"), insertObservation);
router.get("/", getObservations);          
router.post("/getObservationsByMobile", getObservationsByMobile); 
//router.put("/updateObservation", updateObservation); 
router.put("/updateObservation", upload.single("picture"), updateObservation);
router.delete("/deleteObservation", deleteObservation);
module.exports = router;