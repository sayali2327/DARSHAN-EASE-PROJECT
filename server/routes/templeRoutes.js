const express = require("express");
const router = express.Router();
const {
  createTemple,
  getAllTemples
} = require("../controllers/templeController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", getAllTemples);
router.post("/", protect, createTemple);

module.exports = router;