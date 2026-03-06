const Booking = require("../models/Booking");
const DarshanSlot = require("../models/DarshanSlot");

exports.createBooking = async (req, res) => {
  try {
    const { slotId, numberOfDevotees } = req.body;

    const slot = await DarshanSlot.findById(slotId);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (slot.availableSeats < numberOfDevotees) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    const totalAmount = slot.price * numberOfDevotees;

    slot.availableSeats -= numberOfDevotees;
    await slot.save();

    const booking = await Booking.create({
      user: req.user.id,
      slot: slotId,
      numberOfDevotees,
      totalAmount
    });

    res.status(201).json({
      message: "Booking successful 🎉",
      booking
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("slot")
      .populate("user");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    const slot = await DarshanSlot.findById(booking.slot);

    slot.availableSeats += booking.numberOfDevotees;
    await slot.save();

    await booking.deleteOne();

    res.json({ message: "Booking cancelled successfully ✅" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};