import { useEffect, useState } from "react";
import API from "../api/api";
import BookingCard from "../components/BookingCard";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    };
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure to cancel this booking?")) return;
    await API.delete(`/bookings/${bookingId}`);
    setBookings(bookings.filter(b => b._id !== bookingId));
    alert("Booking canceled successfully");
  };

  return (
    <div className="bookings-container">
      {bookings.map((booking) => (
        <BookingCard key={booking._id} booking={booking} onCancel={handleCancel} />
      ))}
    </div>
  );
};

export default MyBookings;