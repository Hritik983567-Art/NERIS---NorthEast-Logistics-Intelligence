import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * NerisHeroHeadline — Master Cinematic Editorial Headline for NERIS Homepage
 * 
 * Specifications:
 * 1. "THE": Small, refined uppercase overline, spaced-out tracking, editorial serif/sans balance.
 * 2. "NORTHEAST": Dominant high-contrast serif display title with delicate corner brackets ┌ ┐,
 *    multi-layered natural shadow and depth without artificial neon glow.
 * 3. "– EMERGENCY RESPONSE –": Sophisticated uppercase in warm ivory/soft lime (#ECFFB6),
 *    carefully tracked, clearly readable against sky and clouds.
 * 4. "– INTELLIGENCE SYSTEM –": Proportional visual hierarchy, slightly smaller typography,
 *    harmonious alignment.
 * 5. Scroll-Controlled Typography:
 *    - Uses GSAP ScrollTrigger with scrub.
 *    - On scroll down: "THE" and "NORTHEAST" move upward with subtle scale reduction (1.0 -> 0.94),
 *      subtitle lines follow upward and fade out smoothly before the next chapter begins.
 *    - On scroll up: Perfectly and reversibly restores to exact original position, scale, and opacity.
 */
export const NerisHeroHeadline = () => {
  const containerRef = useRef(null);
  const theLineRef = useRef(null);
  const northeastRef = useRef(null);
  const sublinesRef = useRef(null);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Coordinated scroll-driven typography transition
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#section-cinematic-hero',
          start: 'top top',
          end: 'bottom 45%',
          scrub: 0.65,
          invalidateOnRefresh: true
        }
      });

      // 1. "THE" moves gently upward and fades
      tl.to(
        theLineRef.current,
        {
          y: -36,
          opacity: 0,
          ease: 'power2.out'
        },
        0
      );

      // 2. "NORTHEAST" moves upward with very slight scale reduction
      tl.to(
        northeastRef.current,
        {
          y: -58,
          scale: 0.93,
          opacity: 0,
          ease: 'power2.out'
        },
        0
      );

      // 3. Subordinate lines follow upward with natural delay and fade out
      tl.to(
        sublinesRef.current,
        {
          y: -44,
          opacity: 0,
          ease: 'power2.out'
        },
        0.04
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="neris-hero-headline-container"
      style={{
        position: 'absolute',
        top: '94px',
        left: 0,
        width: '100%',
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 24px',
        pointerEvents: 'none',
        willChange: 'transform, opacity'
      }}
    >
      {/* 1. Overline: T H E (Spaced-out tracking, editorial precision) */}
      <span
        ref={theLineRef}
        style={{
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 'clamp(0.68rem, 0.82vw, 0.76rem)',
          fontWeight: 600,
          letterSpacing: '0.62em',
          color: 'var(--color-soft-lime, #ECFFB6)',
          textTransform: 'uppercase',
          marginBottom: '6px',
          opacity: 0.88,
          textShadow: '0 1px 3px rgba(0, 0, 0, 0.90), 0 4px 12px rgba(2, 22, 25, 0.70)',
          userSelect: 'none',
          willChange: 'transform, opacity'
        }}
      >
        T H E
      </span>

      {/* 2. Main Display Headline: NORTHEAST with Refined Framing Corner Brackets ┌ ┐ */}
      <div
        ref={northeastRef}
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2px clamp(16px, 3.2vw, 36px)',
          marginBottom: '10px',
          transformOrigin: 'center center',
          willChange: 'transform, opacity'
        }}
      >
        {/* Top-Left Bracket ┌ */}
        <span
          style={{
            position: 'absolute',
            top: '-2px',
            left: 0,
            fontFamily: 'monospace, serif',
            fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
            lineHeight: 1,
            color: 'rgba(236, 255, 182, 0.45)',
            userSelect: 'none'
          }}
          aria-hidden="true"
        >
          ┌
        </span>

        {/* Display Title: NORTHEAST */}
        <h1
          style={{
            margin: 0,
            fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
            fontSize: 'clamp(2.1rem, 3.9vw, 3.4rem)',
            fontWeight: 400,
            fontStyle: 'normal',
            letterSpacing: '0.24em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            lineHeight: 1.14,
            // Layered natural depth: subtle crisp key shadow + soft atmospheric ambient occlusion
            textShadow: `
              0 2px 4px rgba(0, 0, 0, 0.95),
              0 6px 18px rgba(2, 22, 25, 0.85),
              0 14px 38px rgba(0, 15, 20, 0.65)
            `,
            userSelect: 'none'
          }}
        >
          NORTHEAST
        </h1>

        {/* Top-Right Bracket ┐ */}
        <span
          style={{
            position: 'absolute',
            top: '-2px',
            right: 0,
            fontFamily: 'monospace, serif',
            fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
            lineHeight: 1,
            color: 'rgba(236, 255, 182, 0.45)',
            userSelect: 'none'
          }}
          aria-hidden="true"
        >
          ┐
        </span>
      </div>

      {/* 3 & 4. Subordinate Lines: – EMERGENCY RESPONSE – and – INTELLIGENCE SYSTEM – */}
      <div
        ref={sublinesRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          willChange: 'transform, opacity'
        }}
      >
        {/* Line 1: – EMERGENCY RESPONSE – */}
        <div
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(0.70rem, 0.96vw, 0.83rem)',
            fontWeight: 600,
            letterSpacing: '0.38em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            lineHeight: 1.55,
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.95), 0 4px 14px rgba(2, 22, 25, 0.85)',
            opacity: 0.94,
            userSelect: 'none'
          }}
        >
          – EMERGENCY RESPONSE –
        </div>

        {/* Line 2: – INTELLIGENCE SYSTEM – */}
        <div
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(0.65rem, 0.88vw, 0.77rem)',
            fontWeight: 600,
            letterSpacing: '0.40em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            lineHeight: 1.55,
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.95), 0 4px 14px rgba(2, 22, 25, 0.85)',
            opacity: 0.88,
            userSelect: 'none'
          }}
        >
          – INTELLIGENCE SYSTEM –
        </div>
      </div>
    </div>
  );
};
