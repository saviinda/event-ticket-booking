import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>EventHub</h3>
          <p>Your premier destination for amazing events and experiences.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/booking">Book Tickets</a></li>
            <li><a href="/about">About Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 info@eventhub.com</p>
          <p>📞 +1 (555) 123-4567</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <span>📘 Facebook</span>
            <span>📷 Instagram</span>
            <span>🐦 Twitter</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 EventHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;