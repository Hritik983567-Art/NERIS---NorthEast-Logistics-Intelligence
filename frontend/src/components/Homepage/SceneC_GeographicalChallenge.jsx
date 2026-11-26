import React from 'react';
import { AlertTriangle, Route, CloudRain, ShieldAlert, ArrowRight } from 'lucide-react';

/**
 * Scene C — Understanding the Geographical Challenge
 * 
 * Narrative: Realities of emergency response and transit across difficult topography.
 * Headline: "When geography becomes a challenge, awareness becomes essential."
 * Focus: Mountain road bottlenecks, severe monsoon exposure, single-corridor vulnerabilities.
 */
export const SceneC_GeographicalChallenge = () => {
  return (
    <section
      id="scene-geographical-challenge"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #021619 0%, #031D22 35%, #04242A 70%, #021619 100%)',
        color: '#E5F5F2',
        padding: '120px 36px 140px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
      className="neris-scene-challenge"
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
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
            THE OPERATIONAL REALITY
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
            maxWidth: '1040px'
          }}
        >
          When geography becomes a challenge, awareness becomes essential.
        </h2>

        <p
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2.0vw, 1.4rem)',
            color: 'rgba(236, 255, 182, 0.90)',
            lineHeight: 1.5,
            maxWidth: '820px',
            marginBottom: '64px'
          }}
        >
          In a terrain where a single rockfall can isolate entire districts and swollen rivers submerge arterial highways, emergency response requires immediate, verified geographical intelligence.
        </p>

        {/* 3 Large Editorial Challenge Columns with Visual Panels */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px'
          }}
        >
          {/* Card 1: Mountain Corridors & Single-Point Vulnerability */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(236, 255, 182, 0.16)',
              borderRadius: '20px',
              padding: '36px 30px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.70)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(214, 251, 0, 0.10)',
                border: '1px solid rgba(214, 251, 0, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-electric-lime, #D6FB00)',
                marginBottom: '20px'
              }}
            >
              <Route size={24} strokeWidth={2} />
            </div>

            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: '1.45rem',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)'
              }}
            >
              Single-Corridor Transit Lifelines
            </h3>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.88rem',
                lineHeight: 1.65,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0',
                flex: 1
              }}
            >
              Major national corridors—such as NH-27 through the Dima Hasao hills and NH-2 linking Dimapur to Imphal—navigate narrow geological gorges where slope failures cause total vehicular halt with no immediate bypass.
            </p>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.12)',
                fontSize: '0.80rem',
                color: 'rgba(236, 255, 182, 0.90)'
              }}
            >
              <strong style={{ color: 'var(--color-electric-lime, #D6FB00)' }}>Transit Reality:</strong> Over 40% of inter-state freight transit in the region depends on single arterial axes.
            </div>
          </div>

          {/* Card 2: Extreme Monsoon & Hydrological Surges */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(236, 255, 182, 0.16)',
              borderRadius: '20px',
              padding: '36px 30px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.70)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(214, 251, 0, 0.10)',
                border: '1px solid rgba(214, 251, 0, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-electric-lime, #D6FB00)',
                marginBottom: '20px'
              }}
            >
              <CloudRain size={24} strokeWidth={2} />
            </div>

            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: '1.45rem',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)'
              }}
            >
              Hydrological Volatility & Inundation
            </h3>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.88rem',
                lineHeight: 1.65,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0',
                flex: 1
              }}
            >
              During peak monsoon, mountain catchments direct colossal volumes of water into the Brahmaputra and Barak basins, causing river surges that breach flood protection embankments and sever low-lying road networks.
            </p>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.12)',
                fontSize: '0.80rem',
                color: 'rgba(236, 255, 182, 0.90)'
              }}
            >
              <strong style={{ color: 'var(--color-electric-lime, #D6FB00)' }}>Drainage Fact:</strong> The Brahmaputra discharges an average of over 19,000 cubic meters of water per second during flood stages.
            </div>
          </div>

          {/* Card 3: Dispersed Response Across High Elevations */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(236, 255, 182, 0.16)',
              borderRadius: '20px',
              padding: '36px 30px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.70)'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(214, 251, 0, 0.10)',
                border: '1px solid rgba(214, 251, 0, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-electric-lime, #D6FB00)',
                marginBottom: '20px'
              }}
            >
              <ShieldAlert size={24} strokeWidth={2} />
            </div>

            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: '1.45rem',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)'
              }}
            >
              Coordinating Dispersed Operations
            </h3>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.88rem',
                lineHeight: 1.65,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0',
                flex: 1
              }}
            >
              With hundreds of remote administrative subdivisions scattered across elevation differences from 50m to 4,500m, dispatching rescue convoys and medical relief requires real-time knowledge of passability before transit begins.
            </p>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(0, 84, 95, 0.22)',
                border: '1px solid rgba(236, 255, 182, 0.12)',
                fontSize: '0.80rem',
                color: 'rgba(236, 255, 182, 0.90)'
              }}
            >
              <strong style={{ color: 'var(--color-electric-lime, #D6FB00)' }}>Coordination Mandate:</strong> Inter-agency synchronization between SDMA, NDRF, and border transit agencies is vital.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
