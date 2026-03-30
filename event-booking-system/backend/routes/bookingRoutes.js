const express = require("express");
const router = express.Router();

const { bookEvent, getMyBookings } = require("../controllers/bookingController");
const { cancelBooking } = require("../controllers/bookingController");
const protect = require("../middleware/authMiddleware");

// Book event (Protected)
router.post("/", protect, bookEvent);

router.get("/my", protect, getMyBookings);

router.delete("/:id", protect, cancelBooking);


module.exports = router;