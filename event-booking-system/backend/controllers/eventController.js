const Event = require("../models/Event");

// CREATE EVENT (Admin)
const createEvent = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("USER:", req.user);

    const event = await Event.create({
      ...req.body,
      availableSeats: req.body.totalSeats,
      createdBy: req.user._id // 👈 Save only user ID
    });

    res.status(201).json(event);

  } catch (error) {
    console.log("ERROR:", error); // 👈 Helps debug
    res.status(500).json({ message: error.message });
  }
};

// GET ALL EVENTS
const getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events" });
  }
};

module.exports = { createEvent, getEvents };