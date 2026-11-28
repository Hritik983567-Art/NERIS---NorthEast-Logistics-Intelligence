import React, { useState } from 'react';
import {
  CloudRain,
  AlertTriangle,
  MapPin,
  LifeBuoy,
  Layers,
  ChevronDown,
  ChevronUp,
  X,
  Wind,
  Droplets,
  Activity,
  Sliders,
  Check
} from 'lucide-react';
import { SEVEN_SISTERS_DATA } from './geoUtils';

export const LeftIntelligencePanel = ({
  selectedStateId,
  onSelectState,
  activeLayers,
  onToggleLayer,
  onClose
}) => {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  const currentState = selectedStateId ? SEVEN_SISTERS_DATA[selectedStateId] : null;

  // Aggregate numbers across Seven Sisters if no single state is selected
  const aggregateMetrics = Object.values(SEVEN_SISTERS_DATA).reduce(
    (acc, st) => {
      acc.activeIncidents += st.activeIncidents;
      acc.affectedAreas += st.affectedAreas;
      acc.reliefCamps += st.reliefCamps;
      return acc;
    },
    { activeIncidents: 0, affectedAreas: 0, reliefCamps: 0 }
  );

  const displayIncidents = currentState ? currentState.activeIncidents : aggregateMetrics.activeIncidents || 12;
  const displayAffected = currentState ? currentState.affectedAreas : aggregateMetrics.affectedAreas || 28;
  const displayCamps = currentState ? currentState.reliefCamps : aggregateMetrics.reliefCamps || 7;
  const displayWeather = currentState ? currentState.weather : {
    temp: '26°C',
    condition: 'Light Rain',
    rain: '48 mm/h',
    wind: '14 km/h',
    humidity: '88%'
  };

  const layerItems = [
    { key: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { key: 'hazards', label: 'Hazards (All)', icon: Activity },
    { key: 'rainfall', label: 'Rainfall (Live)', icon: CloudRain },
    { key: 'riverLevels', label: 'River Levels', icon: Droplets },
    { key: 'landslideRisk', label: 'Landslide Risk', icon: Layers }
  ];

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        style={{
          position: 'absolute',
          top: '90px',
          left: '20px',
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 16px',
          borderRadius: '12px',
          background: 'rgba(4, 24, 27, 0.90)',
          border: '1px solid rgba(214, 251, 0, 0.40)',
          color: '#F7F8F2',
          fontSize: '0.85rem',
          fontWeight: 700,
          backdropFilter: 'blur(16px)',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65)'
        }}
        title="Open Regional Intelligence"
      >
        <Activity size={16} color="#D6FB00" />
        <span>Regional Intelligence</span>
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: '90px',
        left: '20px',
        width: '320px',
        maxHeight: 'calc(100vh - 210px)',
        zIndex: 40,
        background: 'rgba(4, 24, 27, 0.90)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(214, 251, 0, 0.22)',
        borderRadius: '16px',
        padding: '16px',
        color: '#F7F8F2',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65), 0 0 1px rgba(214, 251, 0, 0.35)',
        overflowY: 'auto'
      }}
      className="neris-intelligence-panel"
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
          borderBottom: '1px solid rgba(214, 251, 0, 0.15)',
          paddingBottom: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#D6FB00',
              boxShadow: '0 0 8px #D6FB00'
            }}
          />
          <h3
            style={{
              fontSize: '0.98rem',
              fontWeight: 800,
              letterSpacing: '0.02em',
              margin: 0,
              color: '#F7F8F2'
            }}
          >
            {currentState ? `${currentState.name} Intel` : 'Regional Intelligence'}
          </h3>
        </div>

        <button
          onClick={() => setCollapsed(true)}
          title="Minimize Panel"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#BAC8BE',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
          className="hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      {/* State Filter Selector */}
      <div style={{ marginBottom: '14px' }}>
        <div
          style={{
            fontSize: '0.68rem',
            color: '#BAC8BE',
            textTransform: 'uppercase',
            fontWeight: 700,
            letterSpacing: '0.08em',
            marginBottom: '6px'
          }}
        >
          Seven Sisters Focus
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          <button
            onClick={() => onSelectState && onSelectState(null)}
            style={{
              padding: '4px 8px',
              borderRadius: '999px',
              fontSize: '0.72rem',
              fontWeight: !selectedStateId ? 800 : 500,
              background: !selectedStateId
                ? '#D6FB00'
                : 'rgba(255, 255, 255, 0.06)',
              border: !selectedStateId
                ? '1px solid #D6FB00'
                : '1px solid rgba(214, 251, 0, 0.15)',
              color: !selectedStateId ? '#082B29' : '#EAF1E8',
              cursor: 'pointer',
              transition: 'all 0.18s ease'
            }}
          >
            All 7 States
          </button>
          {Object.keys(SEVEN_SISTERS_DATA).map((key) => {
            const st = SEVEN_SISTERS_DATA[key];
            const isSelected = selectedStateId === key;
            return (
              <button
                key={key}
                onClick={() => onSelectState && onSelectState(key)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: isSelected ? 800 : 500,
                  background: isSelected
                    ? '#D6FB00'
                    : 'rgba(255, 255, 255, 0.06)',
                  border: isSelected
                    ? '1px solid #D6FB00'
                    : '1px solid rgba(214, 251, 0, 0.15)',
                  color: isSelected ? '#082B29' : '#EAF1E8',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease'
                }}
              >
                {st.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Weather Card */}
      <div
        style={{
          background: 'rgba(8, 43, 41, 0.65)',
          border: '1px solid rgba(214, 251, 0, 0.18)',
          borderRadius: '12px',
          padding: '12px',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(40, 122, 69, 0.25)',
              border: '1px solid rgba(40, 122, 69, 0.50)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#D6FB00'
            }}
          >
            <CloudRain size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#BAC8BE' }}>
              Current Weather
            </div>
            <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#F7F8F2' }}>
              {displayWeather.condition}
            </div>
            <div style={{ fontSize: '0.70rem', color: '#BAC8BE' }}>
              Wind {displayWeather.wind} • Rain {displayWeather.rain}
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#F7F8F2',
            letterSpacing: '-0.02em'
          }}
        >
          {displayWeather.temp}
        </div>
      </div>

      {/* Key Metric Counters */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          marginBottom: '16px'
        }}
      >
        {/* Active Incidents */}
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
            Active Incidents
          </div>
          <div
            style={{
              fontSize: '1.45rem',
              fontWeight: 900,
              color: '#EF4444',
              marginTop: '2px',
              textShadow: '0 0 10px rgba(239, 68, 68, 0.45)'
            }}
          >
            {displayIncidents < 10 ? `0${displayIncidents}` : displayIncidents}
          </div>
        </div>

        {/* Affected Areas */}
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
            Affected Areas
          </div>
          <div
            style={{
              fontSize: '1.45rem',
              fontWeight: 900,
              color: '#F59E0B',
              marginTop: '2px',
              textShadow: '0 0 10px rgba(245, 158, 11, 0.45)'
            }}
          >
            {displayAffected < 10 ? `0${displayAffected}` : displayAffected}
          </div>
        </div>

        {/* Relief Camps */}
        <div
          style={{
            background: 'rgba(40, 122, 69, 0.20)',
            border: '1px solid rgba(40, 122, 69, 0.45)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
            Relief Camps
          </div>
          <div
            style={{
              fontSize: '1.45rem',
              fontWeight: 900,
              color: '#D6FB00',
              marginTop: '2px',
              textShadow: '0 0 10px rgba(214, 251, 0, 0.45)'
            }}
          >
            {displayCamps < 10 ? `0${displayCamps}` : displayCamps}
          </div>
        </div>
      </div>

      {/* Quick Layers Section */}
      <div>
        <div
          style={{
            fontSize: '0.74rem',
            color: '#BAC8BE',
            textTransform: 'uppercase',
            fontWeight: 700,
            letterSpacing: '0.08em',
            marginBottom: '8px'
          }}
        >
          Quick Layers
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {layerItems.map((item) => {
            const Icon = item.icon;
            const isEnabled = Boolean(activeLayers[item.key]);
            return (
              <div
                key={item.key}
                onClick={() => onToggleLayer && onToggleLayer(item.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '8px',
                  background: isEnabled ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.02)',
                  border: isEnabled ? '1px solid rgba(214, 251, 0, 0.20)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                className="hover:bg-white/10"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <Icon size={14} color={isEnabled ? '#D6FB00' : '#BAC8BE'} />
                  <span
                    style={{
                      fontSize: '0.80rem',
                      fontWeight: 600,
                      color: isEnabled ? '#F7F8F2' : '#BAC8BE'
                    }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Custom Sleek Toggle Switch in Natural Forest Green + Electric Lime */}
                <div
                  style={{
                    width: '32px',
                    height: '18px',
                    borderRadius: '999px',
                    background: isEnabled ? '#287A45' : 'rgba(255, 255, 255, 0.2)',
                    position: 'relative',
                    transition: 'background 0.2s ease',
                    boxShadow: isEnabled ? '0 0 10px rgba(214, 251, 0, 0.40)' : 'none'
                  }}
                >
                  <div
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: isEnabled ? '#D6FB00' : '#FFFFFF',
                      position: 'absolute',
                      top: '2px',
                      left: isEnabled ? '16px' : '2px',
                      transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.4)'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
