const BookingCard = ({ booking, onCancel }) => {
  return (
    <div className="booking-card">
      <h4>{booking.eventName}</h4>
      <p>Seats: {booking.seats}</p>
      <p>Date: {new Date(booking.date).toLocaleDateString()}</p>
      <button onClick={() => onCancel(booking._id)}>Cancel Booking</button>
    </div>
  );
};

export default BookingCard;