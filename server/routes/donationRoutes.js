const express = require("express");
const router = express.Router();
const { createDonation, getMyDonations, getAllDonations } = require("../controllers/donationController");
const { protect } = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.post("/", protect, createDonation);
router.get("/user", protect, getMyDonations);
router.get("/admin", protect, allowRoles("ADMIN"), getAllDonations);

module.exports = router;
