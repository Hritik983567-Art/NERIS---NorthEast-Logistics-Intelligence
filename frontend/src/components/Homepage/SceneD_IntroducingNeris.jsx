import React from 'react';
import { Layers, Activity, ShieldCheck, MapPin, Cpu, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * Scene D — Introducing NERIS
 * 
 * Narrative: Connects physical mountain geography to digital intelligence representation.
 * Progression: Natural landscape -> elevation contours -> spatial intelligence layers.
 * Headline: "Understanding the terrain. Connecting the response."
 */
export const SceneD_IntroducingNeris = () => {
  const { setActiveTab } = useApp();

  return (
    <section
      id="scene-introducing-neris"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#021619',
        color: '#E5F5F2',
        padding: '120px 36px 140px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}
      className="neris-scene-intro"
    >
      {/* Background Graphic: Contour Grid & Digital Elevation Mesh */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 75% 50%, rgba(0, 84, 95, 0.45) 0%, transparent 60%),
            linear-gradient(180deg, #021619 0%, rgba(2, 22, 25, 0.90) 50%, #021619 100%),
            url('/images/neris_clean_valley.jpg')
          `,
          backgroundPosition: 'center 45%',
          backgroundSize: 'cover',
          filter: 'brightness(0.70) contrast(1.15)',
          pointerEvents: 'none'
        }}
      />

      {/* SVG Contour Lines Overlay */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.16,
          pointerEvents: 'none'
        }}
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path d="M-100 200 C300 280 600 120 900 320 C1200 480 1400 340 1600 420" stroke="#D6FB00" strokeWidth="1.2" strokeDasharray="6 4" />
        <path d="M-100 350 C250 420 580 280 880 440 C1180 580 1380 460 1600 520" stroke="#ECFFB6" strokeWidth="1" />
        <path d="M-100 500 C200 580 560 420 860 560 C1160 680 1360 580 1600 620" stroke="#D6FB00" strokeWidth="1.2" strokeDasharray="8 6" />
        <path d="M-100 650 C220 720 540 560 840 680 C1140 780 1340 700 1600 720" stroke="#ECFFB6" strokeWidth="1" />
      </svg>

      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '56px',
            alignItems: 'center'
          }}
        >
          {/* Left Column: Narrative Introduction */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '18px'
              }}
            >
              <div style={{ width: '32px', height: '1.5px', background: 'var(--color-electric-lime, #D6FB00)' }} />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.40em',
                  color: 'var(--color-electric-lime, #D6FB00)',
                  textTransform: 'uppercase'
                }}
              >
                THE NERIS SOLUTION
              </span>
            </div>

            <h2
              style={{
                margin: '0 0 24px 0',
                fontFamily: "'Newsreader', 'Georgia', serif",
                fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)',
                fontWeight: 400,
                letterSpacing: '0.04em',
                color: 'var(--color-soft-lime, #ECFFB6)',
                textTransform: 'uppercase',
                lineHeight: 1.12
              }}
            >
              Understanding the terrain. Connecting the response.
            </h2>

            <p
              style={{
                fontFamily: "'Newsreader', serif",
                fontStyle: 'italic',
                fontSize: 'clamp(1.15rem, 1.8vw, 1.38rem)',
                color: 'rgba(236, 255, 182, 0.94)',
                lineHeight: 1.55,
                margin: '0 0 28px 0'
              }}
            >
              NERIS bridges the gap between raw mountain geography and emergency operations—synthesizing elevation models, watershed telemetry, corridor passability, and multi-agency response into one unified spatial intelligence framework.
            </p>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.90rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 36px 0'
              }}
            >
              Rather than relying on isolated district communication channels or generic road navigation algorithms that fail during natural disasters, NERIS models terrain slope gradients, river surge heights, and historical mudslide vulnerabilities to recommend safe, verified transit corridors.
            </p>

            <button
              onClick={() => {
                setActiveTab('intelligence');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '9999px',
                background: 'var(--color-electric-lime, #D6FB00)',
                color: '#021619',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.86rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(214, 251, 0, 0.35)',
                transition: 'all 0.25s ease'
              }}
              className="hover:scale-105"
            >
              <span>Explore Intelligence Architecture</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </button>
          </div>

          {/* Right Column: Visual Spatial Layers Demonstration Card */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.88)',
              backdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(236, 255, 182, 0.22)',
              borderRadius: '24px',
              padding: '36px 32px',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.80)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(236, 255, 182, 0.12)', paddingBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Layers size={20} color="#D6FB00" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', color: '#ECFFB6', textTransform: 'uppercase' }}>
                  Spatial Intelligence Layers
                </span>
              </div>
              <span style={{ fontSize: '0.70rem', color: 'rgba(236, 255, 182, 0.50)', fontFamily: 'monospace' }}>
                WGS84 / SRTM DEM
              </span>
            </div>

            {/* Layer 1: Topography & Slope Mesh */}
            <div
              style={{
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(214, 251, 0, 0.30)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px'
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#D6FB00', marginTop: '6px' }} />
              <div>
                <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#ECFFB6' }}>Layer 01 — Digital Elevation Topography</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(236, 255, 182, 0.70)', marginTop: '4px' }}>
                  High-resolution 3D slope gradient and ridge-pass modeling across the 7 Northeastern states.
                </div>
              </div>
            </div>

            {/* Layer 2: Hydrological Watershed Dynamics */}
            <div
              style={{
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.18)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px'
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#38BDF8', marginTop: '6px' }} />
              <div>
                <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#ECFFB6' }}>Layer 02 — Watershed & River Gauge Telemetry</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(236, 255, 182, 0.70)', marginTop: '4px' }}>
                  Brahmaputra and Barak river basin surge monitoring with danger-level elevation thresholds.
                </div>
              </div>
            </div>

            {/* Layer 3: Dynamic Highway Corridor Passability */}
            <div
              style={{
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.18)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px'
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B', marginTop: '6px' }} />
              <div>
                <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#ECFFB6' }}>Layer 03 — Corridor Passability & Incidents</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(236, 255, 182, 0.70)', marginTop: '4px' }}>
                  Verified field incident reporting tracking rockfalls, bridge status, and active detour corridors.
                </div>
              </div>
            </div>

            {/* Layer 4: Multi-Agency Dispatch Synchronization */}
            <div
              style={{
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.18)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px'
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', marginTop: '6px' }} />
              <div>
                <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#ECFFB6' }}>Layer 04 — Coordinated Transit Dispatch</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(236, 255, 182, 0.70)', marginTop: '4px' }}>
                  Synchronizing relief convoys, emergency medical transport, and evacuation route selection.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
