import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Home from './Pages/Home';
import About from './Pages/About';
import Portfolio from './Pages/Portfolio';
import Contact from './Pages/Contact';
import Navbar from './components/Navbar';
import WelcomeScreen from './components/WelcomeScreen';

const App = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <div className="min-h-screen">
          <Navbar />
          <Home />
          <About />
          <Portfolio />
          <Contact />
        </div>
      )}
    </>
  );
};

export default App;
