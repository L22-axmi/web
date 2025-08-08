import React, { useState, useEffect } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [contacts, setContacts] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const storedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
    setContacts(storedContacts);

    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentUser) {
      alert("You are already logged in. Logout to submit again.");
      return;
    }

    const newContact = { ...formData };

    const updatedContacts = [...contacts, newContact];
    setContacts(updatedContacts);
    localStorage.setItem("contacts", JSON.stringify(updatedContacts));

    localStorage.setItem("currentUser", JSON.stringify(newContact));
    setCurrentUser(newContact);

    alert("Your information is successfully submitted!");
    setFormData({ name: "", email: "", message: "" });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setShowPopup(false);
  };

  // Back button (close popup and show form again)
  const handleBack = () => {
    setShowPopup(false);
  };

  // Show only the current user's data
  const displayedContacts = contacts.filter((c) => c.email === currentUser?.email);

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      {/* Show form only if user not logged in */}
      {!currentUser && (
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send</button>
        </form>
      )}

      {/* Show action buttons if logged in */}
      {currentUser && (
        <div style={{ marginTop: "20px" }}>
          <button
            className="view-btn"
            onClick={() => setShowPopup(true)}
            style={{
              padding: "10px 20px",
              background: "#ff3b3b",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            View My Submission
          </button>

          <button
            onClick={handleLogout}
            style={{
              padding: "10px 20px",
              background: "#333",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      )}

      {/* Popup only opens when button is clicked */}
      {showPopup && currentUser && (
        <div className="popup">
          <div className="popup-content">
            {/* ❌ Cross button inside popup */}
            <button className="close-btn" onClick={() => setShowPopup(false)}>✖</button>

            <h2>Your Contact Submission</h2>

            {displayedContacts.length > 0 ? (
              <table className="contact-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedContacts.map((contact, index) => (
                    <tr key={index}>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No contact information submitted yet.</p>
            )}

            {/* Back button */}
            <button className="back-btn" onClick={handleBack}>⬅ Back</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
