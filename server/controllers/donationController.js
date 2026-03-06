const Donation = require("../models/Donation");

exports.createDonation = async (req, res) => {
    try {
        const { templeId, amount, message } = req.body;
        const donation = await Donation.create({
            userId: req.user.id,
            templeId,
            amount,
            message: message || ""
        });
        res.status(201).json({ message: "Donation successful 🙏", donation });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyDonations = async (req, res) => {
    try {
        const donations = await Donation.find({ userId: req.user.id })
            .populate("templeId", "templeName location")
            .sort({ donationDate: -1 });
        res.json(donations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllDonations = async (req, res) => {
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
