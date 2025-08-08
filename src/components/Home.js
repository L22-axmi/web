import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <video autoPlay loop muted playsInline className="background-video">
         <source src="/videos/tokyo.mp4" type="video/mp4" />
        {/* Your browser does not support the video tag. */}
      </video>

      <div className="content">
        <h1>Welcome to all</h1>
        <p>Explore the City of Light</p>
        <button onClick={() => navigate('/discover')}>Discover Now</button>
      </div>
    </div>
  );
};

export default Home;
