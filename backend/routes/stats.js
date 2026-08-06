const express = require("express");

const router = express.Router();

const requireAuth = require("../middleware/auth");  

const {
  getStats,
  getWeeklyStats
} = require("../controllers/statsController");

router.use(requireAuth);  

router.get("/", getStats);
router.get("/weekly", getWeeklyStats);

module.exports = router;