import React, { useState, useRef, useEffect, useCallback } from 'react';

export default function AudioController() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const audioRef = useRef(null);
  const hasFadedRef = useRef(false);
  const fadeStartRef = useRef(null);
  const fadeRafId = useRef(null);
  const hasStartedRef = useRef(false);

  const startFade = useCallback(() => {
    if (hasFadedRef.current) return;
    
    const initialDelay = 4000; // Hold at 100% volume for the opening
    const fadeDuration = 6000; // Smooth 6s fade down to 50%
    const totalDuration = initialDelay + fadeDuration;
    
    const fadeStep = (time) => {
      if (!fadeStartRef.current) fadeStartRef.current = time;
      const elapsed = time - fadeStartRef.current;
      
      if (elapsed < initialDelay) {
        if (audioRef.current) audioRef.current.volume = 1.0;
        fadeRafId.current = requestAnimationFrame(fadeStep);
      } else if (elapsed < totalDuration) {
        const progress = (elapsed - initialDelay) / fadeDuration;
        const currentVolume = 1.0 - (0.5 * progress);
        if (audioRef.current) audioRef.current.volume = currentVolume;
        fadeRafId.current = requestAnimationFrame(fadeStep);
      } else {
        if (audioRef.current) audioRef.current.volume = 0.5;
        hasFadedRef.current = true;
      }
    };
    fadeRafId.current = requestAnimationFrame(fadeStep);
  }, []);

  useEffect(() => {
    const audio = new Audio('/audio/jingle-intro.mp3');
    audio.loop = true;
    audio.volume = 1.0;
    audioRef.current = audio;

    const startOnInteraction = () => {
      if (hasStartedRef.current) return;
      document.removeEventListener('click', startOnInteraction);
      document.removeEventListener('keydown', startOnInteraction);
      document.removeEventListener('touchstart', startOnInteraction);
      
      audio.play().then(() => {
        hasStartedRef.current = true;
        setIsAudioEnabled(true);
        audio.muted = false;
        startFade();
      }).catch(() => {});
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        hasStartedRef.current = true;
        setIsAudioEnabled(true);
        startFade();
      }).catch(() => {
        // Autoplay blocked by browser. Wait for user interaction.
        document.addEventListener('click', startOnInteraction);
        document.addEventListener('keydown', startOnInteraction);
        document.addEventListener('touchstart', startOnInteraction);
      });
    }

    return () => {
      if (fadeRafId.current) cancelAnimationFrame(fadeRafId.current);
      document.removeEventListener('click', startOnInteraction);
      document.removeEventListener('keydown', startOnInteraction);
      document.removeEventListener('touchstart', startOnInteraction);
      audio.pause();
    };
  }, [startFade]);

  const toggleAudio = (e) => {
    if (e) e.stopPropagation();
    if (!audioRef.current) return;

    if (isAudioEnabled) {
      audioRef.current.muted = true;
      setIsAudioEnabled(false);
    } else {
      audioRef.current.muted = false;
      setIsAudioEnabled(true);
      
      if (!hasStartedRef.current) {
         hasStartedRef.current = true;
         audioRef.current.play().then(() => {
            startFade();
         }).catch(()=>{});
      }
    }
  };

  return (
    <button
      onClick={toggleAudio}
      aria-label={isAudioEnabled ? 'Mute intro jingle' : 'Play intro jingle'}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 9990,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        width: '48px',
        height: '48px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: isAudioEnabled ? 'var(--accent-light)' : 'var(--text-secondary)',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(4px)',
        boxShadow: isAudioEnabled ? '0 0 15px rgba(200, 30, 30, 0.2)' : '0 4px 10px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(200, 30, 30, 0.4)';
        e.currentTarget.style.color = 'var(--text-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        e.currentTarget.style.color = isAudioEnabled ? 'var(--accent-light)' : 'var(--text-secondary)';
      }}
    >
      {isAudioEnabled ? (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      )}
    </button>
  );
}
