// src/components/AnimatedText.jsx
import React from 'react';

function AnimatedText({ text, baseDelay = 0 }) {
  // 1. Split the text into an array of words
  const words = text.split(' ');

  return (
    <>
      {words.map((word, index) => {
        // 2. Calculate the delay for each word
        // Stagger each word's animation by 0.1 seconds
        const delay = (baseDelay + index * 0.1).toFixed(2);

        return (
          // 3. This is the wrapper from our CSS
          <span key={`${word}-${index}`} className="animated-word">
            
            {/* 4. This is the word with the animation style */}
            <span style={{ animationDelay: `${delay}s` }}>
              {word}
            </span>

          </span>
        );
      })}
    </>
  );
}

export default AnimatedText;