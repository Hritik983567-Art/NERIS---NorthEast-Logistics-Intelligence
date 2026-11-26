import React from 'react';
import { NerisUnifiedNav } from '../Navigation/NerisUnifiedNav';
import { NerisUnifiedFooter } from '../Navigation/NerisUnifiedFooter';
import { Layers, Activity, Cpu, Compass, Route, ShieldCheck, Database, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * IntelligencePage — Explaining Geographical Intelligence & Architecture
 * 
 * Narrative:
 * - What is Geographical Intelligence in mountain emergency transit?
 * - Digital Elevation Topography (DEM) modeling.
 * - Hydrological basin surge prediction.
 * - Dynamic slope vulnerability index.
 * - Corridor passability and route recomputation.
 */
export const IntelligencePage = () => {
  const { setActiveTab } = useApp();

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
      className="neris-intelligence-page"
    >
      <NerisUnifiedNav />

      {/* Header */}
      <section
        style={{
          padding: '160px 36px 90px',
          background: 'linear-gradient(180deg, #010F11 0%, #021619 50%, #031D22 100%)',
          borderBottom: '1px solid rgba(236, 255, 182, 0.12)',
          textAlign: 'center'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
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
              SPATIAL INTELLIGENCE ARCHITECTURE
            </span>
            <div style={{ width: '32px', height: '1.5px', background: 'var(--color-electric-lime, #D6FB00)' }} />
          </div>

          <h1
            style={{
              margin: '0 0 24px 0',
              fontFamily: "'Newsreader', 'Georgia', serif",
              fontSize: 'clamp(2.6rem, 5.5vw, 4.6rem)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.12
            }}
          >
            Geographical Intelligence
          </h1>

          <p
            style={{
              margin: '0 auto',
              maxWidth: '800px',
              fontFamily: "'Newsreader', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.15rem, 2.0vw, 1.45rem)',
              color: 'rgba(236, 255, 182, 0.92)',
              lineHeight: 1.55
            }}
          >
            How terrain physics, watershed dynamics, and real-time passability converge to power emergency transit decision-making across Northeast India.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '90px 36px 120px' }}>
        {/* Section 1: The Core Intelligence Concept */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '56px',
            alignItems: 'center',
            marginBottom: '100px'
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Newsreader', serif",
                fontSize: 'clamp(2.0rem, 3.5vw, 2.8rem)',
                fontWeight: 400,
                color: 'var(--color-soft-lime, #ECFFB6)',
                margin: '0 0 20px 0',
                lineHeight: 1.2
              }}
            >
              Moving Beyond Static Maps
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.92rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.82)',
                marginBottom: '20px'
              }}
            >
              Traditional navigation apps treat road networks as static two-dimensional line strings. In the mountainous terrain of the Northeast, roads are intimately bound to vertical geography: slope inclination, geological rock bedding, rainfall saturation, and tributary runoff.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.92rem',
                lineHeight: 1.7,
                color: 'rgba(236, 255, 182, 0.82)',
                margin: 0
              }}
            >
              NERIS treats the highway corridor as an active component of its surrounding watershed. By modeling the physical interaction between steep terrain and monsoon water volume, the platform provides predictive intelligence rather than reactive notification.
            </p>
          </div>

          <div
            style={{
              background: 'rgba(2, 22, 25, 0.85)',
              border: '1.5px solid rgba(236, 255, 182, 0.20)',
              borderRadius: '24px',
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.70)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(236, 255, 182, 0.12)', paddingBottom: '16px' }}>
              <Cpu size={22} color="#D6FB00" />
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ECFFB6', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Spatial Computing Pipeline
              </div>
            </div>

            {[
              { title: 'Digital Elevation Modeling', desc: 'Slope gradient analysis identifying slopes exceeding critical shear failure angles (>35°).' },
              { title: 'Hydrological Discharge Integration', desc: 'Connecting CWC river stations with flood level alert thresholds.' },
              { title: 'Passability Friction Factor', desc: 'Computing dynamic transit speed penalties based on weather conditions and road surface integrity.' }
            ].map((item, idx) => (
              <div key={idx} style={{ padding: '14px', borderRadius: '10px', background: 'rgba(0, 84, 95, 0.20)', border: '1px solid rgba(236, 255, 182, 0.10)' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ECFFB6' }}>{item.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(236, 255, 182, 0.70)', marginTop: '4px' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Four Core Spatial Pillars */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(2.0rem, 3.6vw, 3.0rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 16px 0'
            }}
          >
            Core Intelligence Capabilities
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
            marginBottom: '90px'
          }}
        >
          {[
            {
              icon: Layers,
              title: 'Multi-Hazard Layering',
              desc: 'Overlays real-time rainfall radar, flood inundation masks, and reported road slips directly over topographically rendered maps.'
            },
            {
              icon: Route,
              title: 'Alternative Corridor Solver',
              desc: 'Identifies viable state highway detours when critical national arteries like NH-27, NH-2, or NH-6 suffer major blockages.'
            },
            {
              icon: Activity,
              title: 'Convoy Pacing & Headway',
              desc: 'Assists responders in staging emergency supply convoys with speed limits calibrated to mountain ghat road hazards.'
            },
            {
              icon: ShieldCheck,
              title: 'Multi-Agency Synchronization',
              desc: 'Provides a common operating picture across ASDMA, NDRF, Border Roads Organisation, and district disaster management units.'
            }
          ].map((card, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(2, 22, 25, 0.80)',
                border: '1.5px solid rgba(236, 255, 182, 0.16)',
                borderRadius: '20px',
                padding: '32px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.60)'
              }}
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
                <card.icon size={22} strokeWidth={2} />
              </div>
              <h3 style={{ margin: 0, fontFamily: "'Newsreader', serif", fontSize: '1.30rem', color: '#ECFFB6' }}>
                {card.title}
              </h3>
              <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: '0.86rem', lineHeight: 1.65, color: 'rgba(236, 255, 182, 0.75)' }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA to Interactive Map */}
        <div
          style={{
            background: 'linear-gradient(180deg, rgba(0, 84, 95, 0.40) 0%, rgba(2, 22, 25, 0.90) 100%)',
            border: '1.5px solid rgba(214, 251, 0, 0.35)',
            borderRadius: '24px',
            padding: '56px 40px',
            textAlign: 'center'
          }}
        >
          <h3
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              color: '#ECFFB6',
              margin: '0 0 16px 0'
            }}
          >
            Experience the Operational GIS Map
          </h3>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.94rem',
              color: 'rgba(236, 255, 182, 0.85)',
              maxWidth: '640px',
              margin: '0 auto 32px'
            }}
          >
            Interact with live elevation data, corridor status overlays, and incident reports across the seven Northeastern states.
          </p>
          <button
            onClick={() => {
              setActiveTab('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              padding: '14px 32px',
              borderRadius: '9999px',
              background: 'var(--color-electric-lime, #D6FB00)',
              color: '#021619',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.92rem',
              fontWeight: 800,
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            className="hover:scale-105"
          >
            <span>Launch Interactive GIS Map</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>

      <NerisUnifiedFooter />
    </div>
  );
};
