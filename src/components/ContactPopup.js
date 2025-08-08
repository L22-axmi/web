// src/components/ContactPopup.js
import React, { useState, useEffect } from 'react';
import '../styles/ContactPopup.css';
import { getCurrentUser } from '../auth'; // Make sure this file exists in src/

const ContactPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    const user = getCurrentUser();
    const data = JSON.parse(localStorage.getItem(`contactInfo-${user}`));
    if (data) {
      setContactData(data); // Load only if stored
    }
  }, []);

  return (
    <div className="contact-popup-wrapper">
      <button className="dot-button" onClick={() => setShowPopup(!showPopup)}>⋮</button>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowPopup(false)}>×</button>

            <h2>Contact Info</h2>

            {contactData ? (
              <div>
                <p><strong>Name:</strong> {contactData.name}</p>
                <p><strong>Email:</strong> {contactData.email}</p>
                <p><strong>Message:</strong> {contactData.message}</p>
              </div>
            ) : (
              <p><em>No contact info found.</em></p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactPopup;
