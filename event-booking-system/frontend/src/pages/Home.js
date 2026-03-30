import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container mt-5">
      <h1>Welcome to Event Booking System</h1>
      <p>Browse events, book tickets, and manage your bookings.</p>
      <Link to="/events" className="btn btn-primary">Browse Events</Link>
    </div>
  );
};

export default Home;