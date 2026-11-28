import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { GISMap } from './components/GISMap';
import { AIRoutePlanner } from './components/AIRoutePlanner';
import { VehicleTracker } from './components/VehicleTracker';
import { FieldReporter } from './components/FieldReporter';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AlertCenter } from './components/AlertCenter';
import { NewsCenter } from './components/NewsCenter';
import { EvacuationCenter } from './components/EvacuationCenter';
import { CitizenSOS } from './components/CitizenSOS';
import { LoginPage } from './components/LoginPage';
import { NerisCommandCentre } from './components/CommandCentre3D/NerisCommandCentre';
import { NerisHomePage } from './components/Homepage/NerisHomePage';
import { SevenStatesPage } from './components/Pages/SevenStatesPage';
import { IntelligencePage } from './components/Pages/IntelligencePage';
import { ResourcesPage } from './components/Pages/ResourcesPage';
import { AboutPage } from './components/Pages/AboutPage';
import { NerisLogoIntro } from './components/NerisLogoIntro';
import { Bell, User, ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import './styles/index.css';

/**
 * Clean Secondary Navigation for the independent public GIS Map view.
 * Provides instant access back to the promotional website pages and Operations Centre login.
 */
const NerisSecondaryNav = () => {
  const { activeTab, setActiveTab, user, isAuthenticated, logout, inOperationsCentre, setInOperationsCentre } = useApp();

  const publicLinks = [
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
  };

  return (
    <header
      style={{
        background: 'rgba(2, 22, 25, 0.96)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(214, 251, 0, 0.20)',
        padding: '12px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}
    >
      {/* Authentic NERIS Logo + Brand */}
      <div
        onClick={() => {
          setInOperationsCentre(false);
          setActiveTab('home');
        }}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', userSelect: 'none' }}
        title="Return to NERIS Homepage"
      >
        <svg width="30" height="20" viewBox="0 0 68 38" fill="none">
          <polygon points="12,36 24,14 36,36" stroke="#D6FB00" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
          <polygon points="24,14 20,22 28,22" fill="#ECFFB6" />
          <polygon points="22,36 38,4 54,36" stroke="#D6FB00" strokeWidth="3.2" fill="none" strokeLinejoin="round" />
          <polygon points="38,4 32,16 44,16" fill="#ECFFB6" />
          <polygon points="40,36 52,18 64,36" stroke="#D6FB00" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
          <polygon points="52,18 48,24 56,24" fill="#ECFFB6" />
        </svg>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.25rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#FFFFFF'
          }}
        >
          NERIS
        </span>
      </div>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
        {publicLinks.map((item) => {
          const isActive = activeTab === item.id || (item.id === 'operations' && activeTab === 'login');
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '6px 4px',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.86rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#D6FB00' : 'rgba(236, 255, 182, 0.75)',
                borderBottom: isActive ? '2px solid #D6FB00' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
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
          );
        })}
      </nav>

      {/* Return to Homepage Button + Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={() => {
            setInOperationsCentre(false);
            setActiveTab('home');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 16px',
            borderRadius: '9999px',
            background: 'var(--color-electric-lime, #D6FB00)',
            color: '#021619',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.80rem',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 0 14px rgba(214, 251, 0, 0.35)'
          }}
        >
          <ArrowLeft size={14} strokeWidth={2.5} />
          <span>Home</span>
        </button>

        <div
          onClick={() => {
            if (!isAuthenticated) {
              setInOperationsCentre(false);
              setActiveTab('login');
            }
          }}
          title={isAuthenticated ? (user?.name || 'Authorized Responder') : 'Sign In / Operations Access'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(214, 251, 0, 0.12)',
            border: '1.5px solid rgba(214, 251, 0, 0.40)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#D6FB00',
            cursor: 'pointer'
          }}
        >
          <User size={18} />
        </div>
      </div>
    </header>
  );
};

const MainContentSwitcher = () => {
  const { activeTab, isCitizen } = useApp();

  // Role Protection: Citizens cannot access Officer-only operational features
  if (isCitizen && ['planner', 'fleet', 'incidents', 'analytics'].includes(activeTab)) {
    return <HomeOverview />;
  }

  return (
    <main className="main-content" style={{ position: 'relative', zIndex: 1, minHeight: 'calc(100vh - 65px)', padding: '20px' }}>
      {/* Operational Home Overview (Citizen Emergency Hub or Officer Command Hub) */}
      {(activeTab === 'home' || activeTab === 'overview' || activeTab === 'dashboard') && <HomeOverview />}

      {/* Shared Operational Views */}
      {activeTab === 'map' && <GISMap />}
      {activeTab === 'news' && <NewsCenter />}
      {activeTab === 'alerts' && <AlertCenter />}

      {/* Citizen Specific Views */}
      {activeTab === 'evacuation' && <EvacuationCenter />}
      {activeTab === 'sos' && <CitizenSOS />}

      {/* Officer Specific Views (Protected) */}
      {activeTab === 'planner' && !isCitizen && <AIRoutePlanner />}
      {activeTab === 'fleet' && !isCitizen && <VehicleTracker />}
      {activeTab === 'incidents' && !isCitizen && <FieldReporter />}
      {activeTab === 'analytics' && !isCitizen && <AnalyticsDashboard />}
    </main>
  );
};

const AppShell = () => {
  const { isAuthenticated, isCitizen, activeTab, inOperationsCentre, setActiveTab, setInOperationsCentre, sidebarCollapsed } = useApp();

  const [showIntro, setShowIntro] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    const search = window.location?.search || '';
    if (search.includes('tab=') || search.includes('role=')) return false;
    return window.sessionStorage?.getItem('neris_session_active') !== 'true';
  });

  const handleIntroComplete = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage?.setItem('neris_session_active', 'true');
    }
    setShowIntro(false);
    if (isAuthenticated) {
      setInOperationsCentre(true);
    } else {
      setInOperationsCentre(false);
    }
    if (!activeTab || activeTab === 'landing') {
      setActiveTab('home');
    }
  };

  // 0. Always start fresh development session with the 2-second intro screen
  if (showIntro) {
    return <NerisLogoIntro onComplete={handleIntroComplete} />;
  }

  const currentPath = typeof window !== 'undefined' ? window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase() : '';

  // 1. Explicit Landing / Public Website Request
  if (activeTab === 'landing' || currentPath === 'landing') {
    return <NerisHomePage />;
  }

  // 2. Explicit Login View
  if (activeTab === 'login') {
    return <LoginPage />;
  }

  // 3. Dedicated About NERIS Mandate Page
  if (activeTab === 'about') {
    return <AboutPage />;
  }

  // 4. Dedicated Seven States Regional Dossier
  if (activeTab === 'seven-states') {
    return <SevenStatesPage />;
  }

  // 5. Dedicated Intelligence Architecture Page
  if (activeTab === 'intelligence') {
    return <IntelligencePage />;
  }

  // 6. Dedicated Emergency Resources & Directory Page
  if (activeTab === 'resources') {
    return <ResourcesPage />;
  }

  // 7. Full-Screen 3D Operational Command Centre (Dedicated 3D Engine)
  if (activeTab === 'command' || currentPath === 'command') {
    return <NerisCommandCentre />;
  }

  // 8. Authenticated Operations Centre: Citizen or Officer Interface with Sidebar
  // When an authenticated citizen or officer navigates to any operational tab,
  // stay firmly inside the application with the Sidebar.
  const isOperationalTab = [
    'home', 'overview', 'dashboard', 'map', 'news', 'alerts',
    'evacuation', 'sos', 'planner', 'fleet', 'incidents', 'analytics'
  ].includes(activeTab);

  if ((inOperationsCentre && isAuthenticated) || (isAuthenticated && isOperationalTab)) {
    const isCitizenHome = Boolean(isCitizen && (activeTab === 'home' || activeTab === 'overview' || activeTab === 'dashboard'));
    const isCitizenNews = Boolean(isCitizen && activeTab === 'news');
    const isCitizenAlerts = Boolean(isCitizen && activeTab === 'alerts');
    const isCitizenMode = Boolean(isCitizen && isOperationalTab);
    const isOfficerMode = Boolean(!isCitizen && isOperationalTab);
    return (
      <div className={`app-wrapper ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${isCitizenMode ? 'citizen-mode' : ''} ${isOfficerMode ? 'officer-mode' : ''} ${isCitizenHome ? 'citizen-home-mode' : ''} ${isCitizenNews ? 'citizen-news-mode' : ''} ${isCitizenAlerts ? 'citizen-alerts-mode' : ''}`}>
        <Navbar />
        <MainContentSwitcher />
      </div>
    );
  }

  // 8. Independent Public GIS Map View (Accessible without login)
  if (activeTab === 'map' && !inOperationsCentre) {
    return (
      <div
        className="app-wrapper"
        style={{
          position: 'relative',
          minHeight: '100vh',
          background: '#04181B',
          color: '#E5F5F2'
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
          <NerisSecondaryNav />
          <main className="main-content" style={{ position: 'relative', zIndex: 1, minHeight: 'calc(100vh - 65px)', padding: '20px' }}>
            <GISMap />
          </main>
        </div>
      </div>
    );
  }

  // 9. If an unauthenticated visitor attempts direct access to protected operational views
  if (!isAuthenticated && ['planner', 'fleet', 'incidents', 'analytics'].includes(activeTab)) {
    return <LoginPage />;
  }

  // 10. Master Promotional Storytelling Homepage (Phase 2 Master Architecture)
  return <NerisHomePage />;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
