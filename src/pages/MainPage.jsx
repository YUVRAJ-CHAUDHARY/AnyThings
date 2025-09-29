import React, { useEffect, useState } from "react";
import { getBookings, addBooking, clearBookings } from "../data/bookings";
import "./MainPage.css";

export default function MainPage() {
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ name: "", date: "" });

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.date) return;
    const newBooking = addBooking(form);
    setBookings([newBooking, ...bookings]);
    setForm({ name: "", date: "" });
  }

  function handleClear() {
    clearBookings();
    setBookings([]);
  }

  return (
    <div className="main-container">
      <header>
        <h1>Bookings</h1>
        <button className="clear-btn" onClick={handleClear}>
          Clear All
        </button>
      </header>
      <form className="booking-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Booking</button>
      </form>
      <div className="bookings-list">
        {bookings.length === 0 ? (
          <p className="empty">No bookings yet.</p>
        ) : (
          bookings.map((b) => (
            <div className="booking-card" key={b.id}>
              <div className="booking-info">
                <span className="booking-name">{b.name}</span>
                <span className="booking-date">{b.date}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}