import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: 'Dinner (7:00 PM - 10:30 PM)',
    guests: 2,
    seatingType: 'AC',
    occasion: 'Casual Dining',
    specialRequest: '',
  });
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmittedData(null);
    setErrorMsg('');

    try {
      const response =await fetch('https://urban-spoon-mern-stack.onrender.com/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not submit inquiry.');
      }

      setSubmittedData(result.data || { ...formData });
      setFormData({
        name: '',
        phone: '',
        date: '',
        timeSlot: 'Dinner (7:00 PM - 10:30 PM)',
        guests: 2,
        seatingType: 'AC',
        occasion: 'Casual Dining',
        specialRequest: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Server error. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact-page">
        {/* Hero Header with Logos Inside */}
        <section className="contact-hero">
          <img
            src="/urban-spoon-logo.png"
            alt="Urban Spoon Logo"
            className="hero-side-logo hero-side-logo-left"
          />

          <div className="contact-hero-content">
            <span className="hero-tag">We’d Love to Hear From You</span>
            <h1>
              Contact <span>Urban Spoon</span>
            </h1>
            <p>
              Visit us in Anna Nagar, Madurai for fresh dine-in flavours, or book a table inquiry
              below for family dinners and celebrations.
            </p>
          </div>

          <img
            src="/urban-spoon-logo.png"
            alt="Urban Spoon Logo"
            className="hero-side-logo hero-side-logo-right"
          />
        </section>

        {/* Main Contact Grid */}
        <section className="contact-container">
          {/* Left Column: Details + Timings */}
          <div className="contact-info-column">
            <div className="contact-card">
              <h2>Restaurant Details</h2>
              <div className="info-item">
                <span className="info-icon" aria-hidden="true">📍</span>
                <div>
                  <h3>Address</h3>
                  <p>
                    42 Anna Nagar Main Road,<br />
                    Madurai, Tamil Nadu 625020, India
                  </p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon" aria-hidden="true">📞</span>
                <div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon" aria-hidden="true">✉️</span>
                <div>
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:hello@urbanspoonmadurai.in">hello@urbanspoonmadurai.in</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <h2>Opening Hours</h2>
              <ul className="timings-list">
                <li>
                  <span>Monday – Friday</span>
                  <span className="time-badge">11:00 AM – 10:30 PM</span>
                </li>
                <li>
                  <span>Saturday – Sunday</span>
                  <span className="time-badge">10:30 AM – 11:30 PM</span>
                </li>
                <li>
                  <span>Public Holidays</span>
                  <span className="time-badge">11:00 AM – 11:00 PM</span>
                </li>
              </ul>
              <p className="timings-note">
                Last dine-in order is accepted 30 minutes before closing.
              </p>
            </div>
          </div>

          {/* Right Column: Table Inquiry Form + Confirmation Summary */}
          <div className="contact-card contact-form-card">
            <h2>Table Inquiry</h2>
            {submittedData ? (
              <div className="form-success-summary">
                <div className="summary-badge">✓ Confirmed &amp; Saved</div>
                <h3>Reservation Request Sent!</h3>
                <p className="summary-subtitle">
                  Here is a summary of your submitted inquiry. Our team will reach out shortly.
                </p>

                <div className="summary-grid">
                  <div className="summary-item">
                    <span>Name</span>
                    <strong>{submittedData.name}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Phone</span>
                    <strong>{submittedData.phone}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Date</span>
                    <strong>{submittedData.date}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Time Slot</span>
                    <strong>{submittedData.timeSlot}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Guests</span>
                    <strong>{submittedData.guests}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Seating</span>
                    <strong>{submittedData.seatingType}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Occasion</span>
                    <strong>{submittedData.occasion}</strong>
                  </div>
                  {submittedData.specialRequest && (
                    <div className="summary-item summary-full">
                      <span>Special Request</span>
                      <strong>{submittedData.specialRequest}</strong>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="contact-submit-btn"
                  onClick={() => setSubmittedData(null)}
                >
                  Make Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {errorMsg && <p className="form-error">{errorMsg}</p>}

                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="date">Preferred Date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="guests">Number of Guests</label>
                    <input
                      id="guests"
                      name="guests"
                      type="number"
                      min="1"
                      max="30"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="timeSlot">Preferred Time Slot</label>
                  <select
                    id="timeSlot"
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleChange}
                  >
                    <option value="Lunch (12:00 PM - 3:00 PM)">Lunch (12:00 PM – 3:00 PM)</option>
                    <option value="Evening (4:00 PM - 6:30 PM)">Evening (4:00 PM – 6:30 PM)</option>
                    <option value="Dinner (7:00 PM - 10:30 PM)">Dinner (7:00 PM – 10:30 PM)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Seating Preference</label>
                  <div className="seating-options">
                    {['AC', 'Non-AC', 'Outdoor'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`seating-btn ${formData.seatingType === type ? 'selected' : ''}`}
                        onClick={() => setFormData((prev) => ({ ...prev, seatingType: type }))}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="occasion">Occasion</label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                  >
                    <option value="Casual Dining">Casual Dining</option>
                    <option value="Family Dinner">Family Dinner</option>
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Meeting">Business Meeting</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="specialRequest">Special Request (Optional)</label>
                  <textarea
                    id="specialRequest"
                    name="specialRequest"
                    rows="2"
                    placeholder="e.g., corner table, high chair, birthday cake..."
                    value={formData.specialRequest}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="contact-submit-btn" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Table Inquiry'}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Location / Map Section */}
        <section className="map-section">
          <div className="contact-card map-card">
            <div className="map-header">
              <div>
                <h2>Find Us on the Map</h2>
                <p>Located near Anna Nagar Main Road, Madurai — parking available.</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Main+Road+Madurai+625020"
                target="_blank"
                rel="noreferrer"
                className="map-link-btn"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="map-placeholder">
              <iframe
                title="Urban Spoon Madurai Location"
                src="https://www.google.com/maps?q=Anna%20Nagar%20Main%20Road,%20Madurai,%20Tamil%20Nadu%20625020&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
