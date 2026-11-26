import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const NerisHeroScrollIndicator = ({ onScrollClick }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        opacity: 0,
        y: 20,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#section-cinematic-hero',
          start: 'top top',
          end: '18% top',
          scrub: 0.5
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleClick = () => {
    if (onScrollClick) {
      onScrollClick();
      return;
    }
    const el = document.getElementById('section-seven-sisters') || document.getElementById('section-regional-threat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 35,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'auto',
        willChange: 'transform, opacity'

      }}
    >
      <button
        onClick={handleClick}
        title="Scroll to Explore Intelligence Platform"
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          background: 'rgba(4, 22, 25, 0.75)',
          backdropFilter: 'blur(12px)',
          border: '1.5px solid rgba(214, 251, 0, 0.45)',
          color: 'var(--color-electric-lime, #D6FB00)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(0, 0, 0, 0.6), 0 0 14px rgba(214, 251, 0, 0.25)',
          transition: 'all 0.25s ease'
        }}
        className="neris-scroll-indicator-pulse hover:scale-110"
      >
        <ArrowDown size={20} strokeWidth={2.4} />
      </button>
    </div>
  );
};
