const express = require("express");
const router = express.Router();

const { createEvent, getEvents } = require("../controllers/eventController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");


router.post("/create", protect, adminOnly, createEvent);

// Create Event (Protected)
router.post("/", protect, createEvent);

// Get All Events (Public)
router.get("/", getEvents);

module.exports = router;