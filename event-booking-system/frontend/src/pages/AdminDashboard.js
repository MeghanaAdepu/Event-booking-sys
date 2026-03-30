import { useEffect, useState } from "react";
import API from "../api/api";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ name: "", description: "", date: "", totalSeats: 0 });

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await API.get("/events");
      setEvents(res.data);
    };
    fetchEvents();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/events", formData);
      setEvents([...events, res.data]);
      alert("Event added successfully");
    } catch (err) {
      alert(err.response.data.message || "Failed to add event");
    }
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <form onSubmit={handleAddEvent} className="add-event-form">
        <input type="text" name="name" placeholder="Event Name" onChange={handleChange} required />
        <input type="text" name="description" placeholder="Description" onChange={handleChange} required />
        <input type="date" name="date" onChange={handleChange} required />
        <input type="number" name="totalSeats" placeholder="Total Seats" onChange={handleChange} required />
        <button type="submit">Add Event</button>
      </form>
      <h3>All Events</h3>
      <ul>
        {events.map(ev => (
          <li key={ev._id}>{ev.name} - {ev.availableSeats}/{ev.totalSeats} seats available</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;