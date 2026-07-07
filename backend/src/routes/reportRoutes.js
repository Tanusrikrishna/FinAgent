const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getMonthlyReport,
    getYearlyReport
} = require("../controllers/reportController");

router.get("/monthly", protect, getMonthlyReport);

router.get("/yearly", protect, getYearlyReport);

module.exports = router;