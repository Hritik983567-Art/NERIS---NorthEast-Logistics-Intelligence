import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Map,
  Navigation,
  Truck,
  AlertTriangle,
  BarChart3,
  Bell,
  Newspaper,
  Shield,
  LifeBuoy,
  Radio,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Moon,
  Sun,
  Globe,
  RefreshCw,
  Home
} from 'lucide-react';

export const Navbar = () => {
  const {
    lang,
    setLang,
    t,
    stateFilter,
    setStateFilter,
    activeTab,
    setActiveTab,
    isOnline,
    toggleOnlineStatus,
    offlineQueue,
    broadcastAlerts,
    nerStates,
    user,
    login,
    loginAsPublic,
    logout,
    theme,
    toggleTheme,
    setInOperationsCentre,
    sidebarCollapsed,
    toggleSidebar
  } = useApp();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isCitizen = Boolean(user?.isPublic || user?.role?.toLowerCase().includes('citizen') || user?.role?.toLowerCase().includes('tourist'));

  // Define citizen tabs per user prompt:
  // "for the citizen keep the tabs gis map , news , alert center , evacuation , SOS"
  const citizenTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'map', label: 'GIS Map', icon: Map },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'alerts', label: 'Alert Center', icon: Bell, badge: broadcastAlerts?.length },
    { id: 'evacuation', label: 'Evacuation', icon: LifeBuoy },
    { id: 'sos', label: 'SOS', icon: Radio, highlight: true }
  ];

  // Define officer tabs per user prompt:
  // "for officer keeps the tabs ai route optimiser , gis map , news , fleet telementary , field incident report , logistics analysics , alert center"
  const officerTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'planner', label: 'AI Route Optimiser', icon: Navigation },
    { id: 'map', label: 'GIS Map', icon: Map },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'fleet', label: 'Fleet Telemetry', icon: Truck },
    { id: 'incidents', label: 'Field Incident Report', icon: AlertTriangle, badge: offlineQueue?.length },
    { id: 'analytics', label: 'Logistics Analytics', icon: BarChart3 },
    { id: 'alerts', label: 'Alert Center', icon: Bell, badge: broadcastAlerts?.length }
  ];

  const currentTabs = isCitizen ? citizenTabs : officerTabs;

  const handleSelectTab = (tabId) => {
    setInOperationsCentre(true);
    setActiveTab(tabId);
    setMobileDrawerOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="brand-icon">
            <Radio size={18} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.08em' }}>NERIS</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            className="mobile-hamburger-btn"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            aria-label="Toggle menu"
          >
            {mobileDrawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileDrawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMobileDrawerOpen(false)} />
          <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation Menu">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 900, color: 'var(--color-tropical-aqua, #20C9BD)', fontSize: '1.1rem' }}>NERIS</span>
              </div>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--color-muted)', cursor: 'pointer', padding: '6px' }}
              >
                <X size={22} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentTabs.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    className={`sidebar-nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectTab(tab.id)}
                    style={{
                      width: '100%',
                      background: isActive ? 'linear-gradient(135deg, #087F83, #20C9BD)' : tab.highlight ? 'rgba(220, 38, 38, 0.12)' : 'transparent',
                      color: isActive ? '#FFFFFF' : tab.highlight ? '#DC2626' : 'var(--color-text)',
                      fontWeight: isActive || tab.highlight ? 800 : 600
                    }}
                  >
                    <IconComponent size={18} />
                    <span>{tab.label}</span>
                    {Boolean(tab.badge && tab.badge > 0) && (
                      <span className="sidebar-badge error" style={{ marginLeft: 'auto' }}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
              <button
                onClick={logout}
                style={{
                  width: '100%',
                  padding: '9px',
                  borderRadius: '8px',
                  background: 'rgba(220, 38, 38, 0.1)',
                  color: '#DC2626',
                  border: '1px solid #DC2626',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          </div>
        </>
      )}

      {/* Desktop Left Glassmorphic Sidebar in Teal Lagoon */}
      <aside
        className={`sidebar-nav ${sidebarCollapsed ? 'collapsed' : ''}`}
        aria-label="Application Navigation Sidebar"
        aria-hidden={sidebarCollapsed}
        style={{
          background: 'rgba(11, 48, 56, 0.92)',
          backdropFilter: sidebarCollapsed ? 'none' : 'blur(20px)',
          WebkitBackdropFilter: sidebarCollapsed ? 'none' : 'blur(20px)',
          borderRight: sidebarCollapsed ? 'none' : '1px solid rgba(117, 229, 210, 0.22)',
          color: '#E5F5F2'
        }}
      >
        {/* Brand Header */}
        <div
          className="sidebar-brand-header"
          style={{ borderBottom: '1px solid rgba(117, 229, 210, 0.16)' }}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
              setInOperationsCentre(false);
              setActiveTab('landing');
            }}
            title="Return to Public Website"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden', flex: 1, minWidth: 0, cursor: 'pointer' }}
          >
            {/* Authentic NERIS Mountain Triad Logo */}
            <div style={{ flexShrink: 0 }}>
              <svg width="28" height="20" viewBox="0 0 68 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="12,36 24,14 36,36" stroke="#75E5D2" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
                <polygon points="24,14 20,22 28,22" fill="#20C9BD" />
                <polygon points="22,36 38,4 54,36" stroke="#E5F5F2" strokeWidth="3.2" fill="none" strokeLinejoin="round" />
                <polygon points="38,4 32,16 44,16" fill="#75E5D2" />
                <polygon points="40,36 52,18 64,36" stroke="#75E5D2" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
                <polygon points="52,18 48,24 56,24" fill="#20C9BD" />
              </svg>
            </div>

            <div style={{ overflow: 'hidden', minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <h1
                  className="brand-title"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 900,
                    color: '#E5F5F2',
                    letterSpacing: '0.08em',
                    margin: 0
                  }}
                >
                  NERIS
                </h1>
                <span
                  style={{
                    fontSize: '0.58rem',
                    fontWeight: 800,
                    padding: '1px 5px',
                    borderRadius: '8px',
                    background: isCitizen ? '#087F83' : '#20C9BD',
                    color: '#FFFFFF',
                    textTransform: 'uppercase'
                  }}
                >
                  {isCitizen ? 'Citizen' : 'Officer'}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.62rem',
                  color: '#91AAA9',
                  margin: '2px 0 0',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                Northeast Emergency Response
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              toggleSidebar();
            }}
            className="collapse-toggle-btn"
            aria-label={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
            aria-expanded={!sidebarCollapsed}
            title={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
            style={{
              background: 'rgba(18, 60, 67, 0.75)',
              border: '1px solid rgba(117, 229, 210, 0.25)',
              color: '#E5F5F2'
            }}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Dynamic Navigation Items: Citizen vs Officer */}
        <nav className="sidebar-nav-list" role="tablist" style={{ gap: '6px' }}>
          {currentTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            const isSos = tab.id === 'sos';

            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`sidebar-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectTab(tab.id)}
                title={tab.label}
                style={{
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(8, 127, 131, 0.9), rgba(32, 201, 189, 0.75))'
                    : isSos
                      ? 'rgba(239, 68, 68, 0.25)'
                      : 'rgba(18, 60, 67, 0.45)',
                  color: isActive
                    ? '#FFFFFF'
                    : isSos
                      ? '#FCA5A5'
                      : '#E5F5F2',
                  border: isActive
                    ? '1px solid rgba(117, 229, 210, 0.75)'
                    : isSos
                      ? '1px solid rgba(239, 68, 68, 0.5)'
                      : '1px solid rgba(117, 229, 210, 0.14)',
                  boxShadow: isActive ? '0 4px 16px rgba(32, 201, 189, 0.4)' : 'none',
                  borderRadius: '10px',
                  fontWeight: isActive || isSos ? 800 : 600,
                  transition: 'all 0.18s ease'
                }}
              >
                <IconComponent size={18} className={isSos && !isActive ? 'sos-pulse' : ''} />
                <span>{tab.label}</span>
                {Boolean(tab.badge && tab.badge > 0) && (
                  <span className="sidebar-badge error" style={{ marginLeft: 'auto' }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Sidebar Footer Controls */}
        <div
          className="sidebar-footer"
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {/* State Filter */}
          <div>
            <label style={{ fontSize: '0.66rem', color: 'rgba(255, 255, 255, 0.65)', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
              State Corridor Filter
            </label>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(20, 50, 40, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                borderRadius: '6px',
                padding: '5px 8px',
                fontSize: '0.72rem',
                outline: 'none'
              }}
            >
              {nerStates.map((s) => (
                <option key={s.id} value={s.id} style={{ background: '#0D2818', color: '#FFF' }}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={13} color="#34D399" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              style={{
                flex: 1,
                background: 'rgba(20, 50, 40, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                borderRadius: '6px',
                padding: '4px 6px',
                fontSize: '0.72rem',
                outline: 'none'
              }}
            >
              <option value="en" style={{ background: '#0D2818', color: '#FFF' }}>English (EN)</option>
              <option value="as" style={{ background: '#0D2818', color: '#FFF' }}>অসমীয়া (AS)</option>
              <option value="bn" style={{ background: '#0D2818', color: '#FFF' }}>বাংলা (BN)</option>
              <option value="hi" style={{ background: '#0D2818', color: '#FFF' }}>हिन्दी (HI)</option>
              <option value="mn" style={{ background: '#0D2818', color: '#FFF' }}>ꯃꯩꯇꯩꯂꯣᓐ (MN)</option>
            </select>
          </div>

          {/* User Profile Card & Logout */}
          <button
            type="button"
            onClick={() => {
              setInOperationsCentre(false);
              setActiveTab('landing');
            }}
            style={{
              width: '100%',
              padding: '6px 8px',
              borderRadius: '8px',
              background: 'rgba(214, 251, 0, 0.08)',
              border: '1px solid rgba(214, 251, 0, 0.25)',
              color: 'var(--color-electric-lime, #D6FB00)',
              fontSize: '0.74rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginBottom: '8px'
            }}
            title="Return to NERIS Public Website"
          >
            Public Website
          </button>

          <div
            style={{
              padding: '6px 8px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', flex: 1, minWidth: 0 }}>
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: isCitizen
                    ? 'linear-gradient(135deg, #087F83, #20C9BD)'
                    : 'linear-gradient(135deg, #123C43, #087F83)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                <User size={14} />
              </div>

              <div style={{ overflow: 'hidden', minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {user?.name || (isCitizen ? 'Ananya Sharma' : 'Cmdr. R. Gogoi')}
                </div>
                <div style={{ fontSize: '0.62rem', color: 'rgba(255, 255, 255, 0.65)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {user?.role || (isCitizen ? 'Citizen / Traveler' : 'Disaster Commander')}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              title="Logout"
              aria-label="Logout"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#F87171',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                flexShrink: 0
              }}
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
