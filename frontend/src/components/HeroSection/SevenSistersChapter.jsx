import React from 'react';
import { SEVEN_SISTERS_DATA } from '../CommandCentre3D/geoUtils';
import { Shield, ArrowRight, CloudRain, Navigation, Activity } from 'lucide-react';

export const SevenSistersChapter = ({ onSelectState }) => {
  const statesList = Object.values(SEVEN_SISTERS_DATA);

  return (
    <section
      id="section-seven-sisters"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '120vh',
        background: 'linear-gradient(180deg, #021619 0%, #041d22 15%, #05242a 50%, #031b20 85%, #021619 100%)',
        color: '#E5F5F2',
        padding: '100px 36px 120px',
        boxSizing: 'border-box',
        overflow: 'visible'
      }}
      className="neris-seven-sisters-chapter"
    >
      {/* Background Subtle Mountain Contour Glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '240px',
          background: 'linear-gradient(180deg, rgba(2, 22, 25, 1) 0%, rgba(214, 251, 0, 0.04) 50%, transparent 100%)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Chapter 01 Eyebrow & Title */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '14px'
            }}
          >
            <div style={{ width: '32px', height: '1px', background: 'var(--color-electric-lime, #D6FB00)' }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.45em',
                color: 'var(--color-electric-lime, #D6FB00)',
                textTransform: 'uppercase'
              }}
            >
              C H A P T E R &nbsp; 0 1
            </span>
            <div style={{ width: '32px', height: '1px', background: 'var(--color-electric-lime, #D6FB00)' }} />
          </div>

          <h2
            style={{
              margin: '0 0 16px 0',
              fontFamily: "'Newsreader', 'Georgia', serif",
              fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
              fontWeight: 400,
              letterSpacing: '0.08em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.1,
              textShadow: '0 0 30px rgba(236, 255, 182, 0.25)'
            }}
          >
            THE SEVEN SISTERS
          </h2>

          <p
            style={{
              margin: '0 auto',
              maxWidth: '680px',
              fontFamily: "'Newsreader', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 2.2vw, 1.45rem)',
              color: 'rgba(236, 255, 182, 0.92)',
              letterSpacing: '0.02em',
              lineHeight: 1.45
            }}
          >
            &ldquo;Seven distinct geographical regions. One interconnected landscape.&rdquo;
          </p>

          <p
            style={{
              margin: '18px auto 0',
              maxWidth: '720px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.90rem',
              color: 'rgba(229, 245, 242, 0.70)',
              lineHeight: 1.6,
              letterSpacing: '0.02em'
            }}
          >
            From the glaciated eastern Himalayan crests of Arunachal Pradesh to the fertile alluvial plains of the
            Brahmaputra, the cloud-shrouded plateau of Meghalaya, and the parallel north-south folds of the Naga,
            Manipur, and Mizo Hills — NERIS continuously binds the Seven Sisters through real-time terrain intelligence
            and coordinated disaster resilience.
          </p>
        </div>

        {/* 7 Regional Geographical Intelligence Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '24px',
            marginBottom: '64px'
          }}
        >
          {statesList.map((st) => {
            const isHighRisk = st.riskLevel === 'HIGH';
            const isModRisk = st.riskLevel === 'MODERATE';

            return (
              <div
                key={st.id}
                onClick={() => onSelectState && onSelectState(st.id)}
                style={{
                  background: 'rgba(7, 36, 40, 0.75)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(236, 255, 182, 0.16)',
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="neris-state-card hover:scale-[1.02]"
              >
                {/* State Header: Name & Risk Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: "'Newsreader', serif",
                        fontSize: '1.45rem',
                        fontWeight: 600,
                        color: 'var(--color-soft-lime, #ECFFB6)',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {st.name}
                    </h3>
                    <span style={{ fontSize: '0.74rem', color: '#91AAA9', letterSpacing: '0.04em' }}>
                      {st.capital} &bull; {st.fullName}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '999px',
                      background: isHighRisk
                        ? 'rgba(239, 68, 68, 0.22)'
                        : isModRisk
                        ? 'rgba(245, 158, 11, 0.20)'
                        : 'rgba(214, 251, 0, 0.18)',
                      color: isHighRisk ? '#EF4444' : isModRisk ? '#F59E0B' : '#D6FB00',
                      border: `1px solid ${isHighRisk ? '#EF4444' : isModRisk ? '#F59E0B' : '#D6FB00'}`
                    }}
                  >
                    {st.riskLevel} RISK ({st.riskScore}/100)
                  </span>
                </div>

                {/* State Narrative */}
                <p style={{ margin: '0 0 16px 0', fontSize: '0.80rem', color: 'rgba(229, 245, 242, 0.80)', lineHeight: 1.5 }}>
                  {st.description}
                </p>

                {/* Vital Metrics Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    padding: '12px',
                    background: 'rgba(4, 22, 25, 0.65)',
                    borderRadius: '10px',
                    border: '1px solid rgba(236, 255, 182, 0.08)',
                    fontSize: '0.74rem',
                    marginBottom: '14px'
                  }}
                >
                  <div>
                    <span style={{ color: '#91AAA9', display: 'block', fontSize: '0.66rem', textTransform: 'uppercase' }}>
                      Road Passability
                    </span>
                    <span style={{ fontWeight: 800, color: '#D6FB00', fontSize: '0.90rem' }}>
                      {st.roadPassability}
                    </span>
                  </div>

                  <div>
                    <span style={{ color: '#91AAA9', display: 'block', fontSize: '0.66rem', textTransform: 'uppercase' }}>
                      Active Alerts
                    </span>
                    <span style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.90rem' }}>
                      {st.activeIncidents} Incidents
                    </span>
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <span style={{ color: '#91AAA9', display: 'block', fontSize: '0.66rem', textTransform: 'uppercase' }}>
                      Hydrological Status
                    </span>
                    <span style={{ fontWeight: 700, color: '#38BDF8' }}>
                      {st.riverSurge}
                    </span>
                  </div>
                </div>

                {/* Key Corridors & Weather */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#91AAA9' }}>
                  <span>{st.keyCorridors[0]}</span>
                  <span style={{ color: '#ECFFB6', fontWeight: 600 }}>{st.weather.temp} &bull; {st.weather.condition}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seamless Navigation to Live GIS Map */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 16px 0', fontSize: '0.84rem', color: 'rgba(236, 255, 182, 0.75)' }}>
            Explore high-resolution telemetry, hydrological gauges, and evacuation routing across all 7 states
          </p>
          <a
            href="#section-regional-threat"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 28px',
              borderRadius: '9999px',
              background: 'transparent',
              border: '1.5px solid var(--color-electric-lime, #D6FB00)',
              color: 'var(--color-electric-lime, #D6FB00)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.88rem',
              fontWeight: 700,
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            className="hover:bg-[#D6FB00] hover:text-[#041619]"
          >
            <span>Continue to Regional Threat Matrix</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
