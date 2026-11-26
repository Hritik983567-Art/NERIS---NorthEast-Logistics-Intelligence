import React from 'react';
import { LivingLandscapeBackground } from './LivingLandscapeBackground';
import { NerisUnifiedNav } from '../Navigation/NerisUnifiedNav';
import { NerisHeroHeadline } from './NerisHeroHeadline';
import { NerisHeroScrollIndicator } from './NerisHeroScrollIndicator';

/**
 * NerisCinematicHero — Master Restored Hero Experience (Scene A)
 * 
 * Strict Restoration Specifications:
 * 1. Background: Cinematic Northeast mountain landscape (snow peaks, valley, dark pine trees)
 *    with original dark teal/blue atmospheric color grading and living ecosystem dynamics.
 * 2. Top Navigation: Authentic NERIS mountain triad logo + wordmark;
 *    Home, Intelligence, Seven States, Resources, About, GIS Map, Platform Access.
 * 3. Centered Hero Title: Small spaced-out "T H E", elegant large serif "NORTHEAST" with corner brackets ┌ ┐,
 *    and subordinate lines "– EMERGENCY RESPONSE –" and "– INTELLIGENCE SYSTEM –".
 * 4. Bottom Center: Circular scroll-down indicator with down arrow ↓.
 * 5. Clean Environment: REMOVED floating 3D map, glowing regional outlines, state labels,
 *    and artificial map panels.
 */
export const NerisCinematicHero = ({ onExploreClick, onSelectState, hideTopNav = false }) => {
  const handleScrollToNext = () => {
    if (onExploreClick) {
      onExploreClick();
      return;
    }
    const el = document.getElementById('scene-discover-region') || document.getElementById('section-seven-sisters');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="section-cinematic-hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '680px',
        maxHeight: '1080px',
        overflow: 'hidden',
        backgroundColor: '#021619',
        color: '#E5F5F2'
      }}
      className="neris-cinematic-hero-wrapper"
    >
      {/* 1. Photorealistic Mountain Landscape + Living Atmospheric Movement */}
      <LivingLandscapeBackground />

      {/* 2. Top Navigation Bar (Logo, Nav Links, Platform Access) */}
      {!hideTopNav && <NerisUnifiedNav />}

      {/* 3. Centered Editorial Headline with Scroll-Controlled Upward Fade */}
      <NerisHeroHeadline />

      {/* 4. Circular Downward Scroll Indicator (Bottom Center) */}
      <NerisHeroScrollIndicator onScrollClick={handleScrollToNext} />
    </section>
  );
};
