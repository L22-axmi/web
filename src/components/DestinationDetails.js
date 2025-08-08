import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DestinationDetails.css';

const destinations = {
  paris: {
    name: 'Paris',
    image: '/images/paris.jpg',
    details: 'Paris is known for the Eiffel Tower, Louvre Museum, Seine River, and romantic vibes.Paris is the capital and largest city of France, situated on the Seine River in the north-central part of the country. It is a major global center for finance, commerce, culture, and fashion. Known as the City of Light, Paris is renowned for its beauty, historical landmarks, and intellectual and artistic influence Here s some more detailed information about Paris General Information Location Paris is located in the Île-de-France region, specifically in the north-central part of France. PopulationThe city itself has a population of over 2 million, with the larger metropolitan area exceeding 10 million. GeographyParis is situated on the Seine River  and its shape is roughly circular, enclosed by a ring road called the Périphérique. HistoryParis has a rich history, dating back to Roman times when it was known as Lutetia. It became a major European city centuries ago and has been a center of culture, art, and intellectual pursuits for a long time. Economy Paris is a major economic hub, with significant activity in finance, commerce, and fashion. Culture The city is famous for its art, literature, gastronomy  and fashion. '
  },
  tokyo: {
    name: 'Tokyo',
    image: '/images/tokyo.jpg',
    details: 'Tokyo blends modern skyscrapers, traditional temples, cherry blossoms, and sushi,Tokyo is famous for its unique blend of traditional culture and modern advancements. It s known for its vibrant nightlife, bustling shopping districts, and iconic landmarks like the Tokyo Skytree and Tokyo Tower. It also boasts world-famous theme parks like Disneyland and DisneySea, and is a major transportation hub. '
  },
  newyork: {
    name: 'New York',
    image: '/images/newyork.jpg',
    details: 'New York is the city that never sleeps, famous for Times Square, Broadway, and Central Park,New York Citys iconic landmarks: Times Square, Central Park, and the Statue of Liberty make it a must-visit destination for travelers from around the globe. From world-class museums and Broadway shows to diverse cuisine and unparalleled shopping, the city offers endless opportunities for exploration and discovery.13 Jun 2024'
  },
  dubai: {
    name: 'Dubai',
    image: '/images/dubai.jpg',
    details: 'Dubai offers luxury shopping, futuristic architecture, desert safaris, and the Burj Khalifa,Dubai is renowned for its unique blend of futuristic innovation and rich cultural heritage, making it a popular destination for travelers. Its famous for its iconic landmarks like the Burj Khalifa and Burj Al Arab, luxurious shopping experiences, and thrilling desert adventures. The city is also a global hub for business and finance, attracting visitors from all over the world. '
  }
};

const DestinationDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const destinationKey = name?.toLowerCase();
  const destination = destinations[destinationKey];

  // console.log("Param:", name);
  // console.log("Destination:", destination);

  if (!destination) {
    return (
      <div className="destination-details">
        <h2>Destination Not Found</h2>
        <button className="back-btn" onClick={() => navigate('/discover')}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="destination-details">
      <img src={destination.image} alt={destination.name} />
      <h1>{destination.name}</h1>
      <p>{destination.details}</p>
      <button className="back-btn" onClick={() => navigate('/discover')}>
        Back to Discover
      </button>
    </div>
  );
};

export default DestinationDetails;
