import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  X,
  Radio,
  Home,
  AlertTriangle,
  Truck,
  BarChart3,
  CloudRain,
  Bell,
  User,
  Map,
  Navigation,
  Newspaper,
  LifeBuoy,
  LogOut,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export const TopHybridNav = ({ onToggleMenu, onOpenAlerts }) => {
  const {
    activeTab,
    setActiveTab,
    backendConnected,
    broadcastAlerts,
    user,
    logout,
    loginAsPublic,
    login
  } = useApp();

  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const isCitizen = Boolean(
    user?.isPublic ||
    user?.role?.toLowerCase().includes('citizen') ||
    user?.role?.toLowerCase().includes('tourist')
  );

  const mainPills = [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { id: 'fleet', label: 'Resources', icon: Truck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'alerts', label: 'Forecast', icon: CloudRain }
  ];

  const secondaryModules = [
    { id: 'map', label: '2D Leaflet GIS Map', icon: Map },
    { id: 'planner', label: 'AI Route Optimiser', icon: Navigation },
    { id: 'news', label: 'Disaster News Desk', icon: Newspaper },
    { id: 'evacuation', label: 'Evacuation Shelters', icon: LifeBuoy },
    { id: 'sos', label: 'Citizen SOS Beacon', icon: Radio, highlight: true }
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMoreDropdownOpen(false);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: '12px',
        margin: '0 20px',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 18px',
        background: 'rgba(11, 48, 56, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(117, 229, 210, 0.25)',
        borderRadius: '9999px',
        boxShadow: '0 8px 32px rgba(7, 31, 38, 0.7), 0 0 1px rgba(32, 201, 189, 0.35)'
      }}
      className="neris-top-nav-bar"
    >
      {/* Left: Branding with Authentic NERIS Mountain Triad Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button
          onClick={onToggleMenu}
          title="Open Navigation Menu"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#E5F5F2',
            cursor: 'pointer',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'background 0.2s ease'
          }}
          className="hover:bg-white/10"
        >
          <Menu size={20} />
        </button>

        <div
          onClick={() => setActiveTab('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          {/* Authentic NERIS Mountain Triad Logo */}
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            <svg width="26" height="18" viewBox="0 0 68 38" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="12,36 24,14 36,36" stroke="#75E5D2" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
              <polygon points="24,14 20,22 28,22" fill="#20C9BD" />
              <polygon points="22,36 38,4 54,36" stroke="#E5F5F2" strokeWidth="3.2" fill="none" strokeLinejoin="round" />
              <polygon points="38,4 32,16 44,16" fill="#75E5D2" />
              <polygon points="40,36 52,18 64,36" stroke="#75E5D2" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
              <polygon points="52,18 48,24 56,24" fill="#20C9BD" />
            </svg>
          </div>

          <span
            style={{
              fontSize: '1.25rem',
              fontWeight: 900,
              color: '#20C9BD',
              letterSpacing: '0.08em',
              textShadow: '0 0 16px rgba(32, 201, 189, 0.65)'
            }}
          >
            NERIS
          </span>

          <div
            style={{
              height: '14px',
              width: '1px',
              background: 'rgba(117, 229, 210, 0.3)'
            }}
            className="hidden sm:block"
          />

          <span
            style={{
              fontSize: '0.74rem',
              color: 'rgba(229, 245, 242, 0.75)',
              fontWeight: 600,
              letterSpacing: '0.02em'
            }}
            className="hidden md:inline"
          >
            Northeast Emergency Response & Intelligence System
          </span>
        </div>
      </div>

      {/* Center: Navigation Pills in Teal Lagoon styling */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(7, 31, 38, 0.75)',
          padding: '4px 6px',
          borderRadius: '9999px',
          border: '1px solid rgba(117, 229, 210, 0.18)'
        }}
        className="hidden lg:flex"
      >
        {mainPills.map((pill) => {
          const Icon = pill.icon;
          const isActive = activeTab === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => handleSelectTab(pill.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#FFFFFF' : '#91AAA9',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(8, 127, 131, 0.85), rgba(32, 201, 189, 0.65))'
                  : 'transparent',
                border: isActive
                  ? '1px solid rgba(117, 229, 210, 0.65)'
                  : '1px solid transparent',
                boxShadow: isActive ? '0 0 16px rgba(32, 201, 189, 0.45)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <Icon size={15} color={isActive ? '#75E5D2' : 'currentColor'} />
              <span>{pill.label}</span>
            </button>
          );
        })}

        {/* More Tools Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '0.80rem',
              color: '#91AAA9',
              background: moreDropdownOpen ? 'rgba(255,255,255,0.08)' : 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <span>Modules</span>
            <ChevronDown size={14} />
          </button>

          {moreDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: '220px',
                background: 'rgba(11, 48, 56, 0.96)',
                border: '1px solid rgba(117, 229, 210, 0.25)',
                borderRadius: '14px',
                padding: '6px',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.75)',
                zIndex: 60
              }}
            >
              {secondaryModules.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'transparent',
                      border: 'none',
                      color: item.highlight ? '#F87171' : '#E5F5F2',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    className="hover:bg-white/10"
                  >
                    <ItemIcon size={16} color={item.highlight ? '#EF4444' : '#20C9BD'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Right: Connectivity Status, Alerts & Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* System Status Indicator in Tropical Aqua */}
        <div
          title={backendConnected ? 'FastAPI & AWS DynamoDB Online' : 'Operating in Secure Edge Mode'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            padding: '5px 12px',
            borderRadius: '9999px',
            background: 'rgba(32, 201, 189, 0.15)',
            border: '1px solid rgba(32, 201, 189, 0.4)',
            color: '#75E5D2',
            fontSize: '0.78rem',
            fontWeight: 700
          }}
          className="hidden sm:flex"
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#20C9BD',
              boxShadow: '0 0 10px #20C9BD'
            }}
          />
          <span>{backendConnected ? 'System Online' : 'System Ready'}</span>
        </div>

        {/* Alerts Bell */}
        <button
          onClick={() => {
            if (onOpenAlerts) onOpenAlerts();
            else setActiveTab('alerts');
          }}
          title="Active Emergency Alerts"
          style={{
            position: 'relative',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          className="hover:bg-white/15"
        >
          <Bell size={17} />
          {Boolean(broadcastAlerts?.length) && (
            <span
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#EF4444',
                color: '#FFF',
                fontSize: '0.62rem',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(10, 26, 20, 0.9)'
              }}
            >
              {broadcastAlerts.length}
            </span>
          )}
        </button>

        {/* User Profile Avatar */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            title={`${user?.name || 'Commander'} (${user?.role || 'Officer'})`}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: isCitizen
                ? 'linear-gradient(135deg, #087F83, #20C9BD)'
                : 'linear-gradient(135deg, #123C43, #087F83)',
              border: '2px solid rgba(32, 201, 189, 0.4)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
            }}
          >
            <User size={18} />
          </button>

          {profileDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: '240px',
                background: 'rgba(10, 26, 20, 0.96)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '14px',
                padding: '12px',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.75)',
                zIndex: 60
              }}
            >
              <div style={{ marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#FFFFFF' }}>
                  {user?.name || 'Officer / Commander'}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#20C9BD', fontWeight: 700 }}>
                  Role: {user?.role || 'Emergency Response Officer'}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <button
                  onClick={() => {
                    loginAsPublic();
                    setProfileDropdownOpen(false);
                  }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  className="hover:bg-white/10"
                >
                  Switch to Public / Citizen Mode
                </button>
                <button
                  onClick={() => {
                    login({ username: 'commander', role: 'COMMANDER' });
                    setProfileDropdownOpen(false);
                  }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  className="hover:bg-white/10"
                >
                  Switch to Commander / Officer Mode
                </button>
                <button
                  onClick={() => {
                    logout();
                    setProfileDropdownOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    background: 'rgba(239, 68, 68, 0.15)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#F87171',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    marginTop: '6px'
                  }}
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
