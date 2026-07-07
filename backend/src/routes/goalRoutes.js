const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createGoal,
    getGoals,
    getGoal,
    updateGoal,
    deleteGoal
} = require("../controllers/goalController");

router.post("/", protect, createGoal);
router.get("/", protect, getGoals);
router.get("/:id", protect, getGoal);
router.put("/:id", protect, updateGoal);
router.delete("/:id", protect, deleteGoal);

module.exports = router;