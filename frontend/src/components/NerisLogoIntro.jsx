import React, { useState, useEffect } from 'react';

/**
 * NerisLogoIntro Component
 * - 2-second logo-only opening animation.
 * - ONLY the NERIS logo on a clean Soft UI light background (#F0F4F8).
 * - No introductory writing, no subtitles, no loading messages.
 * - No Skip button.
 * - Automatic smooth transition to Home.
 * - Respects prefers-reduced-motion.
 */
export const NerisLogoIntro = ({ onComplete }) => {
  const [stage, setStage] = useState(1);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      if (onComplete) onComplete();
      return;
    }

    // Sequence stages: total duration exactly 2.0 seconds (2000ms)
    const tDraw = setTimeout(() => setStage(2), 150); // Stroke draw & color fill
    const tFade = setTimeout(() => {
      setFadingOut(true);
    }, 1650); // Begin smooth fade-out

    const tDone = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2000); // Complete and mount main application

    return () => {
      clearTimeout(tDraw);
      clearTimeout(tFade);
      clearTimeout(tDone);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: '#082B29',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        opacity: fadingOut ? 0 : 1,
        transition: 'opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: fadingOut ? 'none' : 'auto'
      }}
      className="neris-logo-intro-container"
    >
      {/* Subtle Electric Lime Glow */}
      <div
        style={{
          position: 'absolute',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(214, 251, 0, 0.12) 0%, rgba(8, 43, 41, 0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)'
        }}
      />

      {/* Centerpiece: Clean Deep Forest Well */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '36px 44px',
          borderRadius: '28px',
          background: '#052321',
          border: '1.5px solid rgba(214, 251, 0, 0.30)',
          boxShadow: '0 0 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(214, 251, 0, 0.15)',
          transform: stage >= 2 ? 'scale(1)' : 'scale(0.94)',
          opacity: stage >= 2 ? 1 : 0.4,
          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Authentic Mountain Triad Emblem */}
        <div
          style={{
            position: 'relative',
            width: '130px',
            height: '76px',
            marginBottom: '14px'
          }}
        >
          <svg
            width="130"
            height="76"
            viewBox="0 0 68 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '100%', display: 'block' }}
          >
            {/* Left Peak Line */}
            <polygon
              points="12,36 24,14 36,36"
              stroke="#D6FB00"
              strokeWidth="2.8"
              fill={stage >= 2 ? 'rgba(214, 251, 0, 0.08)' : 'none'}
              strokeLinejoin="round"
              strokeDasharray="90"
              strokeDashoffset={stage >= 2 ? 0 : 90}
              style={{
                transition: 'stroke-dashoffset 0.8s ease-out, fill 0.5s ease',
                filter: 'drop-shadow(0 0 6px rgba(214, 251, 0, 0.4))'
              }}
            />
            {/* Left Peak Snowcap */}
            <polygon
              points="24,14 20,22 28,22"
              fill={stage >= 2 ? '#ECFFB6' : 'none'}
              style={{ transition: 'fill 0.4s ease 0.3s' }}
            />

            {/* Center Dominant Peak Line */}
            <polygon
              points="22,36 38,4 54,36"
              stroke="#D6FB00"
              strokeWidth="3.2"
              fill={stage >= 2 ? 'rgba(214, 251, 0, 0.12)' : 'none'}
              strokeLinejoin="round"
              strokeDasharray="120"
              strokeDashoffset={stage >= 2 ? 0 : 120}
              style={{
                transition: 'stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1), fill 0.5s ease',
                filter: 'drop-shadow(0 0 8px rgba(214, 251, 0, 0.5))'
              }}
            />
            {/* Center Dominant Peak Snowcap */}
            <polygon
              points="38,4 32,16 44,16"
              fill={stage >= 2 ? '#ECFFB6' : 'none'}
              style={{ transition: 'fill 0.4s ease 0.35s' }}
            />

            {/* Right Peak Line */}
            <polygon
              points="40,36 52,18 64,36"
              stroke="#D6FB00"
              strokeWidth="2.8"
              fill={stage >= 2 ? 'rgba(214, 251, 0, 0.08)' : 'none'}
              strokeLinejoin="round"
              strokeDasharray="90"
              strokeDashoffset={stage >= 2 ? 0 : 90}
              style={{
                transition: 'stroke-dashoffset 0.8s ease-out 0.15s, fill 0.5s ease',
                filter: 'drop-shadow(0 0 6px rgba(214, 251, 0, 0.4))'
              }}
            />
            {/* Right Peak Snowcap */}
            <polygon
              points="52,18 48,24 56,24"
              fill={stage >= 2 ? '#ECFFB6' : 'none'}
              style={{ transition: 'fill 0.4s ease 0.4s' }}
            />
          </svg>
        </div>

        {/* Clean NERIS Wordmark */}
        <h1
          style={{
            fontSize: '1.9rem',
            fontWeight: 900,
            letterSpacing: '0.16em',
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1,
            opacity: stage >= 2 ? 1 : 0,
            transform: stage >= 2 ? 'translateY(0)' : 'translateY(6px)',
            transition: 'opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s'
          }}
        >
          NERIS
        </h1>
      </div>
    </div>
  );
};
