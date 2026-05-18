import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Booking.css';

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    quantity: 1,
    paymentMethod: 'credit'
  });

  useEffect(() => {
    if (location.state?.selectedEvent) {
      setSelectedEvent(location.state.selectedEvent);
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const calculateTotal = () => {
    if (selectedEvent) {
      return (selectedEvent.price * formData.quantity).toFixed(2);
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedEvent) {
      alert('Please select an event first!');
      return;
    }
    
    // Store booking in localStorage
    const booking = {
      id: Date.now(),
      event: selectedEvent,
      customer: formData,
      total: calculateTotal(),
      bookingDate: new Date().toISOString()
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    localStorage.setItem('bookings', JSON.stringify([...existingBookings, booking]));
    
    alert(`Booking confirmed! Total amount: $${calculateTotal()}\nCheck your email for confirmation.`);
    navigate('/');
  };

  return (
    <div className="booking-container">
      <div className="container">
        <h1>Book Your Tickets</h1>
        
        {!selectedEvent ? (
          <div className="event-selection">
            <h2>Select an Event</h2>
            <p>Please go to the <a href="/">Home page</a> and click "Book Now" on any event.</p>
            <button className="btn" onClick={() => navigate('/')}>
              Browse Events
            </button>
          </div>
        ) : (
          <div className="booking-content">
            <div className="booking-details">
              <h2>Event Details</h2>
              <div className="event-summary">
                <h3>{selectedEvent.title}</h3>
                <p>📍 {selectedEvent.location}</p>
                <p>🕒 {selectedEvent.time}</p>
                <p>💰 ${selectedEvent.price} per ticket</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <h2>Customer Information</h2>
              
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Number of Tickets *</label>
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  max="10"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select name="paymentMethod" value={formData.paymentMethod} onChange={handleInputChange}>
                  <option value="credit">Credit Card</option>
                  <option value="debit">Debit Card</option>
                  <option value="paypal">PayPal</option>
                </select>
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Price per ticket:</span>
                  <span>${selectedEvent.price}</span>
                </div>
                <div className="summary-row">
                  <span>Quantity:</span>
                  <span>{formData.quantity}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Amount:</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>

              <button type="submit" className="btn confirm-btn">
                Confirm Booking
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;