import React, { useEffect } from 'react'; // 1. Removed unused useEffect
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Import your pages
import HomePage from './pages/Homepage';
import AboutPage from './pages/Aboutpage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/Contactpage';

function App() {
  const { pathname } = useLocation();

  // 2. Removed both useEffect hooks for animation

  // 3. Kept a simple useEffect for scrolling to top on page change
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, [pathname]); // Runs when pathname changes

  return (
    <>
      <Header />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      
      <Footer />
    </>
  );
}

export default App;