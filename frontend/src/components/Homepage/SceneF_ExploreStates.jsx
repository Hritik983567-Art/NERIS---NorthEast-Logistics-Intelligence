import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, MapPin, Compass } from 'lucide-react';

/**
 * Scene F — Explore the Seven States (Visual Invitation Teaser)
 * 
 * Rules:
 * - Refined regional geographical invitation.
 * - 7 states: Assam, Arunachal Pradesh, Meghalaya, Manipur, Mizoram, Nagaland, Tripura.
 * - Interactive hover with visual highlight and concise geographical summary.
 * - NO operational risk scores, repetitive badges, or arbitrary metrics.
 * - Clear, prominent "Explore the Seven States" button leading to dedicated page.
 */
export const SceneF_ExploreStates = () => {
  const { setActiveTab } = useApp();
  const [hoveredState, setHoveredState] = useState('assam');

  const states = [
    {
      id: 'assam',
      name: 'Assam',
      character: 'The Heart of the Valley & River Lifelines',
      landscape: 'Expansive alluvial plains carved by the Brahmaputra River, surrounded by foothills.',
      keyRivers: 'Brahmaputra, Barak, Subansiri',
      corridors: 'NH-27 (East-West Highway), NH-15'
    },
    {
      id: 'arunachal',
      name: 'Arunachal Pradesh',
      character: 'The Land of Dawn-Lit Alpine Crests',
      landscape: 'Glaciated Eastern Himalayan ridges, deep river gorges, and remote high-altitude passes.',
      keyRivers: 'Siang, Subansiri, Kameng, Lohit',
      corridors: 'NH-13 (Trans-Arunachal Highway)'
    },
    {
      id: 'meghalaya',
      name: 'Meghalaya',
      character: 'The Elevated Abode of Clouds',
      landscape: 'Soaring sandstone tablelands and dramatic rainfall escarpments dropping into Bangladesh.',
      keyRivers: 'Simsang, Umiam, Myntdu',
      corridors: 'NH-6 (Guwahati-Shillong-Silchar Corridor)'
    },
    {
      id: 'nagaland',
      name: 'Nagaland',
      character: 'Rugged Mountain Spines & Ancient Passes',
      landscape: 'Steep north-south trending mountain ranges, dense forest canopies, and narrow defiles.',
      keyRivers: 'Doyang, Dhansiri, Tizu',
      corridors: 'NH-29 (Dimapur-Kohima), NH-2'
    },
    {
      id: 'manipur',
      name: 'Manipur',
      character: 'The Jewel Valley Surrounded by Hills',
      landscape: 'A central fertile intermontane basin enclosed by parallel mountain ridges and wetland ecosystems.',
      keyRivers: 'Imphal, Barak, Iril',
      corridors: 'NH-2 (Mao-Imphal), NH-37 (Jiribam Highway)'
    },
    {
      id: 'mizoram',
      name: 'Mizoram',
      character: 'Parallel Serrated Ridges & Bamboo Forests',
      landscape: 'Sharply folded north-south mountain crests with deep intervening river valleys.',
      keyRivers: 'Tlawng, Chhimtuipui (Kaladan), Tut',
      corridors: 'NH-54 (Silchar-Aizawl Corridor)'
    },
    {
      id: 'tripura',
      name: 'Tripura',
      character: 'Rolling Green Hillocks & River Basins',
      landscape: 'Low undulating forest ridges alternating with fertile valley plains opening to the delta.',
      keyRivers: 'Howrah, Gomati, Manu',
      corridors: 'NH-8 (Assam-Agartala Lifeline)'
    }
  ];

  const activeData = states.find((s) => s.id === hoveredState) || states[0];

  const navigateToSevenStates = () => {
    setActiveTab('seven-states');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="scene-explore-states"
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
      className="neris-scene-states"
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Eyebrow */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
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
              REGIONAL GEOGRAPHY
            </span>
            <div style={{ width: '32px', height: '1.5px', background: 'var(--color-electric-lime, #D6FB00)' }} />
          </div>

          <h2
            style={{
              margin: '0 0 18px 0',
              fontFamily: "'Newsreader', 'Georgia', serif",
              fontSize: 'clamp(2.4rem, 5.0vw, 4.2rem)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.15
            }}
          >
            The Seven Sisters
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
            Seven distinct geographical entities. One deeply interconnected mountain and watershed ecosystem.
          </p>
        </div>

        {/* Interactive Dual-Panel Presentation */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '64px'
          }}
        >
          {/* Left Panel: State Selector Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {states.map((st) => {
              const isSelected = st.id === hoveredState;
              return (
                <button
                  key={st.id}
                  onMouseEnter={() => setHoveredState(st.id)}
                  onClick={() => setHoveredState(st.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 24px',
                    borderRadius: '14px',
                    background: isSelected ? 'rgba(0, 84, 95, 0.40)' : 'rgba(2, 22, 25, 0.60)',
                    border: isSelected ? '1.5px solid rgba(214, 251, 0, 0.55)' : '1px solid rgba(236, 255, 182, 0.12)',
                    color: isSelected ? 'var(--color-soft-lime, #ECFFB6)' : 'rgba(236, 255, 182, 0.70)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.25s ease',
                    boxShadow: isSelected ? '0 8px 24px rgba(0, 0, 0, 0.60)' : 'none'
                  }}
                  className="hover:border-lime-400/40"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: isSelected ? 'var(--color-electric-lime, #D6FB00)' : 'rgba(236, 255, 182, 0.35)',
                        boxShadow: isSelected ? '0 0 8px var(--color-electric-lime, #D6FB00)' : 'none'
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "'Newsreader', serif",
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          letterSpacing: '0.02em',
                          color: isSelected ? '#FFFFFF' : 'rgba(236, 255, 182, 0.90)'
                        }}
                      >
                        {st.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.74rem',
                          color: isSelected ? 'var(--color-electric-lime, #D6FB00)' : 'rgba(236, 255, 182, 0.55)'
                        }}
                      >
                        {st.character}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    style={{
                      transform: isSelected ? 'translateX(4px)' : 'none',
                      color: isSelected ? 'var(--color-electric-lime, #D6FB00)' : 'rgba(236, 255, 182, 0.30)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Panel: Focused State Geographical Showcase */}
          <div
            style={{
              background: 'rgba(2, 22, 25, 0.90)',
              backdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(236, 255, 182, 0.22)',
              borderRadius: '24px',
              padding: '42px 36px',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '440px'
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(214, 251, 0, 0.12)',
                  border: '1px solid rgba(214, 251, 0, 0.35)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: 'var(--color-electric-lime, #D6FB00)',
                  marginBottom: '16px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                <Compass size={14} />
                <span>Geographical Profile</span>
              </div>

              <h3
                style={{
                  margin: '0 0 10px 0',
                  fontFamily: "'Newsreader', 'Georgia', serif",
                  fontSize: 'clamp(2.0rem, 3.5vw, 2.8rem)',
                  fontWeight: 400,
                  color: 'var(--color-soft-lime, #ECFFB6)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}
              >
                {activeData.name}
              </h3>

              <div
                style={{
                  fontFamily: "'Newsreader', serif",
                  fontStyle: 'italic',
                  fontSize: '1.15rem',
                  color: 'var(--color-electric-lime, #D6FB00)',
                  marginBottom: '20px'
                }}
              >
                {activeData.character}
              </div>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.92rem',
                  lineHeight: 1.7,
                  color: 'rgba(236, 255, 182, 0.82)',
                  margin: '0 0 28px 0'
                }}
              >
                {activeData.landscape}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid rgba(236, 255, 182, 0.12)', paddingTop: '20px' }}>
                <div style={{ fontSize: '0.84rem' }}>
                  <span style={{ color: 'rgba(236, 255, 182, 0.55)', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.06em', display: 'block' }}>
                    Major River Systems
                  </span>
                  <span style={{ color: '#ECFFB6', fontWeight: 600 }}>{activeData.keyRivers}</span>
                </div>
                <div style={{ fontSize: '0.84rem' }}>
                  <span style={{ color: 'rgba(236, 255, 182, 0.55)', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.06em', display: 'block' }}>
                    Primary Transport Corridors
                  </span>
                  <span style={{ color: '#ECFFB6', fontWeight: 600 }}>{activeData.corridors}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '36px', paddingTop: '20px', borderTop: '1px solid rgba(236, 255, 182, 0.12)' }}>
              <button
                onClick={navigateToSevenStates}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(0, 84, 95, 0.35)',
                  border: '1px solid rgba(214, 251, 0, 0.40)',
                  color: 'var(--color-electric-lime, #D6FB00)',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                className="hover:bg-lime-400 hover:text-black"
              >
                <span>Read Full {activeData.name} Geographical Dossier</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </div>

        {/* Global CTA Link to Dedicated Page */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={navigateToSevenStates}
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
              boxShadow: '0 0 28px rgba(214, 251, 0, 0.40)',
              transition: 'all 0.25s ease'
            }}
            className="hover:scale-105"
          >
            <span>Explore the Complete Seven States Dossier</span>
            <ArrowRight size={18} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </section>
  );
};
