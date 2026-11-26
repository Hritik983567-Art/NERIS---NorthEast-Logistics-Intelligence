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
        background: 'rgba(18, 60, 67, 0.88)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(117, 229, 210, 0.25)',
        borderRadius: '16px',
        boxShadow: '0 16px 40px rgba(7, 31, 38, 0.75), 0 0 1px rgba(32, 201, 189, 0.35)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden'
      }}
      className="neris-operational-dock"
    >
      {/* Primary Dock Bar matching reference image */}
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
            background: 'rgba(7, 31, 38, 0.75)',
            padding: '4px',
            borderRadius: '999px',
            border: '1px solid rgba(117, 229, 210, 0.2)'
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
              fontWeight: activeMode === 'operational' ? 700 : 500,
              background:
                activeMode === 'operational'
                  ? 'linear-gradient(135deg, rgba(8, 127, 131, 0.85), rgba(32, 201, 189, 0.65))'
                  : 'transparent',
              border:
                activeMode === 'operational'
                  ? '1px solid rgba(117, 229, 210, 0.6)'
                  : '1px solid transparent',
              color: '#FFFFFF',
              cursor: 'pointer',
              boxShadow: activeMode === 'operational' ? '0 0 14px rgba(32, 201, 189, 0.45)' : 'none'
            }}
          >
            <Activity size={14} color="#75E5D2" />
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
              fontWeight: activeMode === 'analytics' ? 700 : 500,
              background:
                activeMode === 'analytics'
                  ? 'linear-gradient(135deg, rgba(32, 201, 189, 0.85), rgba(8, 127, 131, 0.65))'
                  : 'transparent',
              border:
                activeMode === 'analytics'
                  ? '1px solid rgba(117, 229, 210, 0.6)'
                  : '1px solid transparent',
              color: '#FFFFFF',
              cursor: 'pointer'
            }}
          >
            <BarChart3 size={14} color="#75E5D2" />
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
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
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
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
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
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
              Relief Camps
            </div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#06B6D4',
                textShadow: '0 0 8px rgba(6, 182, 212, 0.4)'
              }}
            >
              07
            </div>
          </div>

          {/* Resources Available */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
              Resources Available
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF' }}>
              36
            </div>
          </div>

          {/* Road Accessibility */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
              Road Accessibility
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', justifyContent: 'center' }}>
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: '#20C9BD',
                  textShadow: '0 0 8px rgba(32, 201, 189, 0.4)'
                }}
              >
                82%
              </span>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                (1,284 km)
              </span>
            </div>
          </div>

          {/* River Levels */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.64rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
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

        {/* Right: Expand / Collapse Button matching reference image */}
        <button
          onClick={() => setExpanded(!expanded)}
          title={expanded ? 'Collapse Analytics Drawer' : 'Expand Advanced Analytics'}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.25s ease'
          }}
          className="hover:bg-white/15"
        >
          {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
      </div>

      {/* Expandable Advanced Analytics Drawer */}
      {expanded && (
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(6, 16, 12, 0.75)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '18px'
          }}
        >
          {/* Chart 1: 7-Day Regional Risk Trends */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#75E5D2' }}>
                7-Day Regional Risk Surge Index
              </div>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                Brahmaputra / Barak Basins
              </span>
            </div>

            <div style={{ height: '140px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#20C9BD" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#20C9BD" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="rgba(229,245,242,0.4)" fontSize={10} />
                  <YAxis stroke="rgba(229,245,242,0.4)" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(11, 48, 56, 0.95)',
                      border: '1px solid #20C9BD',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#E5F5F2'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="riskScore"
                    stroke="#20C9BD"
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
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(117, 229, 210, 0.15)',
              borderRadius: '12px',
              padding: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#75E5D2' }}>
                Seven Sisters State Hazard Breakdown
              </div>
              <span style={{ fontSize: '0.68rem', color: 'rgba(229, 245, 242, 0.5)' }}>
                Index (0 - 100)
              </span>
            </div>

            <div style={{ height: '140px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stateRiskBarData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="rgba(229,245,242,0.4)" fontSize={10} />
                  <YAxis stroke="rgba(229,245,242,0.4)" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(11, 48, 56, 0.95)',
                      border: '1px solid #75E5D2',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#E5F5F2'
                    }}
                  />
                  <Bar dataKey="risk" fill="#20C9BD" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
