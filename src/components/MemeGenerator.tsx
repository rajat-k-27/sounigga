'use client';

import { useEffect, useState } from 'react';

const MEME_PHRASES = [
  "WOW",
  "MUCH BIRTHDAY",
  "VERY OLD",
  "SUCH WRINKLE",
  "DOGE APPROVES",
  "STONKS 📈",
  "F 🫡",
  "NO U",
  "EPIC FAIL",
  "SKIBIDI",
  "BIG CHUNGUS ENERGY",
  "U WOT M8"
];

const COLORS = ['#FF00FF', '#00FFFF', '#FFFF00', '#00FF00', '#FF0000'];

interface FloatingMeme {
  id: number;
  text: string;
  left: string;
  color: string;
  fontSize: string;
  duration: string;
}

export default function MemeGenerator() {
  const [memes, setMemes] = useState<FloatingMeme[]>([]);

  useEffect(() => {
    let idCounter = 0;
    const interval = setInterval(() => {
      const newMeme: FloatingMeme = {
        id: idCounter++,
        text: MEME_PHRASES[Math.floor(Math.random() * MEME_PHRASES.length)],
        left: `${Math.random() * 90}vw`,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        fontSize: `${Math.random() * 2 + 1.5}rem`,
        duration: `${Math.random() * 3 + 3}s` // 3-6 seconds
      };
      
      setMemes(prev => [...prev, newMeme]);

      // Remove after 6 seconds to clean up DOM
      setTimeout(() => {
        setMemes(prev => prev.filter(m => m.id !== newMeme.id));
      }, 6000);

    }, 800); // Spawn a meme every 800ms

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {memes.map(meme => (
        <div 
          key={meme.id} 
          className="floating-meme"
          style={{
            left: meme.left,
            color: meme.color,
            fontSize: meme.fontSize,
            animationDuration: meme.duration
          }}
        >
          {meme.text}
        </div>
      ))}
    </>
  );
}
