import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  ChevronUp,
  ChevronDown,
  TrendingUp,
  Droplets,
  AlertTriangle,
  LifeBuoy,
  Truck,
  CheckCircle2,
  X
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';
import { SEVEN_SISTERS_DATA } from './geoUtils';

// Trend telemetry data for the Seven Sisters
const riskTrendData = [
  { day: 'Mon', riskScore: 42, rainfall: 22, alerts: 4 },
  { day: 'Tue', riskScore: 56, rainfall: 38, alerts: 7 },
  { day: 'Wed', riskScore: 68, rainfall: 54, alerts: 10 },
  { day: 'Thu', riskScore: 78, rainfall: 62, alerts: 12 },
  { day: 'Fri (Today)', riskScore: 74, rainfall: 48, alerts: 12 },
  { day: 'Sat (Fcst)', riskScore: 65, rainfall: 35, alerts: 8 },
  { day: 'Sun (Fcst)', riskScore: 48, rainfall: 20, alerts: 5 }
];

const stateRiskBarData = Object.keys(SEVEN_SISTERS_DATA).map((key) => {
  const st = SEVEN_SISTERS_DATA[key];
  return {
    name: st.name.slice(0, 3).toUpperCase(),
    fullName: st.name,
    risk: st.riskScore,
    incidents: st.activeIncidents,
    camps: st.reliefCamps
  };
});

export const HybridOperationalDock = ({ onSelectState }) => {
  const [activeMode, setActiveMode] = useState('operational'); // 'operational' | 'analytics'
  const [expanded, setExpanded] = useState(false);

  return (
    <footer
      style={{
        position: 'absolute',
        bottom: '16px',
        left: '20px',
        right: '20px',
        zIndex: 45,
        background: 'rgba(4, 24, 27, 0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(214, 251, 0, 0.22)',
        borderRadius: '16px',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65), 0 0 1px rgba(214, 251, 0, 0.35)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden'
      }}
      className="neris-operational-dock"
    >
      {/* Primary Dock Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 18px',
          gap: '16px',
          flexWrap: 'wrap'
        }}
      >
        {/* Left: Mode Switcher Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(4, 24, 27, 0.85)',
            padding: '4px',
            borderRadius: '999px',
            border: '1px solid rgba(214, 251, 0, 0.20)'
          }}
        >
          <button
            onClick={() => setActiveMode('operational')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: activeMode === 'operational' ? 800 : 500,
              background:
                activeMode === 'operational'
                  ? 'rgba(214, 251, 0, 0.18)'
                  : 'transparent',
              border:
                activeMode === 'operational'
                  ? '1px solid rgba(214, 251, 0, 0.45)'
                  : '1px solid transparent',
              color: activeMode === 'operational' ? '#D6FB00' : '#BAC8BE',
              cursor: 'pointer',
              boxShadow: activeMode === 'operational' ? '0 0 14px rgba(214, 251, 0, 0.25)' : 'none',
              transition: 'all 0.18s ease'
            }}
          >
            <Activity size={14} color={activeMode === 'operational' ? '#D6FB00' : 'currentColor'} />
            <span>Operational</span>
          </button>

          <button
            onClick={() => {
              setActiveMode('analytics');
              setExpanded(true); // Automatically expand when analytics tab clicked
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: activeMode === 'analytics' ? 800 : 500,
              background:
                activeMode === 'analytics'
                  ? 'rgba(214, 251, 0, 0.18)'
                  : 'transparent',
              border:
                activeMode === 'analytics'
                  ? '1px solid rgba(214, 251, 0, 0.45)'
                  : '1px solid transparent',
              color: activeMode === 'analytics' ? '#D6FB00' : '#BAC8BE',
              cursor: 'pointer',
              boxShadow: activeMode === 'analytics' ? '0 0 14px rgba(214, 251, 0, 0.25)' : 'none',
              transition: 'all 0.18s ease'
            }}
          >
            <BarChart3 size={14} color={activeMode === 'analytics' ? '#D6FB00' : 'currentColor'} />
            <span>Analytics</span>
          </button>
        </div>

        {/* Center: Live Operational Telemetry Metrics */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            flex: 1,
            justifyContent: 'space-around',
            flexWrap: 'wrap'
          }}
        >
          {/* Active Incidents */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              Active Incidents
            </div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#EF4444',
                textShadow: '0 0 8px rgba(239, 68, 68, 0.4)'
              }}
            >
              12
            </div>
          </div>

          {/* Affected Areas */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              Affected Areas
            </div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#F59E0B',
                textShadow: '0 0 8px rgba(245, 158, 11, 0.4)'
              }}
            >
              28
            </div>
          </div>

          {/* Relief Camps */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              Relief Camps
            </div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#D6FB00',
                textShadow: '0 0 8px rgba(214, 251, 0, 0.4)'
              }}
            >
              07
            </div>
          </div>

          {/* Resources Available */}
          <div style={{ textAlign: 'center' }} className="dock-metric-secondary">
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              Resources Available
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#F7F8F2' }}>
              36
            </div>
          </div>

          {/* Road Accessibility */}
          <div style={{ textAlign: 'center' }} className="dock-metric-secondary">
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              Road Accessibility
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', justifyContent: 'center' }}>
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: '#D6FB00',
                  textShadow: '0 0 8px rgba(214, 251, 0, 0.4)'
                }}
              >
                82%
              </span>
              <span style={{ fontSize: '0.68rem', color: '#BAC8BE' }}>
                (1,284 km)
              </span>
            </div>
          </div>

          {/* River Levels */}
          <div style={{ textAlign: 'center' }} className="dock-metric-secondary">
            <div style={{ fontSize: '0.64rem', color: '#BAC8BE', fontWeight: 600 }}>
              River Levels
            </div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#EF4444',
                textShadow: '0 0 8px rgba(239, 68, 68, 0.4)'
              }}
            >
              3 Critical
            </div>
          </div>
        </div>

        {/* Right: Expand / Collapse Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          title={expanded ? 'Collapse Analytics Drawer' : 'Expand Advanced Analytics'}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(214, 251, 0, 0.22)',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            color: '#F7F8F2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
          className="hover:bg-lime-400/20 hover:text-lime-300"
        >
          {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
      </div>

      {/* Expandable Advanced Analytics Drawer */}
      {expanded && (
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid rgba(214, 251, 0, 0.15)',
            background: 'rgba(4, 24, 27, 0.96)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '18px'
          }}
        >
          {/* Chart 1: 7-Day Regional Risk Trends */}
          <div
            style={{
              background: 'rgba(8, 43, 41, 0.65)',
              border: '1px solid rgba(214, 251, 0, 0.20)',
              borderRadius: '12px',
              padding: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#F7F8F2' }}>
                7-Day Regional Risk Surge Index
              </div>
              <span style={{ fontSize: '0.68rem', color: '#BAC8BE' }}>
                Brahmaputra / Barak Basins
              </span>
            </div>

            <div style={{ height: '140px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D6FB00" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#D6FB00" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#BAC8BE" fontSize={10} />
                  <YAxis stroke="#BAC8BE" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(4, 24, 27, 0.96)',
                      border: '1px solid #D6FB00',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#F7F8F2'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="riskScore"
                    stroke="#D6FB00"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#riskGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: State-wise Risk & Alert Distribution */}
          <div
            style={{
              background: 'rgba(8, 43, 41, 0.65)',
              border: '1px solid rgba(214, 251, 0, 0.20)',
              borderRadius: '12px',
              padding: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#F7F8F2' }}>
                Seven Sisters State Hazard Breakdown
              </div>
              <span style={{ fontSize: '0.68rem', color: '#BAC8BE' }}>
                Index (0 - 100)
              </span>
            </div>

            <div style={{ height: '140px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stateRiskBarData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#BAC8BE" fontSize={10} />
                  <YAxis stroke="#BAC8BE" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(4, 24, 27, 0.96)',
                      border: '1px solid #D6FB00',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#F7F8F2'
                    }}
                  />
                  <Bar dataKey="risk" fill="#287A45" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
