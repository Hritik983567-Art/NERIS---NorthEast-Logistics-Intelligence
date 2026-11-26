import React from 'react';
import { Compass, AlertTriangle, Navigation, Truck, Mountain, Activity, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * Scene E — What NERIS Enables (6 Distinct Editorial Compositions)
 * 
 * Rules:
 * - Varied, alternating editorial compositions (not 6 identical cards).
 * - Alternating image and text placement.
 * - Distinct visual direction for each capability.
 * - Clear identification of illustrative previews where applicable.
 */
export const SceneE_Capabilities = () => {
  const { setActiveTab } = useApp();

  return (
    <section
      id="scene-capabilities"
      style={{
        position: 'relative',
        width: '100%',
        background: 'linear-gradient(180deg, #021619 0%, #031D22 25%, #021619 50%, #031E24 75%, #021619 100%)',
        color: '#E5F5F2',
        padding: '120px 36px 140px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
      className="neris-scene-capabilities"
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Eyebrow */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '16px'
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
              CORE CAPABILITIES
            </span>
            <div style={{ width: '32px', height: '1.5px', background: 'var(--color-electric-lime, #D6FB00)' }} />
          </div>

          <h2
            style={{
              margin: '0 0 20px 0',
              fontFamily: "'Newsreader', 'Georgia', serif",
              fontSize: 'clamp(2.4rem, 5.0vw, 4.2rem)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.15
            }}
          >
            What NERIS Enables
          </h2>

          <p
            style={{
              margin: '0 auto',
              maxWidth: '680px',
              fontFamily: "'Newsreader', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 2.0vw, 1.35rem)',
              color: 'rgba(236, 255, 182, 0.88)',
              lineHeight: 1.5
            }}
          >
            A cohesive suite of spatial intelligence tools designed specifically to navigate the severe topography and transit vulnerabilities of Northeast India.
          </p>
        </div>

        {/* =========================================================================
            Capability 1: Geographical Intelligence (Text Left, Wide Visual Right)
            ========================================================================= */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '110px'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.30em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              01 &mdash; TOPOGRAPHY & SPATIAL DATA
            </div>
            <h3
              style={{
                margin: '0 0 16px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)',
                lineHeight: 1.2
              }}
            >
              Geographical Intelligence
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.90rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0'
              }}
            >
              By fusing digital elevation models with regional watershed cartography, NERIS provides emergency responders with continuous understanding of slope angles, mountain defiles, and natural hydrological boundaries before assets are deployed into the field.
            </p>
            <div style={{ display: 'flex', gap: '20px', fontSize: '0.82rem', color: 'rgba(236, 255, 182, 0.90)' }}>
              <div>&bull; Multi-scale elevation profiles</div>
              <div>&bull; Riverbed drainage contours</div>
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1.5px solid rgba(236, 255, 182, 0.20)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
              minHeight: '320px'
            }}
          >
            <img
              src="/images/neris_clean_valley.jpg"
              alt="Geographical intelligence terrain"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(2, 22, 25, 0.85)',
                backdropFilter: 'blur(8px)',
                fontSize: '0.70rem',
                fontFamily: 'monospace',
                color: '#D6FB00'
              }}
            >
              Digital Elevation Model Preview
            </div>
          </div>
        </div>

        {/* =========================================================================
            Capability 2: Incident Monitoring (Wide Visual Left, Text Right)
            ========================================================================= */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '110px'
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1.5px solid rgba(236, 255, 182, 0.20)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
              minHeight: '320px',
              order: 2
            }}
            className="md:order-1"
          >
            <img
              src="/images/news/landslide.jpg"
              alt="Verified incident field verification"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(2, 22, 25, 0.88)',
                backdropFilter: 'blur(8px)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#FFB800',
                border: '1px solid rgba(255, 184, 0, 0.40)'
              }}
            >
              Hazard Verification Protocol
            </div>
          </div>

          <div style={{ order: 1 }} className="md:order-2">
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.30em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              02 &mdash; SITUATIONAL VERIFICATION
            </div>
            <h3
              style={{
                margin: '0 0 16px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)',
                lineHeight: 1.2
              }}
            >
              Incident Monitoring
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.90rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0'
              }}
            >
              Ground-level hazards—including flash mudslides, washed-out culverts, and bridge scouring—are captured with exact geographic coordinates, photographic validation, and road obstruction severity to prevent false reporting and convoy delays.
            </p>
            <div style={{ display: 'flex', gap: '20px', fontSize: '0.82rem', color: 'rgba(236, 255, 182, 0.90)' }}>
              <div>&bull; GPS-tagged hazard coordinates</div>
              <div>&bull; Offline sync via IndexedDB</div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            Capability 3: Emergency Route Planning (Editorial Split Card Layout)
            ========================================================================= */}
        <div
          style={{
            background: 'rgba(2, 22, 25, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(236, 255, 182, 0.20)',
            borderRadius: '24px',
            padding: '48px 40px',
            marginBottom: '110px',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.80)'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'center'
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.30em',
                  color: 'var(--color-electric-lime, #D6FB00)',
                  textTransform: 'uppercase',
                  marginBottom: '12px'
                }}
              >
                03 &mdash; DYNAMIC TRANSIT DISPATCH
              </div>
              <h3
                style={{
                  margin: '0 0 16px 0',
                  fontFamily: "'Newsreader', serif",
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                  fontWeight: 600,
                  color: 'var(--color-soft-lime, #ECFFB6)',
                  lineHeight: 1.2
                }}
              >
                Emergency Route Planning
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.90rem',
                  lineHeight: 1.7,
                  color: 'rgba(236, 255, 182, 0.78)',
                  margin: '0 0 20px 0'
                }}
              >
                When a primary highway such as NH-27 or NH-2 experiences severe disruption, traditional navigation fails. NERIS computes secondary mountain passes, evaluating slope safety and river flood warnings to generate safe transit routes for emergency vehicles.
              </p>
            </div>

            <div
              style={{
                background: 'rgba(0, 84, 95, 0.25)',
                border: '1px solid rgba(214, 251, 0, 0.30)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#D6FB00', textTransform: 'uppercase', letterSpacing: '0.10em' }}>
                Multi-Corridor Safety Analysis
              </div>
              <div style={{ fontSize: '0.84rem', color: '#ECFFB6', lineHeight: 1.5 }}>
                Evaluates active rainfall rates, bridge load capacities, and real-time passability across 6,800+ kilometers of national and state highway networks in Northeast India.
              </div>
              <div style={{ fontSize: '0.74rem', color: 'rgba(236, 255, 182, 0.60)', fontFamily: 'monospace' }}>
                Algorithmic routing based on terrain risk profiles.
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            Capability 4: Fleet Coordination (Text Left, Image Right)
            ========================================================================= */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '110px'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.30em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              04 &mdash; RESOURCE TELEMETRY
            </div>
            <h3
              style={{
                margin: '0 0 16px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)',
                lineHeight: 1.2
              }}
            >
              Fleet Coordination
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.90rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: '0 0 24px 0'
              }}
            >
              Maintains full spatial awareness of emergency ambulances, NDRF rescue convoys, food grain trucks, and heavy clearing machinery moving across remote sectors with intermittent cellular connectivity.
            </p>
            <div style={{ display: 'flex', gap: '20px', fontSize: '0.82rem', color: 'rgba(236, 255, 182, 0.90)' }}>
              <div>&bull; Convoy headway tracking</div>
              <div>&bull; Critical cargo monitoring</div>
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1.5px solid rgba(236, 255, 182, 0.20)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
              minHeight: '300px'
            }}
          >
            <img
              src="/images/news/truck_convoy.jpg"
              alt="Emergency convoy fleet logistics"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(2, 22, 25, 0.88)',
                backdropFilter: 'blur(8px)',
                fontSize: '0.72rem',
                fontFamily: 'monospace',
                color: '#ECFFB6'
              }}
            >
              High-Altitude Relief Convoy Coordination
            </div>
          </div>
        </div>

        {/* =========================================================================
            Capabilities 5 & 6: Terrain Hazard Intelligence & Regional Awareness
            ========================================================================= */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '36px'
          }}
        >
          {/* Card 5 */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              border: '1.5px solid rgba(236, 255, 182, 0.18)',
              borderRadius: '20px',
              padding: '36px 30px'
            }}
          >
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.30em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              05 &mdash; MULTI-HAZARD MAPPING
            </div>
            <h3
              style={{
                margin: '0 0 14px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: '1.6rem',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)'
              }}
            >
              Terrain & Hazard Intelligence
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.88rem',
                lineHeight: 1.65,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: 0
              }}
            >
              Integrates rainfall intensity, soil saturation estimates, and river station stage levels to assess geological vulnerability before landslides occur, empowering preventative road closures.
            </p>
          </div>

          {/* Card 6 */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              border: '1.5px solid rgba(236, 255, 182, 0.18)',
              borderRadius: '20px',
              padding: '36px 30px'
            }}
          >
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.30em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              06 &mdash; UNIFIED COMMAND
            </div>
            <h3
              style={{
                margin: '0 0 14px 0',
                fontFamily: "'Newsreader', serif",
                fontSize: '1.6rem',
                fontWeight: 600,
                color: 'var(--color-soft-lime, #ECFFB6)'
              }}
            >
              Regional Situational Awareness
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.88rem',
                lineHeight: 1.65,
                color: 'rgba(236, 255, 182, 0.78)',
                margin: 0
              }}
            >
              Connects all seven states into one shared operating picture, ensuring that when an incident disrupts transit between Assam and Manipur or Meghalaya and Tripura, all relevant state agencies have instant, synchronized visibility.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
