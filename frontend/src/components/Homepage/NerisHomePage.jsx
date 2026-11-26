import React from 'react';
import { NerisHeroTopNav } from '../HeroSection/NerisHeroTopNav';
import { NerisContinuousLandscapeHero } from './NerisContinuousLandscapeHero';
import { NerisUnifiedFooter } from '../Navigation/NerisUnifiedFooter';

/**
 * NerisHomePage — Consolidated Continuous Geographical Storytelling Experience
 * 
 * Flow:
 * 1. Persistent Top Navigation: Mountain Triad SVG Logo + NERIS wordmark (subtitle removed),
 *    Home, Intelligence, Map, Resources, About, and circular user profile button.
 * 2. Continuous Landscape Journey (NerisContinuousLandscapeHero):
 *    - Opening scene: Approved living mountain vista with centered title:
 *      "THE NORTHEAST – EMERGENCY RESPONSE – INTELLIGENCE SYSTEM –" + circular scroll indicator.
 *    - Pinned scroll descent: Camera gently travels forward and downward into the mountain valley.
 *    - Gradual river reveal: Valley haze gently thins, revealing the natural winding braided river system
 *      with specular sunlight glints catching the water surface.
 *    - Geographical introduction: "A REGION SHAPED BY TERRAIN" and supporting copy emerge naturally
 *      within the darker valley contrast zone.
 *    - Fully reversible scrub on upward scroll.
 * 3. Unified Persistent Footer: Leads naturally directly from the geographical introduction.
 * 
 * Strict Content Restrictions:
 * - NO card grids, NO chapter numbering, NO repeated eyebrow labels.
 * - NO unapproved CTA buttons.
 */
export const NerisHomePage = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#021619',
        color: '#E5F5F2',
        overflowX: 'hidden'
      }}
      className="neris-homepage-master"
    >
      {/* 0. Persistent Top Navigation */}
      <NerisHeroTopNav />

      {/* 1. Master Continuous Living Mountain Landscape Journey */}
      <NerisContinuousLandscapeHero />

      {/* 2. Unified Master Footer */}
      <NerisUnifiedFooter />
    </div>
  );
};
