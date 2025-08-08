// src/components/About.js
import React from 'react';
import '../styles/About.css';
import travelImage from '../assets/about-image.jpg'; // Top hero image
import historyImage from '../assets/travelweb.jpg'; // Travelweb history image

const About = () => {
  return (
    <div className="about-section">

      {/* Hero Image */}
      <div className="about-hero">
        <img src={travelImage} alt="Travel Experience" />
        <div className="hero-text">
          <h1>Discover The World With Us</h1>
          <p>Your journey to unforgettable adventures starts here!</p>
        </div>
      </div>

      <div className="about-content">
        
        {/* About TravelVibes */}
        <div className="about-text">
          <h2>About TravelVibes</h2>
          <p>
            At <strong>TravelVibes</strong>, we believe travel is more than just visiting places —
            it’s about discovering new cultures, meeting people, and creating memories that last forever.  
            We curate unique travel experiences, from breathtaking mountains to relaxing beaches, 
            ensuring that every trip feels special.
          </p>
          <p>
            Our platform offers destination guides, personalized recommendations, 
            and exclusive travel tips to help you plan your perfect vacation.
          </p>
        </div>

        {/* Travelweb History */}
        <div className="travelweb-history">
          <h2>Travelweb: A Pioneer in Online Travel</h2>
          <img src={historyImage} alt="Travelweb" className="history-img" />
          <p>
            <strong>Travelweb</strong> was one of the earliest online travel booking platforms,
            focusing on hotel accommodations with direct access to hotels' central reservation systems (CRS).
            This allowed real-time bookings with accurate availability, setting a new standard for online travel.
          </p>
          <ul>
            <li>Founded in 2002 as Hotel Distribution System LLC, Dallas, Texas.</li>
            <li>Owned by major hotel brands: Hilton, Marriott, Hyatt, Starwood, and more.</li>
            <li>Expanded services to airline and car rental bookings by 1997.</li>
            <li>Launched real-time bookings and last-minute “Click-it! Weekends” discounts.</li>
            <li>Acquired by Priceline (now Booking Holdings) in 2004.</li>
          </ul>
          <p>
            Travelweb's innovative approach paved the way for modern online travel agencies like Booking.com and Expedia.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision">
          <h2>Our Mission & Vision</h2>
          <div className="mv-cards">
            <div className="mv-card">
              <h3>🌍 Mission</h3>
              <p>
                To inspire and enable travelers to explore the world through personalized 
                travel experiences, curated guides, and seamless booking solutions.
              </p>
            </div>
            <div className="mv-card">
              <h3>✨ Vision</h3>
              <p>
                To become the world’s most trusted and loved travel companion, 
                connecting people with adventures they will remember forever.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
