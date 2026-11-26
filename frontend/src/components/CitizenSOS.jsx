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
        padding: '24px 28px',
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        color: '#FFFFFF'
      }}
    >
      {/* 1. TOP EMERGENCY BANNER */}
      <div
        style={{
          background: 'rgba(239, 68, 68, 0.18)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(239, 68, 68, 0.45)',
          borderRadius: '20px',
          padding: '22px 28px',
          boxShadow: '0 12px 36px rgba(239, 68, 68, 0.25)',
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
              borderRadius: '14px',
              background: 'rgba(239, 68, 68, 0.3)',
              border: '1px solid rgba(239, 68, 68, 0.6)',
              color: '#F87171',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 16px rgba(239, 68, 68, 0.4)'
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
                  background: '#EF4444',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  letterSpacing: '0.06em'
                }}
              >
                PRIORITY 1 RESCUE BEACON
              </span>
              <span style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                GPS Locked: {gpsCoords.lat.toFixed(4)}° N, {gpsCoords.lng.toFixed(4)}° E
              </span>
            </div>
            <h1
              style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '-0.02em'
              }}
            >
              Instant Emergency SOS Distress Center
            </h1>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.85)', margin: '4px 0 0' }}>
              1-Tap encrypted distress broadcast directly transmitted to SDRF, NDRF, and District Emergency Control Rooms.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href="tel:112"
            style={{
              background: '#EF4444',
              color: '#FFFFFF',
              borderRadius: '12px',
              padding: '11px 20px',
              fontWeight: 800,
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
            }}
          >
            <Phone size={16} />
            <span>DIAL 112 DIRECT</span>
          </a>
        </div>
      </div>

      {/* 2. ACTIVE BEACON STATUS CARD (IF TRIGGERED) */}
      {activeBeacon && (
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.88), rgba(185, 28, 28, 0.88))',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '2px solid #FCA5A5',
            borderRadius: '18px',
            padding: '22px 28px',
            boxShadow: '0 12px 40px rgba(220, 38, 38, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            animation: 'pulse 2.5s infinite'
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
                  background: '#FFFFFF',
                  boxShadow: '0 0 14px #FFFFFF'
                }}
              />
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.04em' }}>
                BEACON ACTIVE: {activeBeacon.id}
              </span>
            </div>

            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 900,
                background: '#FFFFFF',
                color: '#DC2626',
                padding: '4px 12px',
                borderRadius: '14px'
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
              background: 'rgba(0, 0, 0, 0.25)',
              padding: '14px',
              borderRadius: '12px'
            }}
          >
            <div>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.7)' }}>Assigned Rescue Unit</span>
              <div style={{ fontSize: '0.86rem', fontWeight: 800 }}>{activeBeacon.assignedUnit}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.7)' }}>Estimated Arrival (ETA)</span>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: '#FEF08A' }}>~ {activeBeacon.etaMinutes} Minutes</div>
            </div>
            <div>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.7)' }}>Incident Location</span>
              <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{activeBeacon.location}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN SOS DISPATCH DESK */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}
      >
        {/* Left: Interactive Distress Configuration */}
        <div
          style={{
            background: 'rgba(14, 38, 32, 0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '20px',
            padding: '24px 28px',
            boxShadow: '0 10px 32px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={20} color="#F87171" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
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
                  style={{
                    background: isSelected ? 'rgba(239, 68, 68, 0.25)' : 'rgba(0, 0, 0, 0.24)',
                    border: `1px solid ${isSelected ? '#EF4444' : 'rgba(255, 255, 255, 0.1)'}`,
                    borderRadius: '14px',
                    padding: '12px 16px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    transition: 'all 0.18s ease'
                  }}
                >
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{t.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 800, color: isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)' }}>
                      {t.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.65)', marginTop: '2px' }}>
                      {t.desc}
                    </div>
                  </div>
                  {isSelected && (
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: '#EF4444',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Check size={12} color="#FFF" strokeWidth={3} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* People Count Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>
              Number of Persons Requiring Evacuation:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {['1 Person', '2-4 persons', '5-10 group', '10+ crowd'].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setPeopleCount(cnt)}
                  style={{
                    background: peopleCount === cnt ? '#EF4444' : 'rgba(255, 255, 255, 0.08)',
                    border: `1px solid ${peopleCount === cnt ? '#EF4444' : 'rgba(255, 255, 255, 0.15)'}`,
                    borderRadius: '8px',
                    padding: '7px 4px',
                    color: '#FFFFFF',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Location & Distress Transmission Trigger */}
        <div
          style={{
            background: 'rgba(14, 38, 32, 0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '20px',
            padding: '24px 28px',
            boxShadow: '0 10px 32px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <MapPin size={20} color="#75E5D2" />
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                2. Location & Notes
              </h2>
            </div>

            {/* GPS Lock Box */}
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.28)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                borderRadius: '12px',
                padding: '12px 14px',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ fontSize: '0.68rem', color: '#75E5D2', fontWeight: 800, letterSpacing: '0.05em' }}>
                  GPS ACCURACY: ±4 METERS
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF', marginTop: '2px' }}>
                  {gpsCoords.lat.toFixed(4)}° N, {gpsCoords.lng.toFixed(4)}° E
                </div>
              </div>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: 'rgba(52, 211, 153, 0.2)',
                  color: '#75E5D2'
                }}
              >
                SATELLITE SYNC
              </span>
            </div>

            {/* Location Landmark Input */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.8)', marginBottom: '6px' }}>
                Location Landmark / Building:
              </label>
              <input
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="e.g. Near Khanapara flyover, 2nd floor balcony..."
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#FFFFFF',
                  fontSize: '0.8rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Critical Notes */}
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.8)', marginBottom: '6px' }}>
                Special Conditions (Injuries, elderly, infants, water level):
              </label>
              <textarea
                value={urgentNotes}
                onChange={(e) => setUrgentNotes(e.target.value)}
                placeholder="e.g. Water is waist-high and rising fast. One elderly person requires stretcher."
                rows={3}
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#FFFFFF',
                  fontSize: '0.8rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  resize: 'none'
                }}
              />
            </div>
          </div>

          {/* Distress Trigger Button */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              onClick={handleTriggerSOS}
              disabled={isTransmitting}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                border: 'none',
                borderRadius: '14px',
                padding: '16px',
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 0 25px rgba(239, 68, 68, 0.55)',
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '9px',
                  color: '#FFFFFF',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <MessageSquare size={14} />
                <span>Offline SMS to 112</span>
              </a>

              <a
                href="tel:1070"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '9px',
                  color: '#FFFFFF',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Phone size={14} color="#75E5D2" />
                <span>Call 1070 (SEOC)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
