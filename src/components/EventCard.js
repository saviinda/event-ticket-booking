import React from 'react';
import './EventCard.css';

function EventCard({ event, onBookNow }) {
  return (
    <div className="event-card">
      <div className="event-image">
        <div className="event-date-badge">
          <span className="month">{event.month}</span>
          <span className="day">{event.day}</span>
        </div>
      </div>
      <div className="event-info">
        <h3>{event.title}</h3>
        <p className="event-location">📍 {event.location}</p>
        <p className="event-time">🕒 {event.time}</p>
        <p className="event-price">💰 ${event.price}</p>
        <p className="event-description">{event.description}</p>
        <button className="book-btn" onClick={() => onBookNow(event)}>
          Book Now
        </button>
      </div>
    </div>
  );
}

export default EventCard;