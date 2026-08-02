'use client';

import { useEffect, useState } from 'react';

const LOADING_MESSAGES = [
  "Downloading more RAM...",
  "Calculating actual age (this might take a while)...",
  "Upgrading humor module...",
  "Checking if you've been good this year...",
  "Bribing the server...",
  "Almost there..."
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const totalDuration = 4000; // 4 seconds total loading
    const intervalTime = 100;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const currentProgress = (currentStep / steps) * 100;
      setProgress(currentProgress);

      // Change message based on progress
      const currentMsgIndex = Math.floor((currentProgress / 100) * LOADING_MESSAGES.length);
      if (currentMsgIndex < LOADING_MESSAGES.length && currentMsgIndex !== messageIndex) {
        setMessageIndex(currentMsgIndex);
      }

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(onComplete, 500); // small delay at 100%
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="loading-container">
      <div className="loading-text">{LOADING_MESSAGES[messageIndex]}</div>
      <div className="progress-bar-bg">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div style={{ marginTop: '1rem', fontFamily: 'Courier New', fontSize: '1rem' }}>
        {Math.round(progress)}%
      </div>
    </div>
  );
}
