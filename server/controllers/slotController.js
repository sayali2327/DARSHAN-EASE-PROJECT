const DarshanSlot = require("../models/DarshanSlot");

exports.createSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.create(req.body);
    res.status(201).json({
      message: "Darshan slot created successfully",
      slot
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllSlots = async (req, res) => {
  try {
    const slots = await DarshanSlot.find().populate("temple");
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    res.json({ message: "Slot updated successfully", slot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findByIdAndDelete(req.params.id);
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    res.json({ message: "Slot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};