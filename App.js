import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => (
  <Router>
    <Navigation />
    {/* The hero lives only on the home route */}
    <Routes>
      <Route path="/" element={<Hero />} />
    </Routes>

    {/* Single‑page‑style sections follow (scroll via navbar links) */}
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
  </Router>
);

export default App;
