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
      category: "Music",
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
      category: "Technology",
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
      category: "Comedy",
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
      category: "Food",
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
      category: "Music",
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
      category: "Art",
      location: "Art Museum, Boston",
      time: "6:00 PM - 9:00 PM",
      price: 50,
      month: "NOV",
      day: "20",
      description: "Showcasing masterpieces from renowned artists worldwide."
    },
    {
      id: 7,
      title: "Rock the Arena",
      category: "Music",
      location: "Stadium, Los Angeles",
      time: "7:00 PM - 11:00 PM",
      price: 120,
      month: "DEC",
      day: "05",
      description: "Epic rock concert featuring legendary bands."
    },
    {
      id: 8,
      title: "AI Summit 2024",
      category: "Technology",
      location: "Tech Hub, Seattle",
      time: "10:00 AM - 5:00 PM",
      price: 199,
      month: "NOV",
      day: "28",
      description: "Deep dive into artificial intelligence and machine learning."
    },
    {
      id: 9,
      title: "Stand-up Showdown",
      category: "Comedy",
      location: "Comedy Club, Austin",
      time: "9:00 PM - 11:30 PM",
      price: 35,
      month: "OCT",
      day: "18",
      description: "Top comedians compete for the ultimate laugh trophy."
    }
  ]);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeSection, setActiveSection] = useState("featured");

  // Get all unique categories
  const categories = ["All", ...new Set(events.map(event => event.category))];

  // Filter events based on selected category
  const filteredEvents = selectedCategory === "All"
    ? events
    : events.filter(event => event.category === selectedCategory);

  // Group events by category for categorized view
  const eventsByCategory = categories.reduce((acc, category) => {
    if (category === "All") return acc;
    acc[category] = events.filter(event => event.category === category);
    return acc;
  }, {});

  const handleBookNow = (event) => {
    navigate('/booking', { state: { selectedEvent: event } });
  };

  // Get category icon/emoji
  const getCategoryIcon = (category) => {
    const icons = {
      Music: "🎵",
      Technology: "💻",
      Comedy: "😄",
      Food: "🍝",
      Art: "🎨"
    };
    return icons[category] || "🎉";
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      Music: "#8b5cf6",
      Technology: "#3b82f6",
      Comedy: "#f59e0b",
      Food: "#ef4444",
      Art: "#ec4899"
    };
    return colors[category] || "#6366f1";
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Discover Amazing Events</h1>
          <p>Book tickets for the hottest events in your city</p>
          <button className="hero-btn" onClick={() => navigate('/booking')}>
            Book Your Tickets Now
          </button>
        </div>
      </div>

      {/* View Toggle Buttons */}
      <div className="view-toggle">
        <button
          className={`toggle-btn ${activeSection === 'featured' ? 'active' : ''}`}
          onClick={() => setActiveSection('featured')}
        >
          Featured Events
        </button>
        <button
          className={`toggle-btn ${activeSection === 'categorized' ? 'active' : ''}`}
          onClick={() => setActiveSection('categorized')}
        >
          Browse by Category
        </button>
      </div>

      {/* Featured View with Filter */}
      {activeSection === 'featured' && (
        <div className="featured-events">
          <div className="events-header">
            <h2>Featured Events</h2>
            <div className="filter-wrapper">
              <label className="filter-label">
                <span className="filter-icon">🔍</span>
                Filter by:
              </label>
              <select
                className="filter-dropdown"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category === "All" ? "📋 All Categories" : `${getCategoryIcon(category)} ${category}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="events-grid">
            {filteredEvents.length > 0 ? (
              filteredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onBookNow={handleBookNow}
                />
              ))
            ) : (
              <p className="no-events">No events found for this category.</p>
            )}
          </div>
        </div>
      )}

      {/* Categorized View - Section Wise */}
      {activeSection === 'categorized' && (
        <div className="categorized-events">
          <div className="categorized-header">
            <h2>Events by Category</h2>
            <p>Explore events across different genres and find what excites you most</p>
          </div>

          {Object.keys(eventsByCategory).map((category) => (
            eventsByCategory[category].length > 0 && (
              <div key={category} className="category-section">
                <div className="category-header">
                  <div 
                    className="category-icon-wrapper"
                    style={{ backgroundColor: `${getCategoryColor(category)}20`, borderColor: getCategoryColor(category) }}
                  >
                    <span className="category-icon">{getCategoryIcon(category)}</span>
                  </div>
                  <div className="category-info">
                    <h3 className="category-title">{category}</h3>
                    <span className="event-count">{eventsByCategory[category].length} events</span>
                  </div>
                  <div 
                    className="category-line"
                    style={{ background: `linear-gradient(90deg, ${getCategoryColor(category)}, transparent)` }}
                  ></div>
                </div>
                <div className="events-grid">
                  {eventsByCategory[category].map(event => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onBookNow={handleBookNow}
                    />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;