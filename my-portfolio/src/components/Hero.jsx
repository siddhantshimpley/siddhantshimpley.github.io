// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedText from './AnimatedText'; // <-- 1. Import the new component

function Hero() {
  return (
    <section id="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            {/* 2. Use AnimatedText for the first part */}
            <AnimatedText text="Hi, I'm" />

            {/* 3. Keep the highlight span, but use AnimatedText inside it */}
            <span className="highlight">
              {/* "Hi, I'm" is 2 words, so start this at 0.2s */}
              <AnimatedText text="Siddhant Shimpley" baseDelay={0.2} />
            </span>
          </h1>

          <p>
            {/* 4. Continue the delay (2 + 2 = 4 words) */}
            <AnimatedText 
              text="Banking & Finance Graduate | Data Analytics | Investment & Market Strategy" 
              baseDelay={0.4} 
            />
          </p>

          <Link to="/contact" className="cta-btn">Get in Touch</Link>
          <Link to="/experience" className="cta-btn-outline">View My Experience</Link>
        </div>
        
        <div className="hero-image">
          <img src="/profile.png" alt="Profile Photo" id="profile-img" />
        </div>
      </div>
    </section>
  );
}

export default Hero;