import React from 'react';
import { NerisUnifiedNav } from '../Navigation/NerisUnifiedNav';
import { NerisUnifiedFooter } from '../Navigation/NerisUnifiedFooter';
import { Phone, BookOpen, Shield, LifeBuoy, FileText, ExternalLink, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * ResourcesPage — Public Emergency Documentation & Verified Guidelines
 * 
 * Rules:
 * - Only genuine resources that actually exist.
 * - Official State Disaster Management Authority contacts for the 7 states.
 * - NDRF Battalion locations in the Northeast.
 * - Monsoon mountain driving and flood evacuation guidance.
 */
export const ResourcesPage = () => {
  const { setActiveTab } = useApp();

  const emergencyContacts = [
    { state: 'Assam', authority: 'Assam State Disaster Management Authority (ASDMA)', phone: '1070 / 1077', loc: 'Dispur, Guwahati' },
    { state: 'Arunachal Pradesh', authority: 'Department of Disaster Management', phone: '1070 / (0360) 2212222', loc: 'Civil Secretariat, Itanagar' },
    { state: 'Meghalaya', authority: 'Meghalaya State Disaster Management Authority', phone: '1070 / (0364) 2502188', loc: 'Lower Lachumiere, Shillong' },
    { state: 'Nagaland', authority: 'Nagaland State Disaster Management Authority (NSDMA)', phone: '1070 / (0370) 2291122', loc: 'Home Department, Kohima' },
    { state: 'Manipur', authority: 'State Disaster Management Authority, Manipur', phone: '1070 / (0385) 2443441', loc: 'Secretariat, Imphal' },
    { state: 'Mizoram', authority: 'Disaster Management & Rehabilitation Department', phone: '1070 / (0389) 2335842', loc: 'Aizawl' },
    { state: 'Tripura', authority: 'Tripura State Disaster Management Authority (TDMA)', phone: '1070 / (0381) 2416045', loc: 'Secretariat, Agartala' }
  ];

  const responseUnits = [
    { name: '1st Battalion NDRF', station: 'Patgaon, Rani, Guwahati, Assam', role: 'Rapid flood rescue and river search & rescue across lower Assam and Meghalaya.' },
    { name: '12th Battalion NDRF', station: 'Doimukh, Papum Pare, Arunachal Pradesh', role: 'High-altitude mountain rescue, avalanche, and earthquake response in Arunachal and upper Assam.' }
  ];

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
      className="neris-resources-page"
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
              PUBLIC INFORMATION & DIRECTORY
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
            Emergency Resources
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
            Verified institutional emergency contacts, regional disaster response battalion locations, and mountain transit safety guidelines.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '90px 36px 120px' }}>
        {/* Section 1: Emergency Helplines & State Operations Centers */}
        <div style={{ marginBottom: '90px' }}>
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 14px 0'
            }}
          >
            State Emergency Operation Centres (SEOC)
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.90rem',
              color: 'rgba(236, 255, 182, 0.78)',
              marginBottom: '32px'
            }}
          >
            Direct contact numbers for State Disaster Management Authorities across the Seven Sisters. The national emergency response number is <strong>112</strong> across all districts.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px'
            }}
          >
            {emergencyContacts.map((contact, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(2, 22, 25, 0.82)',
                  border: '1.5px solid rgba(236, 255, 182, 0.16)',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-soft-lime, #ECFFB6)', fontFamily: "'Newsreader', serif" }}>
                    {contact.state}
                  </span>
                  <Phone size={16} color="#D6FB00" />
                </div>
                <div style={{ fontSize: '0.80rem', color: 'rgba(236, 255, 182, 0.65)' }}>
                  {contact.authority}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'rgba(236, 255, 182, 0.50)' }}>
                  Location: {contact.loc}
                </div>
                <div
                  style={{
                    marginTop: '8px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    background: 'rgba(0, 84, 95, 0.25)',
                    border: '1px solid rgba(214, 251, 0, 0.25)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: 'var(--color-electric-lime, #D6FB00)',
                    fontFamily: 'monospace'
                  }}
                >
                  SEOC: {contact.phone}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: National Disaster Response Force (NDRF) Regional Bases */}
        <div style={{ marginBottom: '90px' }}>
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 24px 0'
            }}
          >
            Specialized Regional Response Battalions
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '28px'
            }}
          >
            {responseUnits.map((unit, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(2, 22, 25, 0.85)',
                  border: '1.5px solid rgba(236, 255, 182, 0.18)',
                  borderRadius: '20px',
                  padding: '32px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Shield size={22} color="#D6FB00" />
                  <h3 style={{ margin: 0, fontFamily: "'Newsreader', serif", fontSize: '1.35rem', color: '#ECFFB6' }}>
                    {unit.name}
                  </h3>
                </div>
                <div style={{ fontSize: '0.80rem', color: 'var(--color-electric-lime, #D6FB00)', fontWeight: 600 }}>
                  Station: {unit.station}
                </div>
                <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: '0.88rem', lineHeight: 1.6, color: 'rgba(236, 255, 182, 0.78)' }}>
                  {unit.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Verified Safety Checklists */}
        <div
          style={{
            background: 'rgba(2, 22, 25, 0.85)',
            border: '1.5px solid rgba(236, 255, 182, 0.20)',
            borderRadius: '24px',
            padding: '48px 36px'
          }}
        >
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 'clamp(1.8rem, 3.0vw, 2.4rem)',
              color: 'var(--color-soft-lime, #ECFFB6)',
              margin: '0 0 20px 0'
            }}
          >
            Monsoon Mountain Transit Safety Protocols
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px'
            }}
          >
            <div>
              <h4 style={{ color: 'var(--color-electric-lime, #D6FB00)', fontSize: '0.90rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                Pre-Transit Verification
              </h4>
              <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '0.86rem', lineHeight: 1.7, color: 'rgba(236, 255, 182, 0.80)' }}>
                <li>Confirm passability of major arterial checkpoints (e.g. Sonapur Tunnel, Dima Hasao, Mao Gate).</li>
                <li>Avoid night travel through active landslide-prone ghat sections during continuous heavy downpours.</li>
                <li>Maintain minimum 72-hour emergency fuel and satellite communication backup in remote border sectors.</li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-electric-lime, #D6FB00)', fontSize: '0.90rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                River Crossing & Embankment Caution
              </h4>
              <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '0.86rem', lineHeight: 1.7, color: 'rgba(236, 255, 182, 0.80)' }}>
                <li>Never attempt to cross flooded causeways or submerged culverts when water exceeds 15 cm depth.</li>
                <li>Heed Central Water Commission danger-level warnings along Brahmaputra and Barak river tributaries.</li>
                <li>Coordinate with local district administration for guided convoy crossings during river surges.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <NerisUnifiedFooter />
    </div>
  );
};
