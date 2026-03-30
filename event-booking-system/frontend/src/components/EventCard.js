const EventCard = ({ event, onBook }) => {
  return (
    <div className="event-card">
      <h3>{event.name}</h3>
      <p>{event.description}</p>
      <p>
        Date: {new Date(event.date).toLocaleDateString()} | Seats Available: {event.availableSeats}
      </p>
      <button onClick={() => onBook(event)} disabled={event.availableSeats === 0}>
        {event.availableSeats === 0 ? "Sold Out" : "Book Now"}
      </button>
    </div>
  );
};

export default EventCard;