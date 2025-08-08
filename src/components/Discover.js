import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Discover.css';

const destinations = [
  { name: 'Paris', image: '/images/paris.jpg', description: 'Explore the romantic city of lights, famous for the Eiffel Tower and Louvre Museum.' },
  { name: 'Tokyo', image: '/images/tokyo.jpg', description: 'A perfect blend of tradition and modernity, with temples, sushi, and neon lights.' },
  { name: 'New York', image: '/images/newyork.jpg', description: 'The city that never sleeps, offering Broadway, Central Park, and iconic skyscrapers.' },
  { name: 'Dubai', image: '/images/dubai.jpg', description: 'A luxury destination with futuristic architecture, deserts, and the Burj Khalifa.' }
];

const Discover = () => {
  const navigate = useNavigate();

  const handleExplore = (place) => {
    // ✅ Convert to lowercase and remove spaces
    const urlName = place.name.toLowerCase().replace(/\s+/g, '');
    navigate(`/discover/${urlName}`);
  };

  return (
    <div className="discover-container">
      <h1 className="discover-title">Discover Amazing Destinations</h1>
      <div className="card-container">
        {destinations.map((place, index) => (
          <div className="destination-card" key={index}>
            <img src={place.image} alt={place.name} className="destination-image" />
            <div className="card-content">
              <h3>{place.name}</h3>
              <p>{place.description}</p>
              <button className="explore-btn" onClick={() => handleExplore(place)}>Explore</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discover;
