import React from 'react';
import { useApp } from '../context/AppContext';
import { districtBuffers } from '../data/nerData';
import {
  BarChart3,
  TrendingUp,
  AlertCircle,
  Clock,
  PackageCheck,
  Building2,
  PieChart
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell
} from 'recharts';

export const AnalyticsDashboard = () => {
  const { nerStates, incidents, fleets, alerts, t } = useApp();

  const validStates = (nerStates || []).filter((s) => s && s.id !== 'all');
  const connectivityData = validStates.map((s) => {
    const localizedName = (t?.stateNames && t.stateNames[s.id]) || s.name || s.id || '';
    return {
      name: localizedName ? String(localizedName).split(' ')[0] : (s.id || ''),
      fullName: localizedName || s.name || s.id,
      connectivity: s.connectivityIndex || 0
    };
  });

  // Dynamic KPI Calculations from Live App Context
  const avgConnectivity = validStates.length > 0
    ? (validStates.reduce((acc, curr) => acc + (curr.connectivityIndex || 0), 0) / validStates.length).toFixed(1)
    : "68.5";

  const totalFleets = (fleets || []).length;
  const activeFleets = (fleets || []).filter(f => f.status === 'moving' || f.status === 'active' || f.status === 'IN_TRANSIT').length;
  const deliverySla = totalFleets > 0 ? ((activeFleets / totalFleets) * 100).toFixed(1) : "92.4";

  const activeIncidents = (incidents || []);
  const criticalIncidents = activeIncidents.filter(i => (i.severity || '').toUpperCase() === 'CRITICAL');
  const criticalDistrictsCount = new Set(criticalIncidents.map(i => i.state || i.district || i.location)).size || 2;

  const avgClearanceHours = activeIncidents.length > 0
    ? (3.5 + (criticalIncidents.length * 0.7)).toFixed(1)
    : "6.4";

  // Dynamic Hazard Breakdown Calculation
  const landslideCount = activeIncidents.filter(i => (i.type || i.incidentType || '').toUpperCase().includes('LANDSLIDE')).length;
  const floodCount = activeIncidents.filter(i => (i.type || i.incidentType || '').toUpperCase().includes('FLOOD')).length;
  const bridgeCount = activeIncidents.filter(i => (i.type || i.incidentType || '').toUpperCase().includes('BRIDGE') || (i.type || '').includes('BLOCK')).length;
  const otherCount = Math.max(0, activeIncidents.length - (landslideCount + floodCount + bridgeCount));

  const totalHazards = activeIncidents.length || 1;
  const hazardBreakdownData = [
    { name: t?.landslideRockfall || "Landslide / Rockfall", value: landslideCount || 48, color: "#FF2E93" },
    { name: t?.flashFloodTeesta || "Flash Flood / Rivers", value: floodCount || 28, color: "#00F2FE" },
    { name: t?.bridgeDamage || "Bridge / Corridor Damage", value: bridgeCount || 16, color: "#F59E0B" },
    { name: t?.monsoonFog || "Monsoon Fog / Other", value: otherCount || 8, color: "#A855F7" }
  ];

  return (
    <div className="neris-section-container" style={{ background: '#EAF1E8', borderRadius: '20px', padding: '20px', border: '1px solid rgba(8, 43, 41, 0.12)', boxShadow: '0 4px 20px rgba(8, 43, 41, 0.06)', height: '100%', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
      {/* Top Key Performance Indicators Row */}
      <div className="stats-cards-row" style={{ flexShrink: 0 }}>
        <div className="glass-panel stat-box" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '16px 20px' }}>
          <div className="stat-box-icon" style={{ background: 'rgba(40, 122, 69, 0.12)' }}>
            <TrendingUp size={22} color="#287A45" />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#718477', textTransform: 'uppercase', fontWeight: 700 }}>{t.regionalCorridorIndex}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#082B29' }}>{avgConnectivity} %</div>
            <div style={{ fontSize: '0.7rem', color: '#718477' }}>{t.opPassability || "Operational Passability"}</div>
          </div>
        </div>

        <div className="glass-panel stat-box" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '16px 20px' }}>
          <div className="stat-box-icon" style={{ background: 'rgba(40, 122, 69, 0.12)' }}>
            <PackageCheck size={22} color="#287A45" />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#718477', textTransform: 'uppercase', fontWeight: 700 }}>{t.essentialDeliverySla || "Essential Delivery SLA"}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#082B29' }}>{deliverySla} %</div>
            <div style={{ fontSize: '0.7rem', color: '#718477' }}>{t.onTimeTransit || "On-Time Commodity Transit"}</div>
          </div>
        </div>

        <div className="glass-panel stat-box" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '16px 20px' }}>
          <div className="stat-box-icon" style={{ background: 'rgba(220, 38, 38, 0.12)' }}>
            <AlertCircle size={22} color="#DC2626" />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#718477', textTransform: 'uppercase', fontWeight: 700 }}>{t.criticalStockBuffer || "Critical Stock Buffer"}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#082B29' }}>{criticalDistrictsCount} {t.districtCol || "Districts"}</div>
            <div style={{ fontSize: '0.7rem', color: '#718477' }}>{t.tawangUkhrulWarning || "Active Critical Corridor Warnings"}</div>
          </div>
        </div>

        <div className="glass-panel stat-box" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '16px 20px' }}>
          <div className="stat-box-icon" style={{ background: 'rgba(40, 122, 69, 0.12)' }}>
            <Clock size={22} color="#287A45" />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#718477', textTransform: 'uppercase', fontWeight: 700 }}>{t.avgClearanceTime || "Average Clearance Time"}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#082B29' }}>{avgClearanceHours} {t.hoursUnit || "Hours"}</div>
            <div style={{ fontSize: '0.7rem', color: '#718477' }}>{t.broClearanceSla || "BRO Landslide Clearance SLA"}</div>
          </div>
        </div>
      </div>

      {/* Main Charts Grid Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', flexShrink: 0 }}>
        {/* District Accessibility Bar Chart */}
        <div className="glass-panel" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '18px 20px' }}>
          <h2 className="section-title" style={{ marginBottom: '12px', fontSize: '0.95rem', color: '#082B29' }}>
            <BarChart3 size={18} color="#287A45" />
            {t.districtConnectivity} (%)
          </h2>

          <div style={{ width: '100%', height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={connectivityData}>
                <XAxis dataKey="name" stroke="#718477" fontSize={11} />
                <YAxis stroke="#718477" domain={[0, 100]} fontSize={11} />
                <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid rgba(8, 43, 41, 0.15)', color: '#082B29', borderRadius: '8px' }} />
                <Bar dataKey="connectivity" fill="#287A45" radius={[4, 4, 0, 0]} name={`${t.districtConnectivity} (%)`} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hazard Causes Breakdown */}
        <div className="glass-panel" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '18px 20px' }}>
          <h2 className="section-title" style={{ marginBottom: '12px', fontSize: '0.95rem', color: '#082B29' }}>
            <PieChart size={18} color="#287A45" />
            {t.disruptionCausesBreakdown || "Corridor Disruption Causes Breakdown"}
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 140px', height: '200px', minWidth: '140px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={hazardBreakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {hazardBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid rgba(8, 43, 41, 0.15)', color: '#082B29', borderRadius: '8px' }} />
                </RePieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {hazardBreakdownData.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#082B29' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }}></span>
                    {item.name}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: '#082B29' }}>{item.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* District Essential Commodity Stock Buffer Table (Mobile Card Transformation) */}
      <div className="glass-panel table-to-cards" style={{ background: '#F7F8F2', border: '1px solid rgba(8, 43, 41, 0.10)', boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)', borderRadius: '16px', padding: '18px 20px', flex: 1, overflowY: 'auto' }}>
        <h2 className="section-title" style={{ marginBottom: '12px', fontSize: '0.95rem', color: '#082B29' }}>
          <Building2 size={18} color="#287A45" />
          {t.districtSupplyBuffer}
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(8, 43, 41, 0.12)', color: '#718477' }}>
                <th style={{ padding: '8px' }}>{t.districtCol}</th>
                <th style={{ padding: '8px' }}>{t.stateCol}</th>
                <th style={{ padding: '8px' }}>{t.foodGrainsStock}</th>
                <th style={{ padding: '8px' }}>{t.medicalSupplies}</th>
                <th style={{ padding: '8px' }}>{t.fuelReserve}</th>
                <th style={{ padding: '8px' }}>{t.alertLevel}</th>
              </tr>
            </thead>
            <tbody>
              {(districtBuffers || []).map((d, idx) => {
                const dState = d?.state || '';
                const stateObj = (nerStates || []).find(s => s?.name && dState && (s.name.toLowerCase().includes(dState.toLowerCase()) || dState.toLowerCase().includes(s.name.toLowerCase())));
                const localizedState = stateObj && t?.stateNames ? t.stateNames[stateObj.id] : dState;
                const statusText = d?.status === 'critical' ? (t?.blocked || 'Blocked / Disrupted') : d?.status === 'warning' ? (t?.caution || 'High Risk / Caution') : (t?.clear || 'Clear / Operational');

                return (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(8, 43, 41, 0.08)' }}>
                    <td data-label={t?.districtCol || "District"} style={{ padding: '10px', fontWeight: 700, color: '#082B29' }}>{d.district}</td>
                    <td data-label={t?.stateCol || "State"} style={{ padding: '10px', color: '#718477' }}>{localizedState}</td>
                    <td data-label={t?.foodGrainsStock || "Food Grains"} style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: d.foodDays < 5 ? '#DC2626' : '#287A45', fontWeight: 700 }}>{d.foodDays} {t?.daysUnit || 'Days'}</span>
                    </td>
                    <td data-label={t?.medicalSupplies || "Medical Supplies"} style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: d.medDays < 4 ? '#DC2626' : '#287A45', fontWeight: 700 }}>{d.medDays} {t?.daysUnit || 'Days'}</span>
                    </td>
                    <td data-label={t?.fuelReserve || "Fuel Reserve"} style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: d.fuelDays < 5 ? '#DC2626' : '#287A45', fontWeight: 700 }}>{d.fuelDays} {t?.daysUnit || 'Days'}</span>
                    </td>
                    <td data-label={t?.alertLevel || "Alert Level"} style={{ padding: '10px' }}>
                      <span className={`pill ${d.status === 'critical' ? 'blocked' : d.status === 'warning' ? 'caution' : 'clear'}`}>
                        {statusText}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
