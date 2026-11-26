import React, { useEffect, useRef, useState } from 'react';
import { IllustratedNavbar } from './IllustratedNavbar';
import { ArrowDown, Mountain, Play } from 'lucide-react';

/**
 * IllustratedHeroScene01 — Master Prototype for Scene 01: The Northeast
 * Inspired directly by the animated website reference (27290.mp4):
 * - Multi-plane illustrated environmental depth:
 *   1. Sky & Sunrise Dawn Radiance
 *   2. Towering Faceted Himalayan Summit
 *   3. Midground Forest Ridges & Winding River Basin
 *   4. Foreground Cliff Bluff with Wild Flora & Regional Observer Character
 *   5. Flocks of White Birds in V-formation
 * - Fixed Minimal Navigation Bar (matching Notosan reference)
 * - Refined Left-Aligned Editorial Typography & "Start the journey ▶" Button
 * - Subtle Interactive Mouse Parallax at Varied Depth Rates
 * - 100% Free of Maps, Extrusions, and Clutter in Viewport 1
 */
export const IllustratedHeroScene01 = ({ onExploreClick }) => {
  const containerRef = useRef(null);

  // Mouse parallax interpolation state
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const nx = (clientX / window.innerWidth) * 2 - 1; // -1 to 1
      const ny = (clientY / window.innerHeight) * 2 - 1; // -1 to 1
      mouseRef.current.targetX = nx;
      mouseRef.current.targetY = ny;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      // Smooth lerp
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.05;
      m.y += (m.targetY - m.y) * 0.05;
      setOffset({ x: m.x, y: m.y });
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleStartJourney = () => {
    if (onExploreClick) {
      onExploreClick();
      return;
    }
    const el = document.getElementById('section-seven-sisters') || document.getElementById('section-regional-threat');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      id="section-illustrated-hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '680px',
        maxHeight: '1080px',
        overflow: 'hidden',
        backgroundColor: '#120e26',
        color: '#FFFFFF',
        userSelect: 'none'
      }}
      className="neris-illustrated-hero-scene01"
    >
      {/* =========================================================================
          FIXED TOP NAVIGATION (Preserving full application auth & routing)
          ========================================================================= */}
      <IllustratedNavbar />

      {/* =========================================================================
          MULTI-PLANE ILLUSTRATED ENVIRONMENTAL LAYERS (Independently separated)
          ========================================================================= */}

      {/* LAYER 1: Illustrated Sky & Sunrise Dawn Radiance (Depth: Very Slow) */}
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          backgroundImage: `url('/images/illustrated/scene01_l1_sky.png')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(${offset.x * -8}px, ${offset.y * -4}px, 0)`,
          willChange: 'transform',
          zIndex: 1
        }}
      />

      {/* LAYER 2: Towering Faceted Himalayan Summit & Mountain Clouds (Depth: Slow) */}
      <div
        style={{
          position: 'absolute',
          inset: '-30px',
          backgroundImage: `url('/images/illustrated/scene01_l2_peaks.png')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(${offset.x * -18}px, ${offset.y * -9}px, 0)`,
          willChange: 'transform',
          zIndex: 2
        }}
      />

      {/* LAYER 3: Midground Pine Forest Ridges & Winding River Basin (Depth: Moderate) */}
      <div
        style={{
          position: 'absolute',
          inset: '-40px',
          backgroundImage: `url('/images/illustrated/scene01_l3_midground.png')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(${offset.x * -32}px, ${offset.y * -16}px, 0)`,
          willChange: 'transform',
          zIndex: 3
        }}
      />

      {/* LAYER 5: Flying Birds in V-Formation Soaring Towards the Summit */}
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          backgroundImage: `url('/images/illustrated/scene01_l5_birds.png')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(${offset.x * -22}px, ${offset.y * -11}px, 0)`,
          willChange: 'transform',
          zIndex: 4
        }}
      />

      {/* LAYER 4: Foreground Cliff Bluff, Flora & Explorer Observer (Depth: Fast Parallax) */}
      <div
        style={{
          position: 'absolute',
          inset: '-50px',
          backgroundImage: `url('/images/illustrated/scene01_l4_foreground.png')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(${offset.x * -55}px, ${offset.y * -25}px, 0)`,
          willChange: 'transform',
          zIndex: 5
        }}
      />

      {/* =========================================================================
          LEFT-ALIGNED EDITORIAL TYPOGRAPHY & HERO CONTENT
          Inspired directly by the reference composition (VISITE layout)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(140px, 26vh, 260px)',
          left: 'clamp(32px, 6vw, 110px)',
          maxWidth: '560px',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          pointerEvents: 'auto'
        }}
      >
        {/* Eyebrow: Mountain Icon + Uppercase Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px'
          }}
        >
          <Mountain size={16} color="#ECFFB6" strokeWidth={2.4} />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: 'rgba(236, 255, 182, 0.92)',
              textTransform: 'uppercase'
            }}
          >
            JOURNEY TO NEW FRONTIERS • NORTH-EAST REGIONAL INTELLIGENCE
          </span>
        </div>

        {/* Display Title: THE NORTHEAST (Grand, Refined Editorial Serif) */}
        <h1
          style={{
            margin: '0 0 18px 0',
            fontFamily: "'Newsreader', 'Georgia', serif",
            fontSize: 'clamp(3.6rem, 7.2vw, 6.2rem)',
            fontWeight: 400,
            fontStyle: 'normal',
            lineHeight: 0.95,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textShadow: '0 4px 30px rgba(18, 14, 38, 0.85)'
          }}
        >
          THE<br />NORTHEAST
        </h1>

        {/* 3-Line Editorial Description Paragraph */}
        <p
          style={{
            margin: '0 0 28px 0',
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.82)',
            maxWidth: '480px',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.8)'
          }}
        >
          Away from the manic energy of modern metropolises lies the living geography of the Northeast.
          Soaring snow-capped peaks, ancient river gorges, and endless cloud forests combine to form
          an extraordinary sanctuary.
        </p>

        {/* "Start the journey ▶" Action Button (Pill style matching reference) */}
        <button
          onClick={handleStartJourney}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 28px',
            borderRadius: '9999px',
            background: '#FFFFFF',
            color: '#120E26',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.88rem',
            fontWeight: 700,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 0 15px rgba(255, 255, 255, 0.4)',
            transition: 'all 0.25s ease'
          }}
          className="neris-start-journey-btn hover:scale-105"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#ECFFB6';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#FFFFFF';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <span>Start the journey</span>
          <Play size={12} fill="#120E26" color="#120E26" />
        </button>
      </div>

      {/* Downward Scroll Indicator (Connecting smoothly to the river gorge) */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'auto'
        }}
      >
        <button
          onClick={handleStartJourney}
          title="Scroll down to enter the river gorge"
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
        >
          <ArrowDown size={18} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
};
