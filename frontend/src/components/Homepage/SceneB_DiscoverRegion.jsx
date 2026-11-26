import React from 'react';
import { Compass, Mountain, Wind, Droplets } from 'lucide-react';

/**
 * Scene B — Discover the Region
 * 
 * Narrative: Continues from the opening mountain hero into the living Northeast topography.
 * Headline: "A landscape of extraordinary complexity."
 * Visual: High-resolution environmental terrain (neris_clean_hills.jpg) with deep editorial styling.
 */
export const SceneB_DiscoverRegion = () => {
  return (
    <section
      id="scene-discover-region"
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
      className="neris-scene-discover"
    >
      {/* Background Subtle Gradient & Ambient Atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(180deg, #021619 0%, rgba(2, 22, 25, 0.75) 30%, rgba(2, 22, 25, 0.85) 70%, #021619 100%),
            url('/images/neris_clean_hills.jpg')
          `,
          backgroundPosition: 'center 40%',
          backgroundSize: 'cover',
          filter: 'brightness(0.88) contrast(1.08)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}
      >
        {/* Editorial Eyebrow */}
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
            DISCOVER THE REGION
          </span>
        </div>

        {/* Display Headline */}
        <h2
          style={{
            margin: '0 0 24px 0',
            fontFamily: "'Newsreader', 'Georgia', serif",
            fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)',
            fontWeight: 400,
            letterSpacing: '0.04em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            lineHeight: 1.12,
            maxWidth: '920px',
            textShadow: '0 2px 20px rgba(0, 0, 0, 0.85)'
          }}
        >
          A landscape of extraordinary complexity.
        </h2>

        {/* Editorial Narrative Paragraph */}
        <p
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(1.15rem, 2.0vw, 1.45rem)',
            color: 'rgba(236, 255, 182, 0.92)',
            lineHeight: 1.5,
            maxWidth: '780px',
            marginBottom: '48px',
            textShadow: '0 1px 12px rgba(0, 0, 0, 0.75)'
          }}
        >
          Spanning the glacier-fed crests of the Eastern Himalayas, the braided alluvial basin of the Brahmaputra, the rain-carved tablelands of Meghalaya, and the parallel mountain folds of the Indo-Burma ranges.
        </p>

        {/* 4 Geographical Ecosystem Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            marginTop: '36px'
          }}
        >
          {[
            {
              icon: Mountain,
              title: 'Himalayan Ridge Crests',
              desc: 'Glacial headwaters and high-altitude mountain passes exceeding 4,000 meters across northern Arunachal Pradesh, feeding torrential river systems.'
            },
            {
              icon: Droplets,
              title: 'Brahmaputra River Basin',
              desc: 'A vast braided watershed carrying monsoon runoff across 650 kilometers of Assam floodplains before converging towards the Bay of Bengal.'
            },
            {
              icon: Wind,
              title: 'Cloud-Carved Tablelands',
              desc: 'The elevated plateau of Meghalaya, home to Cherrapunji and Mawsynram, experiencing the most intense orographic precipitation on Earth.'
            },
            {
              icon: Compass,
              title: 'Parallel Mountain Folds',
              desc: 'North-south trending geological chains traversing Nagaland, Manipur, and Mizoram, characterized by steep valleys and narrow transport defiles.'
            }
          ].map((pillar, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(2, 22, 25, 0.78)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(236, 255, 182, 0.16)',
                borderRadius: '16px',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.65)',
                transition: 'all 0.3s ease'
              }}
              className="hover:border-lime-400/40 hover:-translate-y-1"
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'rgba(214, 251, 0, 0.12)',
                  border: '1px solid rgba(214, 251, 0, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-electric-lime, #D6FB00)'
                }}
              >
                <pillar.icon size={22} strokeWidth={2} />
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Newsreader', serif",
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--color-soft-lime, #ECFFB6)',
                  letterSpacing: '0.02em'
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  color: 'rgba(236, 255, 182, 0.75)'
                }}
              >
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
