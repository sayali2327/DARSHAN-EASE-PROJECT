const express = require("express");
const router = express.Router();
const {
    getAdminBookings,
    getAdminDonations,
    getAdminTemples,
    createTemple,
    updateTemple,
    deleteTemple
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.use(protect, allowRoles("ADMIN"));

router.get("/bookings", getAdminBookings);
router.get("/donations", getAdminDonations);
router.get("/temples", getAdminTemples);
router.post("/temples", createTemple);
router.put("/temples/:id", updateTemple);
router.delete("/temples/:id", deleteTemple);

module.exports = router;
