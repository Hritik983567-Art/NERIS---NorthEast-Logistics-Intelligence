import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  MapPin,
  Users,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  Compass,
  Phone,
  Home,
  HeartPulse,
  Activity,
  FileText,
  Search,
  ExternalLink,
  Info,
  Radio,
  ArrowRight,
  Filter,
  Check,
  Building,
  Droplets,
  Share2
} from 'lucide-react';

export const EvacuationCenter = () => {
  const { nerStates, stateFilter, setStateFilter, setActiveTab } = useApp();
  const [selectedState, setSelectedState] = useState(stateFilter || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL, AVAILABLE, MEDICAL

  // Interactive Civilian Go-Bag Survival Packing Checklist
  const [checklist, setChecklist] = useState({
    waterRations: true,
    medicines: true,
    documents: true,
    torchBattery: true,
    warmClothes: false,
    firstAidKit: false
  });

  const shelters = [
    {
      id: 'SHELTER-AS-01',
      name: 'Sarusajai Multi-Purpose Disaster Relief Center',
      city: 'Guwahati',
      district: 'Kamrup Metropolitan',
      state: 'assam',
      address: 'Sarusajai Stadium Complex, National Highway 27, Guwahati, Assam 781040',
      totalCapacity: 850,
      occupied: 230,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via GS Road -> NH-27 (Green Corridor Clear)',
      facilities: ['24/7 Medical Ward', 'Clean Drinking Water', 'Community Kitchen', 'Child Care', 'SDRF Base'],
      medicalOfficer: 'Dr. B. K. Sarma',
      officerPhone: '+91 94350 12345',
      helpline: '1077 / 0361-2237054',
      lat: 26.1158,
      lng: 91.7584
    },
    {
      id: 'SHELTER-AS-02',
      name: 'Silchar Medical College Emergency Safe Shelter',
      city: 'Silchar',
      district: 'Cachar',
      state: 'assam',
      address: 'Ghungoor, Silchar, Cachar District, Assam 788014',
      totalCapacity: 500,
      occupied: 410,
      status: 'HIGH OCCUPANCY',
      safeRoute: 'Via Cachar Bypass High Ridge (Avoid River Embankment)',
      facilities: ['Trauma ICU Support', 'Emergency Surgery Unit', 'Safe Drinking Water', 'Boat Rescue Dock'],
      medicalOfficer: 'Dr. R. Nath',
      officerPhone: '+91 94351 98765',
      helpline: '03842-240222',
      lat: 24.7865,
      lng: 92.7932
    },
    {
      id: 'SHELTER-ML-01',
      name: 'Tura Multi-Purpose Community Evacuation Facility',
      city: 'Tura',
      district: 'West Garo Hills',
      state: 'meghalaya',
      address: 'Dakopgre Higher Ground, Tura, West Garo Hills, Meghalaya 794101',
      totalCapacity: 450,
      occupied: 140,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Tura-Dalu Road Ridge Route',
      facilities: ['SDRF First Responder Base', 'Emergency Sanitation Kits', 'Dry Food Stock (14 Days)'],
      medicalOfficer: 'Dr. P. Sangma',
      officerPhone: '+91 98620 44556',
      helpline: '1070 / 03651-223835',
      lat: 25.5141,
      lng: 90.2033
    },
    {
      id: 'SHELTER-AR-01',
      name: 'Naharlagun Stadium Emergency Highland Camp',
      city: 'Naharlagun / Itanagar',
      district: 'Papum Pare',
      state: 'arunachal',
      address: 'Model Village Ground, Naharlagun, Arunachal Pradesh 791110',
      totalCapacity: 600,
      occupied: 180,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via NH-415 Highland Bypass',
      facilities: ['Tomo Riba Mobile Hospital Unit', 'Satellite Comms Hub', 'Blankets & Thermal Gear'],
      medicalOfficer: 'Dr. T. Ronya',
      officerPhone: '+91 94360 88214',
      helpline: '0360-2244243',
      lat: 27.1066,
      lng: 93.6936
    },
    {
      id: 'SHELTER-SK-01',
      name: 'Paljor Safe Highland Evacuation Center',
      city: 'Gangtok',
      district: 'East Sikkim',
      state: 'sikkim',
      address: 'Paljor Stadium Indoor Arena, Gangtok, Sikkim 737101',
      totalCapacity: 400,
      occupied: 110,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Indira Bypass (Avoid Teesta Basin NH-10)',
      facilities: ['High Altitude Thermal Shelters', 'Oxygen Concentrators', 'Army Coordination Cell'],
      medicalOfficer: 'Dr. K. Bhutia',
      officerPhone: '+91 94340 33129',
      helpline: '1077 / 03592-202238',
      lat: 27.3314,
      lng: 88.6138
    },
    {
      id: 'SHELTER-MN-01',
      name: 'Khuman Lampak Disaster Assembly & Relief Complex',
      city: 'Imphal',
      district: 'Imphal East',
      state: 'manipur',
      address: 'Sports Complex, Imphal East, Manipur 795001',
      totalCapacity: 700,
      occupied: 320,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Dingku Road -> National Highway 102',
      facilities: ['Water Purification Plant', 'JNIMS Mobile Clinic', 'Secure Community Bunkers'],
      medicalOfficer: 'Dr. L. Singh',
      officerPhone: '+91 98622 99001',
      helpline: '0385-2451172',
      lat: 24.8170,
      lng: 93.9482
    },
    {
      id: 'SHELTER-TR-01',
      name: 'Pragna Bhavan Safe Relief Complex',
      city: 'Agartala',
      district: 'West Tripura',
      state: 'tripura',
      address: 'VIP Road, Kunjaban, Agartala, Tripura 799006',
      totalCapacity: 550,
      occupied: 90,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via VIP Road Highland Link',
      facilities: ['24/7 Medical Staff', 'Clean Water Reverse Osmosis', 'Child Welfare Unit'],
      medicalOfficer: 'Dr. S. Debbarma',
      officerPhone: '+91 94361 77200',
      helpline: '1070 / 0381-2412222',
      lat: 23.8560,
      lng: 91.2868
    },
    {
      id: 'SHELTER-MZ-01',
      name: 'Hawla Indoor Stadium Emergency Shelter',
      city: 'Aizawl',
      district: 'Aizawl',
      state: 'mizoram',
      address: 'Republic Veng, Aizawl, Mizoram 796001',
      totalCapacity: 350,
      occupied: 75,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Treasury Square Ridge Road',
      facilities: ['Thermal Bedding', 'Emergency Oxygen', 'Civil Defence Kitchen'],
      medicalOfficer: 'Dr. L. Sailo',
      officerPhone: '+91 98625 33110',
      helpline: '1077 / 0389-2322238',
      lat: 23.7271,
      lng: 92.7176
    }
  ];

  const evacuationCorridors = [
    {
      id: 'EC-01',
      corridor: 'Guwahati -> Nagaon Safe Transit',
      highway: 'NH-27',
      status: 'CLEAR',
      advisory: '4-lane divided highway fully open. Emergency fuel and repair stations active every 20km.',
      state: 'Assam',
      color: '#20C9BD'
    },
    {
      id: 'EC-02',
      corridor: 'Shillong -> Jowai Evacuation Sector',
      highway: 'NH-06',
      status: 'CAUTION',
      advisory: 'Single-lane escort convoy in place due to mudslide clearing near Umling. Heavy rains forecast.',
      state: 'Meghalaya',
      color: '#F59E0B'
    },
    {
      id: 'EC-03',
      corridor: 'Siliguri -> Gangtok Teesta Valley Corridor',
      highway: 'NH-10',
      status: 'BLOCKED',
      advisory: 'Severe river scour and rockfall at 29th Mile. Evacuees MUST use alternate detour via Lava & Kalimpong.',
      state: 'Sikkim',
      color: '#EF4444'
    },
    {
      id: 'EC-04',
      corridor: 'Itanagar -> Banderdewa Safe Exit',
      highway: 'NH-415',
      status: 'CLEAR',
      advisory: 'Passable for all civilian vehicles and emergency evacuation buses.',
      state: 'Arunachal Pradesh',
      color: '#20C9BD'
    }
  ];

  const filteredShelters = shelters.filter((s) => {
    const matchesState = selectedState === 'all' || s.state === selectedState;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.district.toLowerCase().includes(searchQuery.toLowerCase());

    if (statusFilter === 'AVAILABLE') {
      return matchesState && matchesSearch && (s.totalCapacity - s.occupied > 100);
    }
    if (statusFilter === 'MEDICAL') {
      return matchesState && matchesSearch && s.facilities.some(f => f.toLowerCase().includes('medical') || f.toLowerCase().includes('icu') || f.toLowerCase().includes('hospital'));
    }
    return matchesState && matchesSearch;
  });

  const toggleCheck = (key) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const packedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = Object.keys(checklist).length;
  const packedPct = Math.round((packedCount / totalCount) * 100);

  return (
    <div
      className="evacuation-container"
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
      {/* 1. TOP HERO BANNER */}
      <div
        style={{
          background: 'rgba(14, 38, 32, 0.78)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          borderRadius: '20px',
          padding: '22px 28px',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.45)',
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
              background: 'rgba(16, 185, 129, 0.25)',
              border: '1px solid rgba(16, 185, 129, 0.5)',
              color: '#75E5D2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Shield size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#75E5D2',
                  background: 'rgba(16, 185, 129, 0.2)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  letterSpacing: '0.06em'
                }}
              >
                CIVILIAN SAFETY NETWORK
              </span>
              <span style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                8 State Shelters • Real-Time Occupancy Live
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
              Emergency Evacuation Shelters & Safe Corridors
            </h1>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.8)', margin: '4px 0 0' }}>
              Authorized relief centers, verified bed capacity, on-site medical staff, and safe ingress routes.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('sos')}
          style={{
            background: 'linear-gradient(135deg, #EF4444, #DC2626)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '11px 20px',
            fontWeight: 800,
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.45)',
            transition: 'all 0.2s ease'
          }}
        >
          <Radio size={16} />
          <span>INSTANT SOS BEACON</span>
        </button>
      </div>

      {/* 2. GO-BAG SURVIVAL KIT & SAFE TRANSIT CORRIDORS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}
      >
        {/* Civilian Emergency Go-Bag Checklist Card */}
        <div
          style={{
            background: 'rgba(14, 38, 32, 0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: '18px',
            padding: '20px 24px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HeartPulse size={18} color="#FBBF24" />
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  Emergency Evacuation Go-Bag
                </h3>
              </div>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  color: '#FBBF24',
                  border: '1px solid rgba(245, 158, 11, 0.4)'
                }}
              >
                {packedCount}/{totalCount} PACKED ({packedPct}%)
              </span>
            </div>

            <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.75)', margin: '0 0 12px' }}>
              Essential survival items to pack in a waterproof bag before evacuating your home.
            </p>

            {/* Checklist items */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '8px'
              }}
            >
              {[
                { key: 'waterRations', label: 'Water (3L per person)' },
                { key: 'medicines', label: 'Prescription Medicines' },
                { key: 'documents', label: 'ID Proofs in Waterproof Pouch' },
                { key: 'torchBattery', label: 'Torch & Extra Batteries' },
                { key: 'warmClothes', label: 'Thermal Clothes & Blanket' },
                { key: 'firstAidKit', label: 'Antiseptic & Bandages' }
              ].map((item) => (
                <div
                  key={item.key}
                  onClick={() => toggleCheck(item.key)}
                  style={{
                    background: checklist[item.key] ? 'rgba(16, 185, 129, 0.2)' : 'rgba(0, 0, 0, 0.25)',
                    border: `1px solid ${checklist[item.key] ? '#20C9BD' : 'rgba(255, 255, 255, 0.1)'}`,
                    borderRadius: '10px',
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease'
                  }}
                >
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '5px',
                      background: checklist[item.key] ? '#20C9BD' : 'transparent',
                      border: `1.5px solid ${checklist[item.key] ? '#20C9BD' : 'rgba(255, 255, 255, 0.4)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {checklist[item.key] && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                  </div>
                  <span style={{ fontSize: '0.74rem', fontWeight: 600, color: checklist[item.key] ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div
            style={{
              width: '100%',
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '4px',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                width: `${packedPct}%`,
                height: '100%',
                background: packedPct === 100 ? '#20C9BD' : '#F59E0B',
                borderRadius: '4px',
                transition: 'width 0.4s ease'
              }}
            />
          </div>
        </div>

        {/* Civilian Safe Transit Corridors Status */}
        <div
          style={{
            background: 'rgba(14, 38, 32, 0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            borderRadius: '18px',
            padding: '20px 24px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Navigation size={18} color="#38BDF8" />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                Civilian Safe Transit Corridors
              </h3>
            </div>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.2)',
                color: '#38BDF8',
                border: '1px solid rgba(56, 189, 248, 0.4)'
              }}
            >
              TRAFFIC RADAR
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {evacuationCorridors.map((corridor) => (
              <div
                key={corridor.id}
                style={{
                  background: 'rgba(0, 0, 0, 0.24)',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF' }}>
                      {corridor.corridor}
                    </span>
                    <span style={{ fontSize: '0.65rem', color: '#38BDF8', fontWeight: 700 }}>
                      [{corridor.highway}]
                    </span>
                  </div>
                  <p style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.7)', margin: '2px 0 0', lineHeight: 1.35 }}>
                    {corridor.advisory}
                  </p>
                </div>

                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    padding: '3px 10px',
                    borderRadius: '10px',
                    background: `${corridor.color}25`,
                    color: corridor.color,
                    border: `1px solid ${corridor.color}66`,
                    flexShrink: 0
                  }}
                >
                  {corridor.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. SHELTER SEARCH & FILTER CONTROLS */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={20} color="#75E5D2" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
              Designated Emergency Shelters
            </h2>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.2)',
                color: '#75E5D2',
                border: '1px solid rgba(16, 185, 129, 0.4)'
              }}
            >
              {filteredShelters.length} Available
            </span>
          </div>

          {/* Quick Status Filter Pills */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {[
              { id: 'ALL', label: 'All Shelters' },
              { id: 'AVAILABLE', label: 'High Capacity (>100 beds)' },
              { id: 'MEDICAL', label: 'Medical Ward Ready' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                style={{
                  background: statusFilter === f.id ? 'rgba(52, 211, 153, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                  border: `1px solid ${statusFilter === f.id ? '#75E5D2' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '8px',
                  padding: '4px 10px',
                  color: statusFilter === f.id ? '#75E5D2' : 'rgba(255, 255, 255, 0.75)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* State Selector & Search Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap'
          }}
        >
          {/* Search Input */}
          <div
            style={{
              flex: 1,
              minWidth: '260px',
              position: 'relative'
            }}
          >
            <Search
              size={16}
              color="rgba(255, 255, 255, 0.5)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, district, or relief camp name..."
              style={{
                width: '100%',
                background: 'rgba(10, 28, 22, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '12px',
                padding: '10px 14px 10px 38px',
                color: '#FFFFFF',
                fontSize: '0.8rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* State Pills */}
          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
            <button
              onClick={() => {
                setSelectedState('all');
                setStateFilter('all');
              }}
              style={{
                background: selectedState === 'all' ? '#20C9BD' : 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 12px',
                color: '#FFFFFF',
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              All 8 States
            </button>
            {nerStates?.filter(s => s.id !== 'all').map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setSelectedState(st.id);
                  setStateFilter(st.id);
                }}
                style={{
                  background: selectedState === st.id ? '#20C9BD' : 'rgba(255, 255, 255, 0.08)',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  color: '#FFFFFF',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {st.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. SHELTER CARDS GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '20px'
        }}
      >
        {filteredShelters.map((shelter) => {
          const freeBeds = shelter.totalCapacity - shelter.occupied;
          const occPct = Math.round((shelter.occupied / shelter.totalCapacity) * 100);
          const isHighOcc = occPct > 80;

          return (
            <div
              key={shelter.id}
              style={{
                background: 'rgba(14, 38, 32, 0.72)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '18px',
                padding: '22px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                transition: 'all 0.22s ease'
              }}
            >
              <div>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '8px' }}>
                  <div>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 900,
                        color: '#75E5D2',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {shelter.district}, {shelter.state.toUpperCase()}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: '2px 0 0' }}>
                      {shelter.name}
                    </h3>
                  </div>

                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '10px',
                      background: isHighOcc ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: isHighOcc ? '#F59E0B' : '#20C9BD',
                      border: `1px solid ${isHighOcc ? '#F59E0B' : '#20C9BD'}55`,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {shelter.status}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.7)', marginBottom: '12px' }}>
                  <MapPin size={14} color="#75E5D2" />
                  <span>{shelter.address}</span>
                </div>

                {/* Real-Time Capacity Bar */}
                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.25)',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.75)' }}>
                      Bed Availability:
                    </span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFFFFF' }}>
                      <strong style={{ color: '#75E5D2' }}>{freeBeds} FREE</strong> / {shelter.totalCapacity} Total
                    </span>
                  </div>

                  <div
                    style={{
                      width: '100%',
                      height: '7px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${occPct}%`,
                        height: '100%',
                        background: isHighOcc ? '#F59E0B' : '#20C9BD',
                        borderRadius: '4px'
                      }}
                    />
                  </div>
                </div>

                {/* Safe Ingress Route Notice */}
                <div
                  style={{
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    borderRadius: '10px',
                    padding: '8px 12px',
                    fontSize: '0.72rem',
                    color: '#BAE6FD',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Navigation size={14} color="#38BDF8" style={{ flexShrink: 0 }} />
                  <span><strong>Safe Route:</strong> {shelter.safeRoute}</span>
                </div>

                {/* Facilities Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {shelter.facilities.map((fac) => (
                    <span
                      key={fac}
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: 'rgba(255, 255, 255, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      {fac}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <a
                  href={`tel:${shelter.officerPhone}`}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '10px',
                    padding: '9px 12px',
                    color: '#FFFFFF',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Phone size={14} color="#75E5D2" />
                  <span>Call Officer</span>
                </a>

                <button
                  onClick={() => {
                    setActiveTab('map');
                    setStateFilter(shelter.state);
                  }}
                  style={{
                    background: '#20C9BD',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '9px 12px',
                    color: '#FFFFFF',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <MapPin size={14} />
                  <span>View on Map</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
