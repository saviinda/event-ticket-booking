import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [events] = useState([
    {
      id: 1,
      title: "Summer Music Festival 2024",
      location: "Central Park, New York",
      time: "6:00 PM - 11:00 PM",
      price: 89,
      month: "JUL",
      day: "15",
      description: "Experience the biggest music festival of the summer with top artists from around the world!"
    },
    {
      id: 2,
      title: "Tech Conference 2024",
      location: "Convention Center, San Francisco",
      time: "9:00 AM - 6:00 PM",
      price: 299,
      month: "AUG",
      day: "10",
      description: "Join industry leaders and innovators for a day of cutting-edge technology discussions."
    },
    {
      id: 3,
      title: "Comedy Night Special",
      location: "Laugh Factory, Los Angeles",
      time: "8:00 PM - 10:30 PM",
      price: 45,
      month: "JUN",
      day: "25",
      description: "A night of laughter with the best comedians in the country!"
    },
    {
      id: 4,
      title: "Food & Wine Expo",
      location: "Exhibition Hall, Chicago",
      time: "11:00 AM - 8:00 PM",
      price: 75,
      month: "SEP",
      day: "05",
      description: "Taste exquisite cuisines and fine wines from around the world."
    },
    {
      id: 5,
      title: "Jazz & Blues Evening",
      location: "Jazz Club, New Orleans",
      time: "7:30 PM - 12:00 AM",
      price: 60,
      month: "OCT",
      day: "12",
      description: "An enchanting evening of smooth jazz and soulful blues."
    },
    {
      id: 6,
      title: "Art Exhibition Gala",
      location: "Art Museum, Boston",
      time: "6:00 PM - 9:00 PM",
      price: 50,
      month: "NOV",
      day: "20",
      description: "Showcasing masterpieces from renowned artists worldwide."
    }
  ]);

  const handleBookNow = (event) => {
    navigate('/booking', { state: { selectedEvent: event } });
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Discover Amazing Events</h1>
          <p>Book tickets for the hottest events in your city</p>
          <button className="btn" onClick={() => navigate('/booking')}>
            Book Your Tickets Now
          </button>
        </div>
      </div>
      
      <div className="container">
        <div className="featured-events">
          <h2>Featured Events</h2>
          <div className="events-grid">
            {events.map(event => (
              <EventCard 
                key={event.id} 
                event={event} 
                onBookNow={handleBookNow}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;