const express = require("express");
const router = express.Router();
const Observation = require("../models/Observation");

/* =====================================================
   📊 DASHBOARD SUMMARY
   GET /api/reports/dashboard
   ===================================================== */
router.get("/dashboard", async (req, res) => {
  try {
    const totalUploads = await Observation.countDocuments();
    const pendingApprovals = await Observation.countDocuments({ status: "pending" });

    const kingdomCounts = await Observation.aggregate([
      { $group: { _id: "$kingdom", count: { $sum: 1 } } }
    ]);

    const kingdomStats = {
      Plantae: 0,
      Animalia: 0,
      Fungi: 0,
    };

    kingdomCounts.forEach(k => {
      if (kingdomStats[k._id] !== undefined) {
        kingdomStats[k._id] = k.count;
      }
    });

    res.json({
      success: true,
      data: {
        totalUploads,
        pendingApprovals,
        kingdomStats
      }
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* =====================================================
   📂 DRILL-DOWN: Kingdom -> Categories
   GET /api/reports/kingdom/:kingdom
   ===================================================== */
router.get("/kingdom/:kingdom", async (req, res) => {
  try {
    const { kingdom } = req.params;

    const categories = await Observation.aggregate([
      { $match: { kingdom } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      kingdom,
      categories
    });
  } catch (err) {
    console.error("Kingdom breakdown error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* =====================================================
   📈 CHART: Kingdom-wise
   GET /api/reports/charts/kingdom
   ===================================================== */
router.get("/charts/kingdom", async (req, res) => {
  try {
    const data = await Observation.aggregate([
      { $group: { _id: "$kingdom", count: { $sum: 1 } } }
    ]);

    res.json({ success: true, data });
  } catch (err) {
    console.error("Kingdom chart error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* =====================================================
   📈 CHART: Category-wise (per kingdom)
   GET /api/reports/charts/category/:kingdom
   ===================================================== */
router.get("/charts/category/:kingdom", async (req, res) => {
  try {
    const { kingdom } = req.params;

    const data = await Observation.aggregate([
      { $match: { kingdom } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({ success: true, data });
  } catch (err) {
    console.error("Category chart error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;