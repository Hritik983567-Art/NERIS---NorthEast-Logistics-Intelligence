import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Menu, X, User, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';

/**
 * NerisUnifiedNav — Global Persistent Navigation for the NERIS Public Website
 * 
 * Features:
 * - Mountain Triad SVG logo + "NERIS" wordmark
 * - Navigation links: Home, Operations Centre, About, GIS Map
 * - Action: Platform Access / Authorized Responder Login
 * - Smooth sticky scroll state (subtle background blur transition on scroll)
 * - Mobile responsive drawer with accessibility support
 */
export const NerisUnifiedNav = () => {
  const { activeTab, setActiveTab, user, isAuthenticated, logout, inOperationsCentre, setInOperationsCentre } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'operations', label: 'Operations Centre' },
    { id: 'about', label: 'About' },
    { id: 'map', label: 'GIS Map', badge: 'Live GIS' }
  ];

  const handleNavClick = (id) => {
    if (id === 'operations' || id === 'login' || id === 'command') {
      if (isAuthenticated) {
        setInOperationsCentre(true);
        setActiveTab('home');
      } else {
        setInOperationsCentre(false);
        setActiveTab('login');
      }
    } else {
      setInOperationsCentre(false);
      setActiveTab(id);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(2, 22, 25, 0.94)'
          : 'linear-gradient(180deg, rgba(2, 22, 25, 0.85) 0%, rgba(2, 22, 25, 0.40) 60%, transparent 100%)',
        backdropFilter: scrolled ? 'blur(16px)' : 'blur(4px)',
        borderBottom: scrolled ? '1px solid rgba(236, 255, 182, 0.14)' : '1px solid transparent',
        padding: scrolled ? '14px 36px' : '22px 36px'
      }}
      className="neris-unified-nav"
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Left: Brand Identity (Mountain Triad Logo + NERIS) */}
        <div
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            userSelect: 'none'
          }}
          title="NERIS — North-East Regional Emergency Transit System"
        >
          <svg
            width="38"
            height="24"
            viewBox="0 0 68 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0 0 8px rgba(214, 251, 0, 0.45))' }}
          >
            {/* Left Peak */}
            <polygon
              points="12,36 24,14 36,36"
              stroke="var(--color-electric-lime, #D6FB00)"
              strokeWidth="3.2"
              fill="none"
              strokeLinejoin="round"
            />
            <polygon points="24,14 20,22 28,22" fill="var(--color-soft-lime, #ECFFB6)" />

            {/* Central Highest Peak */}
            <polygon
              points="22,36 38,4 54,36"
              stroke="var(--color-electric-lime, #D6FB00)"
              strokeWidth="3.6"
              fill="none"
              strokeLinejoin="round"
            />
            <polygon points="38,4 32,16 44,16" fill="var(--color-soft-lime, #ECFFB6)" />

            {/* Right Peak */}
            <polygon
              points="40,36 52,18 64,36"
              stroke="var(--color-electric-lime, #D6FB00)"
              strokeWidth="3.2"
              fill="none"
              strokeLinejoin="round"
            />
            <polygon points="52,18 48,24 56,24" fill="var(--color-soft-lime, #ECFFB6)" />
          </svg>

          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.28rem',
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
            }}
          >
            NERIS
          </span>
        </div>

        {/* Center/Desktop Navigation Links */}
        <nav
          className="neris-desktop-nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px'
          }}
        >
          {navLinks.map((item) => {
            const isActive = activeTab === item.id || (item.id === 'operations' && activeTab === 'login');
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '6px 2px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-soft-lime, #ECFFB6)' : 'rgba(236, 255, 182, 0.72)',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease'
                }}
                className="hover:text-white"
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      padding: '1px 5px',
                      borderRadius: '4px',
                      background: 'rgba(214, 251, 0, 0.16)',
                      color: 'var(--color-electric-lime, #D6FB00)',
                      border: '1px solid rgba(214, 251, 0, 0.35)',
                      letterSpacing: '0.04em'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
                {/* Active indicator underline */}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'var(--color-electric-lime, #D6FB00)',
                      borderRadius: '2px',
                      boxShadow: '0 0 8px rgba(214, 251, 0, 0.8)'
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: User Profile Control (Consolidated single entry point) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  setInOperationsCentre(false);
                  setActiveTab('login');
                } else {
                  setUserDropdownOpen(!userDropdownOpen);
                }
              }}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(214, 251, 0, 0.12)',
                border: '1.5px solid rgba(214, 251, 0, 0.45)',
                color: 'var(--color-electric-lime, #D6FB00)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              className="hover:scale-105"
              title={isAuthenticated ? `${user?.name || 'Authorized Responder'} (Click for options)` : 'Login / User Profile'}
            >
              <User size={18} strokeWidth={2.4} />
            </button>

            {isAuthenticated && userDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '46px',
                  right: 0,
                  width: '220px',
                  background: 'rgba(2, 22, 25, 0.98)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(236, 255, 182, 0.25)',
                  borderRadius: '12px',
                  padding: '12px',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.85)',
                  zIndex: 110
                }}
              >
                <div style={{ paddingBottom: '8px', borderBottom: '1px solid rgba(236, 255, 182, 0.14)', marginBottom: '8px' }}>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {user?.name}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.70rem', color: 'var(--color-soft-lime, #ECFFB6)' }}>
                    {user?.role}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setInOperationsCentre(true);
                    setActiveTab('home');
                    setUserDropdownOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    background: 'rgba(214, 251, 0, 0.14)',
                    border: '1px solid rgba(214, 251, 0, 0.35)',
                    color: '#D6FB00',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    marginBottom: '6px',
                    textAlign: 'center'
                  }}
                >
                  Enter Operations Centre
                </button>
                <button
                  onClick={() => {
                    logout();
                    setUserDropdownOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 75, 75, 0.15)',
                    border: '1px solid rgba(255, 75, 75, 0.35)',
                    color: '#FF6B6B',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: '#ECFFB6',
              cursor: 'pointer',
              padding: '6px'
            }}
            className="neris-mobile-menu-trigger"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '68px',
            left: 0,
            right: 0,
            background: 'rgba(2, 22, 25, 0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(236, 255, 182, 0.18)',
            padding: '24px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 99
          }}
        >
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'left',
                padding: '10px 0',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.05rem',
                fontWeight: activeTab === item.id ? 700 : 500,
                color: activeTab === item.id ? 'var(--color-electric-lime, #D6FB00)' : '#ECFFB6',
                borderBottom: '1px solid rgba(236, 255, 182, 0.08)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: '4px',
                    background: 'rgba(214, 251, 0, 0.16)',
                    color: 'var(--color-electric-lime, #D6FB00)',
                    border: '1px solid rgba(214, 251, 0, 0.35)',
                    letterSpacing: '0.04em'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          {isAuthenticated ? (
            <button
              onClick={() => {
                logout();
                setMobileMenuOpen(false);
              }}
              style={{
                marginTop: '12px',
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(255, 75, 75, 0.20)',
                color: '#FF6B6B',
                border: '1px solid rgba(255, 75, 75, 0.40)',
                fontWeight: 800,
                fontSize: '0.90rem',
                cursor: 'pointer'
              }}
            >
              Sign Out ({user?.name || 'Officer'})
            </button>
          ) : (
            <button
              onClick={() => {
                setInOperationsCentre(false);
                setActiveTab('login');
                setMobileMenuOpen(false);
              }}
              style={{
                marginTop: '12px',
                padding: '12px',
                borderRadius: '8px',
                background: 'var(--color-electric-lime, #D6FB00)',
                color: '#021619',
                fontWeight: 800,
                fontSize: '0.90rem',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Sign In / Platform Access
            </button>
          )}
        </div>
      )}
    </header>
  );
};
