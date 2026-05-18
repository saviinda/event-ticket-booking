import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="container">
        <div className="about-header">
          <h1>About EventHub</h1>
          <p>Your trusted partner for unforgettable experiences</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2020, EventHub has grown to become one of the leading event 
              ticket booking platforms. We believe that amazing experiences should be 
              accessible to everyone. Our mission is to connect people with events that 
              inspire, entertain, and create lasting memories.
            </p>
          </div>

          <div className="about-section">
            <h2>What We Offer</h2>
            <div className="features-grid">
              <div className="feature">
                <div className="feature-icon">🎵</div>
                <h3>Music Festivals</h3>
                <p>Access to the biggest music events nationwide</p>
              </div>
              <div className="feature">
                <div className="feature-icon">🎭</div>
                <h3>Cultural Events</h3>
                <p>Art exhibitions, theater shows, and more</p>
              </div>
              <div className="feature">
                <div className="feature-icon">💼</div>
                <h3>Business Conferences</h3>
                <p>Networking and learning opportunities</p>
              </div>
              <div className="feature">
                <div className="feature-icon">⚡</div>
                <h3>Sports Events</h3>
                <p>Live sports action and tournaments</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us</h2>
            <div className="stats-grid">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Events Hosted</div>
              </div>
              <div className="stat">
                <div className="stat-number">100+</div>
                <div className="stat-label">Cities Covered</div>
              </div>
              <div className="stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Customer Support</div>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Our Commitment</h2>
            <div className="commitment">
              <p>
                We are committed to providing a seamless booking experience with 
                secure payments, instant confirmation, and dedicated customer support. 
                Your satisfaction is our top priority.
              </p>
              <ul>
                <li>✓ 100% Secure Booking</li>
                <li>✓ Best Price Guarantee</li>
                <li>✓ Instant E-Tickets</li>
                <li>✓ 24/7 Customer Support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;