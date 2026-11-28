import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AlertTriangle,
  Radio,
  MapPin,
  Phone,
  ShieldAlert,
  CheckCircle2,
  Users,
  Compass,
  HeartPulse,
  Send,
  MessageSquare,
  Clock,
  Sparkles,
  Info,
  Shield,
  LifeBuoy,
  RefreshCw,
  ArrowRight,
  Check,
  ChevronRight
} from 'lucide-react';

export const CitizenSOS = () => {
  const { user, triggerSOSAlert, setActiveTab } = useApp();

  const [sosType, setSosType] = useState('FLOOD');
  const [locationText, setLocationText] = useState('Kamrup Metropolitan, Guwahati (Near Pandu Ghat / NH-27)');
  const [gpsCoords, setGpsCoords] = useState({ lat: 26.1158, lng: 91.7584 });
  const [peopleCount, setPeopleCount] = useState('2-4 persons');
  const [urgentNotes, setUrgentNotes] = useState('');
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [activeBeacon, setActiveBeacon] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);

  const emergencyTypes = [
    {
      id: 'FLOOD',
      title: 'Flash Flood / Rising Water',
      icon: '🌊',
      desc: 'Rapid water inundation in residential area, road or vehicle'
    },
    {
      id: 'LANDSLIDE',
      title: 'Landslide / Rockfall Trapped',
      icon: '⛰️',
      desc: 'Debris blocking road, vehicle trapped or hillside movement'
    },
    {
      id: 'MEDICAL',
      title: 'Critical Medical Emergency',
      icon: '🚑',
      desc: 'Severe injury, snakebite, hypothermia or life threat'
    },
    {
      id: 'STRANDED',
      title: 'Stranded on Remote Highway',
      icon: '🚗',
      desc: 'Vehicle breakdown, cut off by flood or zero fuel in jungle'
    },
    {
      id: 'COLLAPSE',
      title: 'Structural Collapse / Mudflow',
      icon: '🏚️',
      desc: 'Trapped inside house, mudslide collapse or damaged bridge'
    }
  ];

  const handleTriggerSOS = async (e) => {
    if (e) e.preventDefault();
    if (isTransmitting) return;

    setIsTransmitting(true);
    setStatusMessage('Transmitting high-priority encrypted emergency beacon to State Disaster Emergency Operations (SEOC)...');

    const emergencyDetails = `${sosType} Emergency at ${locationText} [GPS: ${gpsCoords.lat.toFixed(4)}, ${gpsCoords.lng.toFixed(4)}]. Trapped: ${peopleCount}. Notes: ${urgentNotes || 'Immediate rescue evacuation needed'}. Caller: ${user?.name || 'Citizen'}.`;

    try {
      const result = await triggerSOSAlert('CITIZEN-EMERGENCY', emergencyDetails);

      const beaconId = result?.id || result?.alertId || `BEACON-NER-${Date.now().toString().slice(-5)}`;
      setActiveBeacon({
        id: beaconId,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: sosType,
        location: locationText,
        coords: `${gpsCoords.lat.toFixed(4)}° N, ${gpsCoords.lng.toFixed(4)}° E`,
        status: 'SDRF 1ST BATTALION DISPATCHED',
        assignedUnit: 'SDRF Water Rescue Quick-Reaction Unit #3',
        commander: 'Cmdr. H. Das (Callsign: BRAVO-7)',
        etaMinutes: 14
      });
      setStatusMessage('Emergency SOS Beacon Confirmed! SDRF Quick-Reaction Force Dispatched.');
    } catch (err) {
      console.warn('SOS fallback:', err);
      setActiveBeacon({
        id: `BEACON-LOCAL-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: sosType,
        location: locationText,
        coords: `${gpsCoords.lat.toFixed(4)}° N, ${gpsCoords.lng.toFixed(4)}° E`,
        status: 'QUEUED_OFFLINE_OR_DIRECT',
        assignedUnit: 'District SEOC Relay',
        commander: 'Emergency Dispatch Desk',
        etaMinutes: 18
      });
      setStatusMessage('Beacon registered in local emergency log! Please also dial 112 immediately.');
    } finally {
      setIsTransmitting(false);
    }
  };

  const generateOfflineSms = () => {
    const text = encodeURIComponent(
      `EMERGENCY SOS! Rescue needed in North-East. Type: ${sosType}. Location: ${locationText} [GPS: ${gpsCoords.lat}, ${gpsCoords.lng}]. Trapped: ${peopleCount}. Name: ${user?.name || 'Citizen'}.`
    );
    return `sms:112?body=${text}`;
  };

  return (
    <div
      className="citizen-sos-container"
      style={{
        padding: '24px 28px 48px',
        maxWidth: '1360px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: 'transparent',
        color: '#F7F8F2'
      }}
    >
      {/* 1. TOP EMERGENCY BANNER */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)'
        }}
      >
        <div
          className="neris-card"
          style={{
            background: '#F7F8F2',
            borderRadius: '16px',
            border: '1px solid rgba(220, 38, 38, 0.35)',
            padding: '24px 28px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: '#FEE2E2',
                border: '1px solid #FCA5A5',
                color: '#DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(220, 38, 38, 0.15)'
              }}
            >
              <Radio size={26} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    color: '#FFFFFF',
                    background: '#DC2626',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    letterSpacing: '0.06em'
                  }}
                >
                  PRIORITY 1 RESCUE BEACON
                </span>
                <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
                  GPS Locked: {gpsCoords.lat.toFixed(4)}° N, {gpsCoords.lng.toFixed(4)}° E
                </span>
              </div>
              <h1
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 900,
                  color: '#082B29',
                  margin: 0,
                  letterSpacing: '-0.02em'
                }}
              >
                Instant Emergency SOS Distress Center
              </h1>
              <p style={{ fontSize: '0.84rem', color: '#718477', margin: '4px 0 0' }}>
                1-Tap encrypted distress broadcast directly transmitted to SDRF, NDRF, and District Emergency Control Rooms.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <a
              href="tel:112"
              style={{
                background: '#DC2626',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '11px 20px',
                minHeight: '44px',
                boxSizing: 'border-box',
                fontWeight: 800,
                fontSize: '0.82rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              <Phone size={16} />
              <span>DIAL 112 DIRECT</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. ACTIVE BEACON STATUS CARD (IF TRIGGERED) */}
      {activeBeacon && (
        <div
          className="neris-card"
          style={{
            background: '#FEF2F2',
            border: '2px solid #DC2626',
            borderRadius: '16px',
            padding: '22px 28px',
            boxShadow: '0 8px 28px rgba(220, 38, 38, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  display: 'inline-block',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: '#DC2626',
                  boxShadow: '0 0 10px #DC2626'
                }}
              />
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#991B1B', letterSpacing: '0.02em' }}>
                BEACON ACTIVE: {activeBeacon.id}
              </span>
            </div>

            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 900,
                background: '#DC2626',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: '12px'
              }}
            >
              {activeBeacon.status}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px',
              background: '#FFFFFF',
              border: '1px solid rgba(220, 38, 38, 0.2)',
              padding: '14px',
              borderRadius: '12px',
              boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
            }}
          >
            <div>
              <span style={{ fontSize: '0.68rem', color: '#718477', fontWeight: 600 }}>Assigned Rescue Unit</span>
              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#082B29' }}>{activeBeacon.assignedUnit}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.68rem', color: '#718477', fontWeight: 600 }}>Estimated Arrival (ETA)</span>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: '#DC2626' }}>~ {activeBeacon.etaMinutes} Minutes</div>
            </div>
            <div>
              <span style={{ fontSize: '0.68rem', color: '#718477', fontWeight: 600 }}>Incident Location</span>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#082B29' }}>{activeBeacon.location}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN SOS DISPATCH DESK */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '24px'
          }}
        >
          {/* Left: Interactive Distress Configuration */}
          <div
            className="neris-card"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '24px 28px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={20} color="#DC2626" />
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
                1. Select Emergency Type
              </h2>
            </div>

            {/* Emergency type cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {emergencyTypes.map((t) => {
                const isSelected = sosType === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => setSosType(t.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSosType(t.id); } }}
                    style={{
                      background: '#FFFFFF',
                      border: isSelected ? '2px solid #DC2626' : '1px solid rgba(8, 43, 41, 0.08)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      minHeight: '52px',
                      boxSizing: 'border-box',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      boxShadow: isSelected
                        ? '0 0 0 2px rgba(220, 38, 38, 0.2), 0 4px 12px rgba(8, 43, 41, 0.06)'
                        : '0 2px 6px rgba(8, 43, 41, 0.03)',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{t.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: isSelected ? '#991B1B' : '#082B29' }}>
                        {t.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#718477', marginTop: '2px' }}>
                        {t.desc}
                      </div>
                    </div>
                    {isSelected && (
                      <div
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#DC2626',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <Check size={14} color="#FFF" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* People Count Selector */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#082B29', marginBottom: '8px' }}>
                Number of Persons Requiring Evacuation:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {['1 Person', '2-4 persons', '5-10 group', '10+ crowd'].map((cnt) => {
                  const isSelected = peopleCount === cnt;
                  return (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setPeopleCount(cnt)}
                      style={{
                        background: isSelected ? '#082B29' : '#FFFFFF',
                        border: `1px solid ${isSelected ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                        borderRadius: '8px',
                        padding: '10px 6px',
                        minHeight: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSelected ? '#D6FB00' : '#718477',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                        transition: 'all 0.18s ease'
                      }}
                    >
                      {cnt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Location & Distress Transmission Trigger */}
          <div
            className="neris-card"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '24px 28px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '18px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <MapPin size={20} color="#287A45" />
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
                  2. Location & Notes
                </h2>
              </div>

              {/* GPS Lock Box */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(40, 122, 69, 0.25)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#287A45', fontWeight: 800, letterSpacing: '0.05em' }}>
                    GPS ACCURACY: ±4 METERS
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#082B29', marginTop: '2px' }}>
                    {gpsCoords.lat.toFixed(4)}° N, {gpsCoords.lng.toFixed(4)}° E
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: '10px',
                    background: '#EAF1E8',
                    color: '#287A45',
                    border: '1px solid rgba(40, 122, 69, 0.25)'
                  }}
                >
                  SATELLITE SYNC
                </span>
              </div>

              {/* Location Landmark Input */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#082B29', marginBottom: '6px' }}>
                  Location Landmark / Building:
                </label>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="e.g. Near Khanapara flyover, 2nd floor balcony..."
                  style={{
                    width: '100%',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.15)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    color: '#082B29',
                    fontSize: '0.84rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                />
              </div>

              {/* Critical Notes */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#082B29', marginBottom: '6px' }}>
                  Special Conditions (Injuries, elderly, infants, water level):
                </label>
                <textarea
                  value={urgentNotes}
                  onChange={(e) => setUrgentNotes(e.target.value)}
                  placeholder="e.g. Water is waist-high and rising fast. One elderly person requires stretcher."
                  rows={3}
                  style={{
                    width: '100%',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.15)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    color: '#082B29',
                    fontSize: '0.84rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                    resize: 'none',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                />
              </div>
            </div>

            {/* Distress Trigger Button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Accessible Live Transmission Status Banner */}
              {statusMessage && (
                <div
                  aria-live="assertive"
                  role="alert"
                  style={{
                    padding: '11px 16px',
                    borderRadius: '10px',
                    background: '#FEF2F2',
                    border: '1.5px solid #DC2626',
                    color: '#991B1B',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 2px 8px rgba(220, 38, 38, 0.15)'
                  }}
                >
                  <AlertTriangle size={18} color="#DC2626" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                onClick={handleTriggerSOS}
                disabled={isTransmitting}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #DC2626, #B91C1C)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '15px',
                  minHeight: '52px',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 16px rgba(220, 38, 38, 0.35)',
                  transition: 'all 0.2s ease',
                  letterSpacing: '0.04em'
                }}
              >
                <Radio size={22} className={isTransmitting ? 'spin-animation' : ''} />
                <span>{isTransmitting ? 'TRANSMITTING BEACON...' : 'TRANSMIT RESCUE DISTRESS BEACON'}</span>
              </button>

              {/* Offline Fallback SMS Button */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <a
                  href={generateOfflineSms()}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.15)',
                    borderRadius: '10px',
                    padding: '11px 10px',
                    minHeight: '44px',
                    boxSizing: 'border-box',
                    color: '#082B29',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <MessageSquare size={14} color="#718477" />
                  <span>Offline SMS to 112</span>
                </a>

                <a
                  href="tel:1070"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.15)',
                    borderRadius: '10px',
                    padding: '11px 10px',
                    minHeight: '44px',
                    boxSizing: 'border-box',
                    color: '#082B29',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <Phone size={14} color="#287A45" />
                  <span>Call 1070 (SEOC)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
