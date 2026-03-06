const Booking = require("../models/Booking");
const Donation = require("../models/Donation");
const Temple = require("../models/Temple");

exports.getAdminBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("slot")
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAdminDonations = async (req, res) => {
    try {
        const donations = await Donation.find()
            .populate("userId", "name email")
            .populate("templeId", "templeName location")
            .sort({ donationDate: -1 });
        res.json(donations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAdminTemples = async (req, res) => {
    try {
        const temples = await Temple.find().sort({ createdAt: -1 });
        res.json(temples);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createTemple = async (req, res) => {
    try {
        const temple = await Temple.create(req.body);
        res.status(201).json({ message: "Temple created successfully", temple });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateTemple = async (req, res) => {
    try {
        const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!temple) return res.status(404).json({ message: "Temple not found" });
        res.json({ message: "Temple updated successfully", temple });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteTemple = async (req, res) => {
    try {
        const temple = await Temple.findByIdAndDelete(req.params.id);
        if (!temple) return res.status(404).json({ message: "Temple not found" });
        res.json({ message: "Temple deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
