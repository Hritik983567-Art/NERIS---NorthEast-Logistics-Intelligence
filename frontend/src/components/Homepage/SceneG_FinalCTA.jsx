import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, ArrowRight, MapPin, Radio } from 'lucide-react';

/**
 * Scene G — Final Call to Action
 * 
 * Narrative: Closes the homepage promotional journey with a clear, memorable invitation.
 * Headline: "A clearer view of the region. A more connected approach to response."
 * Action: Platform Access / Operational GIS Map.
 * Transitions naturally into the unified footer.
 */
export const SceneG_FinalCTA = () => {
  const { setActiveTab, isAuthenticated } = useApp();

  const handleLaunchPlatform = () => {
    if (isAuthenticated) {
      setActiveTab('map');
    } else {
      setActiveTab('login');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMap = () => {
    setActiveTab('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="scene-final-cta"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '75vh',
        background: 'linear-gradient(180deg, #021619 0%, #00373E 40%, #00545F 70%, #021619 100%)',
        color: '#E5F5F2',
        padding: '120px 36px 140px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}
      className="neris-scene-cta"
    >
      {/* Background Graphic Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(214, 251, 0, 0.08) 0%, transparent 60%),
            url('/images/neris_clean_river.jpg')
          `,
          backgroundPosition: 'center 60%',
          backgroundSize: 'cover',
          filter: 'brightness(0.35) contrast(1.2)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '960px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Mountain Triad Mini Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <svg width="48" height="30" viewBox="0 0 68 38" fill="none">
            <polygon points="12,36 24,14 36,36" stroke="#D6FB00" strokeWidth="3" fill="none" />
            <polygon points="22,36 38,4 54,36" stroke="#D6FB00" strokeWidth="3.4" fill="none" />
            <polygon points="40,36 52,18 64,36" stroke="#D6FB00" strokeWidth="3" fill="none" />
          </svg>
        </div>

        {/* Display Headline */}
        <h2
          style={{
            margin: '0 0 24px 0',
            fontFamily: "'Newsreader', 'Georgia', serif",
            fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
            fontWeight: 400,
            letterSpacing: '0.04em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            lineHeight: 1.12,
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.90)'
          }}
        >
          A clearer view of the region.
          <br />
          <span style={{ color: '#FFFFFF' }}>A more connected approach to response.</span>
        </h2>

        {/* Narrative Description */}
        <p
          style={{
            margin: '0 auto 48px',
            maxWidth: '720px',
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
            lineHeight: 1.7,
            color: 'rgba(236, 255, 182, 0.88)',
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)'
          }}
        >
          NERIS equips emergency responders, state disaster authorities, and transit planners with verified geographical awareness across Arunachal Pradesh, Assam, Meghalaya, Manipur, Mizoram, Nagaland, and Tripura.
        </p>

        {/* Dual Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}
        >
          <button
            onClick={handleLaunchPlatform}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 36px',
              borderRadius: '9999px',
              background: 'var(--color-electric-lime, #D6FB00)',
              color: '#021619',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.96rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 32px rgba(214, 251, 0, 0.45)',
              transition: 'all 0.25s ease'
            }}
            className="hover:scale-105"
          >
            <ShieldCheck size={18} strokeWidth={2.4} />
            <span>{isAuthenticated ? 'Open Command Centre' : 'Access Responder Platform'}</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>

          <button
            onClick={handleOpenMap}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 32px',
              borderRadius: '9999px',
              background: 'rgba(2, 22, 25, 0.75)',
              backdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(236, 255, 182, 0.35)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.96rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              cursor: 'pointer',
              transition: 'all 0.25s ease'
            }}
            className="hover:border-lime-400 hover:text-white"
          >
            <MapPin size={18} strokeWidth={2} />
            <span>Explore Operational GIS Map</span>
          </button>
        </div>
      </div>
    </section>
  );
};
