'use client';

import { useState, useRef, useEffect } from 'react';
import MemeGenerator from '@/components/MemeGenerator';
import LoadingScreen from '@/components/LoadingScreen';

export default function Home() {
  const [view, setView] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9>(1);
  const [escapeCount, setEscapeCount] = useState(0); 
  const [noEscapeCount, setNoEscapeCount] = useState(0);
  const [blowCount, setBlowCount] = useState(5);
  const [confetti, setConfetti] = useState<{ id: number, left: string, bg: string, delay: string }[]>([]);
  const [modalSrc, setModalSrc] = useState<string | null>(null);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const giftBtnRef = useRef<HTMLButtonElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const startLoading = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setView(2);
  };

  const handleCatchMe = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.cancelable) e.preventDefault();
    if (escapeCount < 5) {
      setEscapeCount(prev => prev + 1);
      const btn = giftBtnRef.current;
      if (btn) {
        const maxX = window.innerWidth - btn.clientWidth - 20;
        const maxY = window.innerHeight - btn.clientHeight - 20;
        const newX = Math.max(10, Math.random() * maxX);
        const newY = Math.max(10, Math.random() * maxY);
        btn.style.left = `${newX}px`;
        btn.style.top = `${newY}px`;
      }
    } else {
      setView(5); // Caught! Move to Security Question
    }
  };

  const handleNoEscape = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.cancelable) e.preventDefault();
    setNoEscapeCount(prev => prev + 1);
    const btn = noBtnRef.current;
    if (btn) {
      const maxX = window.innerWidth - btn.clientWidth - 20;
      const maxY = window.innerHeight - btn.clientHeight - 20;
      const newX = Math.max(10, Math.random() * maxX);
      const newY = Math.max(10, Math.random() * maxY);
      btn.style.left = `${newX}px`;
      btn.style.top = `${newY}px`;
      btn.style.position = 'absolute';
    }
  };

  const handleBlowCandles = () => {
    if (blowCount > 1) {
      setBlowCount(prev => prev - 1);
    } else {
      // Finished blowing candles! Go to final reveal
      const colors = ['#f00', '#0f0', '#00f', '#ff0', '#0ff', '#f0f'];
      const newConfetti = Array.from({ length: 100 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}vw`,
        bg: colors[Math.floor(Math.random() * colors.length)],
        delay: `${Math.random() * 3}s`
      }));
      setConfetti(newConfetti);
      setView(7);
    }
  };

  return (
    <main>
      {/* 👇👇👇 ADD MUSIC HERE 👇👇👇 */}
      {/* Put a file named "music.mp3" in the /public folder! */}
      <audio ref={audioRef} id="bg-music" loop>
        <source src="/music.mpeg" type="audio/mpeg" />
        <source src="https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg" type="audio/ogg" />
      </audio>

      {/* VIEW 1: Fake Out */}
      {view === 1 && (
        <div className="error-container">
          <h1>⚠️ SYSTEM FATAL ERROR 0x000000B3</h1>
          <p>Your device has encountered a critical birthday overflow exception.</p>
          <p>Please resolve immediately.</p>
          <button onClick={startLoading} className="boring-btn">CLICK HERE TO FIX</button>
        </div>
      )}

      {/* VIEW 2: Loading Screen */}
      {view === 2 && (
        <LoadingScreen onComplete={() => setView(3)} />
      )}

      {/* VIEW 3: The Birthday Screen */}
      {view === 3 && (
        <div className="chaos-container">
          <MemeGenerator />
          <div className="marquee-container">
            <div className="marquee-top">🔥🔥🔥🔥 IT'S YOUR BIRTHDAY!!! 🔥🔥🔥🔥 IT'S YOUR BIRTHDAY!!! 🔥🔥🔥🔥</div>
          </div>
          <div className="chaos-content">
            <h1 className="rainbow-text shaking">HAPPY LEVEL UP DAY!</h1>
            <div className="meme-frame spinning-slow">
              <div className="meme-text-top">WHEN YOU REALIZE</div>
              {/* 👇👇👇 ADD PHOTO HERE 👇👇👇 */}
              <img src="/photo1.jpeg" alt="Her Photo" className="friend-photo" onError={(e) => { e.currentTarget.src="https://media.giphy.com/media/l4KibWpBGWchSqCRy/giphy.gif"; }} />
              <div className="meme-text-bottom">YOU'RE ONE YEAR OLDER</div>
            </div>
            <button onClick={() => setView(4)} className="flashy-btn bouncing">🎁 GET YOUR GIFT 🎁</button>
          </div>
          <div className="marquee-container">
             <div className="marquee-bottom">🎉🎉🎉 OLDER BUT NOT WISER 🎉🎉🎉 OLDER BUT NOT WISER 🎉🎉🎉</div>
          </div>
        </div>
      )}

      {/* VIEW 4: Catch the Gift Game */}
      {view === 4 && (
        <div className="game-area">
          <h1 className="game-title rainbow-text shaking">CATCH IT!</h1>
          <button 
            ref={giftBtnRef}
            id="btn-catch-me" 
            className="runaway-btn"
            onTouchStart={handleCatchMe}
            onClick={handleCatchMe}
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            🎁 GRAB IT!
          </button>
        </div>
      )}

      {/* VIEW 5: Security Question */}
      {view === 5 && (
        <div className="quiz-area">
          <h1 className="quiz-title">SECURITY CHECK 🛑</h1>
          <p className="quiz-question">To unlock your gift, you must answer honestly:</p>
          <h2 className="quiz-main-question">Buk a haath rekhe bol tor BOYESH hoyeche?</h2>
          
          <div className="quiz-buttons">
            <button onClick={() => setView(6)} className="quiz-btn yes-btn">YES 👴👵</button>
            <button 
              ref={noBtnRef} 
              onTouchStart={handleNoEscape}
              onClick={handleNoEscape} 
              className="quiz-btn no-btn"
            >
              NO 🙅‍♀️
            </button>
          </div>
          {noEscapeCount > 0 && <p className="quiz-hint">Don't lie to yourself...</p>}
        </div>
      )}

      {/* VIEW 6: Digital Cake */}
      {view === 6 && (
        <div className="cake-area" onClick={handleBlowCandles}>
          <h1 className="cake-title">Almost there!</h1>
          <p className="cake-instruction">Tap the screen repeatedly to blow out the candles! 🎂💨</p>
          <div className="blow-counter">
            <div className="progress-bar-bg" style={{ width: '80%', maxWidth: '300px', margin: '0 auto' }}>
               <div className="progress-bar-fill" style={{ width: `${(blowCount / 5) * 100}%`, backgroundColor: '#ff4500' }}></div>
            </div>
            <p style={{ marginTop: '10px' }}>{blowCount} puffs left...</p>
          </div>
          <div className="candle-emoji bouncing">🕯️🎂🕯️</div>
        </div>
      )}

      {/* VIEW 7: Funny Big Cake Screen */}
      {view === 7 && (
        <div className="cake-area" onClick={() => setView(8)}>
          <h1 className="cake-title">HERE IS YOUR CAKE! 🎂</h1>

          <img
            src="/cake.png"
            alt="Birthday Cake"
            className="spinning-slow bouncing"
            style={{ width: '80%', maxWidth: '320px', margin: '1.5rem 0', borderRadius: '20px', border: '5px solid yellow', cursor: 'pointer', boxShadow: '0 0 30px orange' }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/Z4o4QY6xZg0AAAAj/ugly-cake-funny.gif"; }}
          />

          <p className="cake-instruction" style={{ color: 'white', textShadow: '2px 2px 0px black' }}>
            (Tap the cake to claim your real gift 🎁)
          </p>
        </div>
      )}

      {/* VIEW 8: Multiverse of Sounita */}
      {view === 8 && (
        <div className="multiverse-area">
          <h1 className="multiverse-title">🌀 THE MULTIVERSE OF SOUNITA 🌀</h1>

          {/* Photo 1 - floats up slowly from bottom-left */}
          <img
            src="/weird1.jpeg"
            alt="Sounita 1"
            className="mv-photo"
            style={{ left: '5%', bottom: '-20%', animation: 'mvFloat1 18s ease-in-out infinite' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/tVbJnGzc5mQAAAAj/dancing-cat.gif"; }}
          />

          {/* Photo 2 - gentle sway from top-right */}
          <img
            src="/weird2.jpeg"
            alt="Sounita 2"
            className="mv-photo"
            style={{ right: '5%', top: '5%', animation: 'mvFloat2 14s ease-in-out infinite', animationDelay: '2s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/mO_k9M674-sAAAAj/explosion.gif"; }}
          />

          {/* Photo 3 - diagonal drift */}
          <img
            src="/weird3.jpeg"
            alt="Sounita 3"
            className="mv-photo"
            style={{ left: '35%', top: '10%', animation: 'mvFloat3 16s ease-in-out infinite', animationDelay: '4s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/4zO8b6Z-JtkAAAAj/skull-spinning.gif"; }}
          />

          {/* Photo 4 - bounce from bottom-center */}
          <img
            src="/weird4.jpeg"
            alt="Sounita 4"
            className="mv-photo mv-big"
            style={{ left: '25%', bottom: '0%', animation: 'mvFloat4 12s ease-in-out infinite', animationDelay: '1s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.giphy.com/media/He4wudo59enf2/giphy.gif"; }}
          />

          {/* Photo 5 - spins from right-center */}
          <img
            src="/weird5.jpeg"
            alt="Sounita 5"
            className="mv-photo"
            style={{ right: '10%', bottom: '15%', animation: 'mvFloat5 20s ease-in-out infinite', animationDelay: '3s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/Z4o4QY6xZg0AAAAj/ugly-cake-funny.gif"; }}
          />

          {/* Escape Button */}
          <button onClick={() => setView(9)} className="escape-btn">
            🚪 ESCAPE THE MULTIVERSE
          </button>

          {/* Photos 6–9 */}
          <img
            src="/weird6.jpeg"
            alt="Sounita 6"
            className="mv-photo"
            style={{ left: '55%', bottom: '10%', animation: 'mvFloat2 22s ease-in-out infinite', animationDelay: '5s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/tVbJnGzc5mQAAAAj/dancing-cat.gif"; }}
          />
          <img
            src="/weird7.jpeg"
            alt="Sounita 7"
            className="mv-photo mv-big"
            style={{ left: '70%', top: '20%', animation: 'mvFloat4 15s ease-in-out infinite', animationDelay: '7s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/mO_k9M674-sAAAAj/explosion.gif"; }}
          />
          <img
            src="/weird8.jpeg"
            alt="Sounita 8"
            className="mv-photo"
            style={{ left: '10%', top: '35%', animation: 'mvFloat3 25s ease-in-out infinite', animationDelay: '9s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.tenor.com/4zO8b6Z-JtkAAAAj/skull-spinning.gif"; }}
          />
          <img
            src="/weird9.jpeg"
            alt="Sounita 9"
            className="mv-photo"
            style={{ left: '40%', bottom: '5%', animation: 'mvFloat1 28s ease-in-out infinite', animationDelay: '11s' }}
            onClick={(e) => { e.stopPropagation(); setModalSrc((e.currentTarget as HTMLImageElement).src); }}
            onError={(e) => { e.currentTarget.src="https://media.giphy.com/media/He4wudo59enf2/giphy.gif"; }}
          />
        </div>
      )}

      {/* VIEW 9: Final Reveal */}
      {view === 9 && (
        <div className="final-reveal">
          {confetti.map(c => (
            <div key={c.id} className="confetti" style={{ left: c.left, backgroundColor: c.bg, animationDelay: c.delay, animationDuration: `${Math.random() * 2 + 2}s` }}></div>
          ))}
          
          <h1 className="rainbow-text final-title">YOU GOT IT! 🎉</h1>
          <img src="/photo.jpeg" alt="Her Photo" className="nice-photo bouncing" onError={(e) => { e.currentTarget.src="https://media.giphy.com/media/g9582DNuQppxC/giphy.gif"; }} />
          
          <p className="funny-msg">
            Happy Birthday Bhaii! I hope you get everything you want and more, never change maybe?? Soumyadeep da toh biye korte asbe oi route ei ekbare duto dada boudir biriyani ante bolis 💖
          </p>
        </div>
      )}
      {/* PHOTO MODAL */}
      {modalSrc && (
        <div className="photo-modal-overlay" onClick={() => setModalSrc(null)}>
          <div className="photo-modal-box" onClick={(e) => e.stopPropagation()}>
            <img src={modalSrc} alt="Modal" className="photo-modal-img" />
            <button className="photo-modal-close" onClick={() => setModalSrc(null)}>✕ Close</button>
          </div>
        </div>
      )}
    </main>
  );
}
