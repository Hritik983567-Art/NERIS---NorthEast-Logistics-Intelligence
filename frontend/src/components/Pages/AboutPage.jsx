import React from 'react';
import { NerisUnifiedNav } from '../Navigation/NerisUnifiedNav';
import { NerisUnifiedFooter } from '../Navigation/NerisUnifiedFooter';
import { Compass, ShieldCheck, Mountain, Users, Cpu, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * AboutPage — Mission, Geographical Mandate & System Approach
 * 
 * Explains:
 * - What NERIS is: North-East Regional Emergency Transit System.
 * - Why it exists: Created to overcome the unique geographical and transit barriers of Northeast India.
 * - Its purpose: Connecting physical topography to digital spatial intelligence for disaster transit resilience.
 * - Its geographical focus: The Seven Sisters (Assam, Arunachal Pradesh, Meghalaya, Nagaland, Manipur, Mizoram, Tripura).
 * - Its overall system approach: Offline-first data architecture, multi-agency synchronization, and digital elevation modeling.
 * - Strict adherence to factual reality without unsupported impact claims.
 */
export const AboutPage = () => {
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
      className="neris-about-page"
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
              MANDATE & SYSTEM PHILOSOPHY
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
            About NERIS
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
            North-East Regional Emergency Transit System: a geographical intelligence platform architected specifically for the topography, hydrology, and logistical lifelines of Northeast India.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '90px 36px 120px' }}>
        {/* Section 1: Why NERIS Exists */}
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
                fontSize: 'clamp(2.0rem, 3.4vw, 2.8rem)',
                color: 'var(--color-soft-lime, #ECFFB6)',
                margin: '0 0 20px 0',
                lineHeight: 1.2
              }}
            >
              The Regional Challenge We Address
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
              Northeast India is bounded by the Himalayas to the north, the Patkai and Arakan ranges to the east, and Bangladesh to the south and west. Connected to the rest of India solely via the narrow 22-kilometer Siliguri Corridor ("Chicken's Neck"), its transportation lifelines are extraordinarily fragile.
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
              Every year, monsoon downpours and seismic shifts trigger hundreds of rotational landslides, flash floods, and bridge scourings. When primary highways fail, local authorities face fragmented information, delayed verification, and hazardous routing errors. NERIS was created to provide a unified, reliable geographical picture.
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1.5px solid rgba(236, 255, 182, 0.20)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.75)',
              minHeight: '340px'
            }}
          >
            <img
              src="/images/neris_landscape_pure_northeast.jpg"
              alt="Northeast India panoramic mountains"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>

        {/* Section 2: Core Philosophy Pillars */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(2.0rem, 3.5vw, 3.0rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 16px 0'
            }}
          >
            Our System Architecture
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.92rem',
              color: 'rgba(236, 255, 182, 0.75)',
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            Engineered with deep respect for the physical geography and communication constraints of the region.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
            marginBottom: '100px'
          }}
        >
          {[
            {
              icon: Mountain,
              title: 'Topographically Grounded',
              desc: 'Built directly upon digital elevation models (DEM) of the Eastern Himalayas and Indo-Burma ranges, ensuring that road slope, river canyons, and elevation changes inform every route decision.'
            },
            {
              icon: Cpu,
              title: 'Offline-Resilient Architecture',
              desc: 'Recognizing that cellular towers frequently lose power during mountain storms, field incident collection and corridor status caching run via browser IndexedDB with automatic background synchronization.'
            },
            {
              icon: Users,
              title: 'Multi-Agency Federation',
              desc: 'Designed to support interoperability between State Disaster Management Authorities (ASDMA, SDMA Arunachal, Meghalaya SDMA), the National Disaster Response Force, and regional transit operators.'
            },
            {
              icon: ShieldCheck,
              title: 'Strict Verification Integrity',
              desc: 'Prevents algorithmic hallucinations and false operational alerts by requiring GPS verification, photographic logs, and structured authority acknowledgment before corridor closures are propagated.'
            }
          ].map((pillar, idx) => (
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
                <pillar.icon size={22} strokeWidth={2} />
              </div>
              <h3 style={{ margin: 0, fontFamily: "'Newsreader', serif", fontSize: '1.25rem', color: '#ECFFB6' }}>
                {pillar.title}
              </h3>
              <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: '0.86rem', lineHeight: 1.65, color: 'rgba(236, 255, 182, 0.75)' }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Section 3: Geographical Focus — The Seven Sisters */}
        <div
          style={{
            background: 'rgba(2, 22, 25, 0.85)',
            border: '1.5px solid rgba(236, 255, 182, 0.20)',
            borderRadius: '24px',
            padding: '48px 40px',
            textAlign: 'center'
          }}
        >
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 16px 0'
            }}
          >
            Regional Mandate
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.92rem',
              lineHeight: 1.7,
              color: 'rgba(236, 255, 182, 0.85)',
              maxWidth: '760px',
              margin: '0 auto 32px'
            }}
          >
            NERIS is focused exclusively on the contiguous geographical territory of the Seven Sisters states of India: Arunachal Pradesh, Assam, Meghalaya, Manipur, Mizoram, Nagaland, and Tripura. We invite regional emergency responders and transit coordinators to explore the platform.
          </p>

          <button
            onClick={() => {
              setActiveTab('seven-states');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              padding: '14px 32px',
              borderRadius: '9999px',
              background: 'var(--color-electric-lime, #D6FB00)',
              color: '#021619',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.90rem',
              fontWeight: 800,
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            className="hover:scale-105"
          >
            <span>Read Seven States Geographical Dossier</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>

      <NerisUnifiedFooter />
    </div>
  );
};
