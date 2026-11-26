import React from 'react';
import { NerisUnifiedNav } from '../Navigation/NerisUnifiedNav';
import { NerisUnifiedFooter } from '../Navigation/NerisUnifiedFooter';
import { Compass, Mountain, Droplets, Route, ShieldAlert, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * SevenStatesPage — Dedicated Regional Geographical Exploration
 * 
 * Comprehensive geographical dossier of the Seven Sisters of Northeast India:
 * - Assam
 * - Arunachal Pradesh
 * - Meghalaya
 * - Nagaland
 * - Manipur
 * - Mizoram
 * - Tripura
 * 
 * Specifications:
 * - Varied editorial layouts for each state (alternating visual placements and aspect ratios).
 * - Detailed geographical character, terrain, river systems, connectivity, and emergency context.
 * - NERIS relevance explaining how spatial intelligence supports regional awareness.
 * - Verified geographical information without arbitrary operational metrics or fake risk scores.
 */
export const SevenStatesPage = () => {
  const { setActiveTab } = useApp();

  const statesDossier = [
    {
      id: 'assam',
      name: 'Assam',
      tagline: 'The Braided River Basin & Regional Transit Hub',
      image: '/images/neris_theme_brahmaputra.jpg',
      imageAlt: 'Brahmaputra river valley landscape in Assam',
      character: 'Occupying the central geographic depression of Northeast India, Assam serves as the primary geographical gateway and commercial transit corridor linking the Indian mainland to all six other sister states.',
      terrain: 'Dominated by the vast alluvial plain of the Brahmaputra River running east-to-west across 650 kilometers, flanked by the Himalayan foothills to the north and the Karbi Anglong and Barail hills to the south. Elevations range from 45 meters in the lower valley to over 1,900 meters in the southern ranges.',
      rivers: 'The mighty Brahmaputra (entering from Arunachal as the Siang) and its 50+ tributaries including the Subansiri, Manas, Jia Bharali, and Dhansiri, alongside the southern Barak River basin.',
      connectivity: 'NH-27 (the East-West Highway Corridor from Siliguri to Silchar), NH-15 running along the northern bank, and vital river bridges including the Bogibeel, Saraighat, and Bhupen Hazarika Setu.',
      emergencyContext: 'Exposed to severe annual monsoon inundation from June through September, affecting millions of residents. The braided Brahmaputra discharges over 19,000 m³/s during peak flood, creating extensive bank erosion, breaching protective earthen dykes, and submerging low-lying highway corridors.',
      nerisRelevance: 'NERIS tracks real-time river stage levels across Central Water Commission monitoring stations, predicts corridor inundation zones along NH-27, and computes immediate alternative bypass routes through foothill corridors.'
    },
    {
      id: 'arunachal',
      name: 'Arunachal Pradesh',
      tagline: 'The Glaciated Crests of the Eastern Himalayas',
      image: '/images/neris_theme_arunachal.jpg',
      imageAlt: 'High Himalayan ridges and alpine gorges in Arunachal Pradesh',
      character: 'The largest state in the region by land area, Arunachal Pradesh is a majestic wilderness of deep river gorges, virgin subtropical rainforests, and glaciated alpine peaks bordering Bhutan, Tibet, and Myanmar.',
      terrain: 'An extreme elevation gradient ascending steeply from 100 meters in the Siang plains to over 7,000 meters along the Great Himalayan divide (Kangto peak 7,060m). The terrain is deeply dissected by five major transverse river canyons.',
      rivers: 'The Siang (main stem of the Tsangpo-Brahmaputra), Kameng, Subansiri, Dibang, and Lohit, flowing through colossal gorges with massive hydroelectric potential.',
      connectivity: 'NH-13 (the Trans-Arunachal Highway connecting Tawang to Pasighat across 820 km), the engineering milestone of Sela Tunnel (at 13,000 ft), and frontier defense lifelines.',
      emergencyContext: 'Extreme weather vulnerability with winter snow accumulation sealing high passes and torrential summer rains triggering massive slope washouts and debris flows. Single-lane rock-cut highways mean a single landslide can strand border districts for weeks.',
      nerisRelevance: 'Digital elevation modeling in NERIS identifies slope failure probabilities, monitors snowpack melt rate across river headwaters, and coordinates high-altitude emergency supply convoys.'
    },
    {
      id: 'meghalaya',
      name: 'Meghalaya',
      tagline: 'The Cloud-Carved Sandstone Escarpments',
      image: '/images/neris_theme_meghalaya.jpg',
      imageAlt: 'Limestone waterfalls and cloud tablelands of Meghalaya',
      character: 'A colossal uplifted crystalline tableland rising directly above the floodplains of northern Bangladesh, world-renowned for its rainfall extremes, living root bridges, and deep subterranean cave systems.',
      terrain: 'An undulating plateau (Shillong Peak at 1,961m) with ancient granite and sandstone strata that terminates in near-vertical southern cliffs where water cascades in dramatic plunging waterfalls such as Nohkalikai.',
      rivers: 'The Simsang (Someshwari), Umiam, Myntdu, and the Umngot River at Dawki, renowned for its crystal clarity during post-monsoon months.',
      connectivity: 'NH-6 (the Guwahati-Shillong-Silchar axis) serving as the vital transit artery connecting Assam, Meghalaya, southern Assam (Barak Valley), Mizoram, and Tripura.',
      emergencyContext: 'Cherrapunji and Mawsynram receive the highest annual rainfall on Earth (exceeding 11,000 mm). This torrential orographic precipitation causes severe slope destabilization along the southern escarpment, with chronic rockfalls at the Sonapur Tunnel and dense fog blinding high-altitude transit.',
      nerisRelevance: 'NERIS integrates precipitation radar telemetry to warn logistics convoys of heavy rainfall spikes and predicts Sonapur corridor rockfall hazards before transit begins.'
    },
    {
      id: 'nagaland',
      name: 'Nagaland',
      tagline: 'The Parallel Ridge Spines of the Naga Hills',
      image: '/images/neris_clean_hills.jpg',
      imageAlt: 'Forested mountain ranges and steep ridges of Nagaland',
      character: 'A land of dramatic topography where traditional village settlements crown high ridge crests, looking out over mist-filled mountain valleys along the Indo-Burma mountain arc.',
      terrain: 'Sharp, parallel north-south trending ridges formed by tectonic folding, dominated by Mount Saramati (3,841m) on the Myanmar border. Soil compositions feature heavy shale and soft clay strata highly prone to erosion.',
      rivers: 'The Doyang River (featuring the large Doyang hydroelectric reservoir), Dhansiri, Dikhu, and the Tizu River (flowing eastward into Myanmar’s Chindwin basin).',
      connectivity: 'NH-29 connecting Dimapur (the state’s commercial railhead) up the steep ghat section to Kohima and onwards into Manipur via NH-2.',
      emergencyContext: 'The Dimapur-Kohima highway is one of the most landslide-prone stretches in India due to geological faulting and saturated clay beds. Sinking zones regularly dismantle highway pavement during July and August.',
      nerisRelevance: 'NERIS tracks continuous road passability reports from field responders on NH-29, directing heavy emergency transports through safe convoy intervals and alternative bypass corridors.'
    },
    {
      id: 'manipur',
      name: 'Manipur',
      tagline: 'The Fertile Intermontane Basin & Enclosing Ranges',
      image: '/images/neris_clean_northeast.jpg',
      imageAlt: 'Intermontane valley surrounded by mountain chains in Manipur',
      character: 'Geographically unique, Manipur consists of a serene, fertile central oval valley (~780m above sea level) encircled by nine distinct tiers of rugged mountain chains rising to 3,000 meters.',
      terrain: 'The Imphal Valley encompasses approximately 10% of the state’s area but supports over 60% of its population, housing Loktak Lake—the largest freshwater wetland in Northeast India with its floating phumdis.',
      rivers: 'The Imphal, Iril, Thoubal, and Manipur rivers draining the central valley southwards, and the Barak River coursing through the western hills.',
      connectivity: 'Two critical highway lifelines: NH-2 (the northern artery via Mao Gate to Kohima and Dimapur) and NH-37 (the western highway crossing difficult mountain terrain from Jiribam to Imphal).',
      emergencyContext: 'Because the central valley is a closed hydrological basin, excessive rainfall in the surrounding hills quickly inundates agricultural plains and urban settlements. When landslides simultaneously block both NH-2 and NH-37, the state experiences complete road transit isolation.',
      nerisRelevance: 'NERIS monitors both external lifelines simultaneously, enabling emergency planners to preemptively stage critical food, fuel, and medical convoys before dual-corridor blockages occur.'
    },
    {
      id: 'mizoram',
      name: 'Mizoram',
      tagline: 'The Serrated Parallel Ridges of Lushai Hills',
      image: '/images/neris_clean_valley.jpg',
      imageAlt: 'Serrated mountain ridges and deep river valleys of Mizoram',
      character: 'Characterized by an exceptionally rhythmic geomorphology: an undulating sea of sharp, parallel north-south mountain crests cloaked in dense bamboo and semi-evergreen forests.',
      terrain: 'Repetitive anticlinal ridges with precipitous slopes (averaging 1,000m to 2,157m at Phawngpui / Blue Mountain) separated by deep synclinal valleys, requiring highways to traverse continuous serpentine contours.',
      rivers: 'The Tlawng (draining north toward the Barak basin), Chhimtuipui (Kaladan, flowing south to the Bay of Bengal through Myanmar), Tuirial, and Tut.',
      connectivity: 'NH-54 (the sole primary arterial corridor entering from Silchar, Assam, into Aizawl) and the strategic Kaladan Multi-Modal Transit Transport project.',
      emergencyContext: 'The extreme steepness of slope cuttings combined with weathered sandstone results in frequent rotational mudslides that cut off water supplies and essential freight transit to remote district headquarters.',
      nerisRelevance: 'NERIS models route travel time and transit friction across serpentine hill roads, helping relief agencies dispatch supplies with accurate arrival estimates despite mountain delays.'
    },
    {
      id: 'tripura',
      name: 'Tripura',
      tagline: 'The Undulating River Valleys of the Southwestern Frontier',
      image: '/images/neris_clean_river.jpg',
      imageAlt: 'River basins and gentle undulating hills of Tripura',
      character: 'Bordered on three sides by Bangladesh, Tripura represents the transition zone between the rugged mountain ranges of the Northeast and the fertile deltaic plains of the Bengal basin.',
      terrain: 'Five parallel ranges of low hills (Deotamura, Atharamura, Longtharai, Shakhan, and Jampui Hills peaking at Betlingchhip, 930m) alternating with wide, fertile alluvial valleys.',
      rivers: 'The Howrah River flowing through Agartala, the Gomati (originating in the hills and dammed at Dumbur to create a vast reservoir), Manu, and Khowai.',
      connectivity: 'NH-8 (the Assam-Agartala Highway, historically termed the "Lifeline of Tripura") which must traverse the Barail hills of southern Assam to connect to the national grid.',
      emergencyContext: 'Extreme reliance on a single narrow highway corridor through Assam (NH-8) leaves the state vulnerable to fuel and essential goods shortages whenever floods or landslides block the Barail range. Flash inundation in urban Agartala occurs during heavy monsoon surges.',
      nerisRelevance: 'NERIS continuously assesses transit continuity on the critical NH-8 corridor outside the state’s borders, giving authorities early warning to manage buffer stocks and coordinate rail logistics.'
    }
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
      className="neris-seven-states-page"
    >
      {/* 0. Persistent Global Navigation */}
      <NerisUnifiedNav />

      {/* 1. Editorial Header Section */}
      <section
        style={{
          position: 'relative',
          padding: '160px 36px 90px',
          background: 'linear-gradient(180deg, #010F11 0%, #021619 50%, #031D22 100%)',
          borderBottom: '1px solid rgba(236, 255, 182, 0.12)'
        }}
      >
        <div style={{ maxWidth: '1360px', margin: '0 auto', textAlign: 'center' }}>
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
              REGIONAL GEOGRAPHICAL DOSSIER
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
            The Seven States of Northeast India
          </h1>

          <p
            style={{
              margin: '0 auto',
              maxWidth: '820px',
              fontFamily: "'Newsreader', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.15rem, 2.0vw, 1.45rem)',
              color: 'rgba(236, 255, 182, 0.92)',
              lineHeight: 1.55
            }}
          >
            A comprehensive geographical study of the seven sister states: their distinct geological topography, watershed dynamics, arterial highway corridors, and operational emergency response realities.
          </p>
        </div>
      </section>

      {/* 2. Individual State Presentations (Alternating Varied Editorial Layouts) */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '90px 36px 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '110px' }}>
          {statesDossier.map((state, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <article
                key={state.id}
                id={`state-${state.id}`}
                style={{
                  background: 'rgba(2, 22, 25, 0.85)',
                  backdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(236, 255, 182, 0.18)',
                  borderRadius: '28px',
                  overflow: 'hidden',
                  boxShadow: '0 24px 64px rgba(0, 0, 0, 0.75)'
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    alignItems: 'stretch'
                  }}
                >
                  {/* Visual Image Column */}
                  <div
                    style={{
                      position: 'relative',
                      minHeight: '380px',
                      order: isEven ? 1 : 2
                    }}
                  >
                    <img
                      src={state.image}
                      alt={state.imageAlt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(2, 22, 25, 0.20) 0%, rgba(2, 22, 25, 0.75) 100%)'
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '24px',
                        left: '24px',
                        right: '24px',
                        padding: '12px 18px',
                        borderRadius: '12px',
                        background: 'rgba(2, 22, 25, 0.88)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(236, 255, 182, 0.20)'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-electric-lime, #D6FB00)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Geographical Character
                      </div>
                      <div style={{ fontSize: '0.86rem', color: '#FFFFFF', marginTop: '4px', fontStyle: 'italic', fontFamily: "'Newsreader', serif" }}>
                        &ldquo;{state.tagline}&rdquo;
                      </div>
                    </div>
                  </div>

                  {/* Editorial Text Column */}
                  <div
                    style={{
                      padding: '48px 40px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      order: isEven ? 2 : 1
                    }}
                  >
                    <div>
                      {/* State Heading */}
                      <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        STATE PROFILE 0{idx + 1}
                      </div>
                      <h2
                        style={{
                          margin: '0 0 16px 0',
                          fontFamily: "'Newsreader', 'Georgia', serif",
                          fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
                          fontWeight: 400,
                          color: 'var(--color-soft-lime, #ECFFB6)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.03em'
                        }}
                      >
                        {state.name}
                      </h2>

                      {/* Character Overview */}
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.92rem',
                          lineHeight: 1.65,
                          color: 'rgba(236, 255, 182, 0.90)',
                          margin: '0 0 28px 0'
                        }}
                      >
                        {state.character}
                      </p>

                      {/* Structured Geographical Fields */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                            Topography & Elevation
                          </span>
                          <span style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'rgba(236, 255, 182, 0.78)', display: 'block', marginTop: '3px' }}>
                            {state.terrain}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                            Major River Systems
                          </span>
                          <span style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'rgba(236, 255, 182, 0.78)', display: 'block', marginTop: '3px' }}>
                            {state.rivers}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                            Key Transport Corridors
                          </span>
                          <span style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'rgba(236, 255, 182, 0.78)', display: 'block', marginTop: '3px' }}>
                            {state.connectivity}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                            Emergency Response Context
                          </span>
                          <span style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'rgba(236, 255, 182, 0.78)', display: 'block', marginTop: '3px' }}>
                            {state.emergencyContext}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* NERIS Relevance Box */}
                    <div
                      style={{
                        marginTop: '32px',
                        padding: '16px 20px',
                        borderRadius: '12px',
                        background: 'rgba(0, 84, 95, 0.28)',
                        border: '1px solid rgba(214, 251, 0, 0.30)'
                      }}
                    >
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-electric-lime, #D6FB00)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                        NERIS Platform Relevance
                      </div>
                      <div style={{ fontSize: '0.84rem', lineHeight: 1.6, color: '#ECFFB6' }}>
                        {state.nerisRelevance}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 3. Persistent Global Footer */}
      <NerisUnifiedFooter />
    </div>
  );
};
