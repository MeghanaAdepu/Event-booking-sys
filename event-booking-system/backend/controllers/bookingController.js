const Booking = require("../models/Booking");
const Event = require("../models/Event");

// BOOK EVENT
const bookEvent = async (req, res) => {
  try {
    const { eventId, tickets } = req.body;

    // 1. Find event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // 2. Check availability
    if (event.availableSeats < tickets) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    // 3. Reduce seats
    event.availableSeats -= tickets;
    await event.save();

    // 4. Create booking
    const booking = await Booking.create({
      user: req.user,
      event: eventId,
      tickets
    });

    res.status(201).json({
      message: "Booking successful",
      booking
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user })
      .populate("event"); // get event details

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const event = await Event.findById(booking.event);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Add seats back
    event.availableSeats += booking.tickets;

    // Safety check
    if (event.availableSeats > event.totalSeats) {
      event.availableSeats = event.totalSeats;
    }

    await event.save();

    await booking.deleteOne();

    res.json({ message: "Booking cancelled successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { bookEvent,getMyBookings,cancelBooking };