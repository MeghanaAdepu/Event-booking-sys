import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import EventCard from "../components/EventCard";
import { AuthContext } from "../context/AuthContext";

const Events = () => {
  const [events, setEvents] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await API.get("/events");
      setEvents(res.data);
    };
    fetchEvents();
  }, []);

  const handleBook = async (event) => {
    if (!user) return alert("Login first to book!");
    const seats = prompt("How many seats?");
    try {
      await API.post("/bookings", { eventId: event._id, seats: Number(seats) });
      alert("Booking successful!");
      setEvents(events.map(ev => ev._id === event._id ? { ...ev, availableSeats: ev.availableSeats - seats } : ev));
    } catch (err) {
      alert(err.response.data.message || "Booking failed");
    }
  };

  return (
    <div className="events-container">
      {events.map((event) => (
        <EventCard key={event._id} event={event} onBook={handleBook} />
      ))}
    </div>
  );
};

export default Events;