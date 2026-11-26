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
  const [collapsed, setCollapsed] = useState(false);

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

  const displayIncidents = currentState ? currentState.activeIncidents : 12;
  const displayAffected = currentState ? currentState.affectedAreas : 28;
  const displayCamps = currentState ? currentState.reliefCamps : 7;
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
          background: 'rgba(18, 60, 67, 0.90)',
          border: '1px solid rgba(117, 229, 210, 0.4)',
          color: '#E5F5F2',
          fontSize: '0.85rem',
          fontWeight: 700,
          backdropFilter: 'blur(16px)',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(7, 31, 38, 0.65)'
        }}
        title="Open Regional Intelligence"
      >
        <Activity size={16} color="#20C9BD" />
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
        background: 'rgba(18, 60, 67, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(117, 229, 210, 0.22)',
        borderRadius: '16px',
        padding: '16px',
        color: '#E5F5F2',
        boxShadow: '0 16px 40px rgba(7, 31, 38, 0.75), 0 0 1px rgba(32, 201, 189, 0.35)',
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
          borderBottom: '1px solid rgba(117, 229, 210, 0.15)',
          paddingBottom: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#20C9BD',
              boxShadow: '0 0 8px #20C9BD'
            }}
          />
          <h3
            style={{
              fontSize: '0.98rem',
              fontWeight: 800,
              letterSpacing: '0.02em',
              margin: 0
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
            color: 'rgba(255, 255, 255, 0.6)',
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
            color: 'rgba(255, 255, 255, 0.55)',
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
              fontWeight: !selectedStateId ? 700 : 500,
              background: !selectedStateId
                ? 'rgba(8, 127, 131, 0.45)'
                : 'rgba(255, 255, 255, 0.06)',
              border: !selectedStateId
                ? '1px solid rgba(32, 201, 189, 0.6)'
                : '1px solid rgba(255, 255, 255, 0.1)',
              color: !selectedStateId ? '#75E5D2' : 'rgba(255, 255, 255, 0.75)',
              cursor: 'pointer'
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
                  fontWeight: isSelected ? 700 : 500,
                  background: isSelected
                    ? 'rgba(56, 189, 248, 0.3)'
                    : 'rgba(255, 255, 255, 0.06)',
                  border: isSelected
                    ? '1px solid rgba(56, 189, 248, 0.65)'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                  color: isSelected ? '#38BDF8' : 'rgba(255, 255, 255, 0.75)',
                  cursor: 'pointer'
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
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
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
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38BDF8'
            }}
          >
            <CloudRain size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.6)' }}>
              Current Weather
            </div>
            <div style={{ fontSize: '0.90rem', fontWeight: 700, color: '#FFFFFF' }}>
              {displayWeather.condition}
            </div>
            <div style={{ fontSize: '0.70rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              Wind {displayWeather.wind} • Rain {displayWeather.rain}
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#FFFFFF',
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
            border: '1px solid rgba(239, 68, 68, 0.28)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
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
            border: '1px solid rgba(245, 158, 11, 0.28)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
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
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.28)',
            borderRadius: '10px',
            padding: '10px 8px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
            Relief Camps
          </div>
          <div
            style={{
              fontSize: '1.45rem',
              fontWeight: 900,
              color: '#06B6D4',
              marginTop: '2px',
              textShadow: '0 0 10px rgba(6, 182, 212, 0.45)'
            }}
          >
            {displayCamps < 10 ? `0${displayCamps}` : displayCamps}
          </div>
        </div>
      </div>

      {/* Quick Layers Section matching reference image */}
      <div>
        <div
          style={{
            fontSize: '0.74rem',
            color: 'rgba(255, 255, 255, 0.6)',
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
                  cursor: 'pointer',
                  transition: 'background 0.2s ease'
                }}
                className="hover:bg-white/10"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <Icon size={14} color={isEnabled ? '#20C9BD' : 'rgba(229, 245, 242, 0.4)'} />
                  <span
                    style={{
                      fontSize: '0.80rem',
                      fontWeight: 600,
                      color: isEnabled ? '#E5F5F2' : 'rgba(229, 245, 242, 0.6)'
                    }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Custom Sleek Toggle Switch */}
                <div
                  style={{
                    width: '32px',
                    height: '18px',
                    borderRadius: '999px',
                    background: isEnabled ? '#20C9BD' : 'rgba(255, 255, 255, 0.2)',
                    position: 'relative',
                    transition: 'background 0.2s ease',
                    boxShadow: isEnabled ? '0 0 10px rgba(32, 201, 189, 0.6)' : 'none'
                  }}
                >
                  <div
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      position: 'absolute',
                      top: '2px',
                      left: isEnabled ? '16px' : '2px',
                      transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)'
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
