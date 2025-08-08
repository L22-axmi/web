// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/App.css';
// import Destinations from './components/Destinations';
import Discover from './components/Discover';
import DestinationDetails from './components/DestinationDetails';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/destinations" element={<Destinations />} /> */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/discover" element={<Discover />} /> {/* ✅ Add Discover Route */}
        <Route path="/discover/:name" element={<DestinationDetails />} />


      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
