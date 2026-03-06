const express = require("express");
const router = express.Router();

const {
  createSlot,
  getAllSlots,
  updateSlot,
  deleteSlot
} = require("../controllers/slotController");

const { protect } = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.get("/", getAllSlots);
router.post("/", protect, allowRoles("ORGANIZER", "ADMIN"), createSlot);
router.put("/:id", protect, allowRoles("ORGANIZER", "ADMIN"), updateSlot);
router.delete("/:id", protect, allowRoles("ORGANIZER", "ADMIN"), deleteSlot);

module.exports = router;