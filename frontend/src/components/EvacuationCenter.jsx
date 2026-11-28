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
  const { nerStates, stateFilter, setStateFilter, setActiveTab, goBagChecklist, toggleGoBagItem } = useApp();
  const [selectedState, setSelectedState] = useState(stateFilter || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL, AVAILABLE, MEDICAL

  // Interactive Civilian Go-Bag Survival Packing Checklist (Synchronized with Citizen Home)
  const checklist = goBagChecklist || {
    waterRations: true,
    medicines: true,
    documents: true,
    torchBattery: true,
    warmClothes: false,
    firstAidKit: false
  };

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
      name: 'Silchar District Indoor Stadium Relief Camp',
      city: 'Silchar',
      district: 'Cachar',
      state: 'assam',
      address: 'Near Circuit House, Tarapur, Silchar, Assam 788001',
      totalCapacity: 500,
      occupied: 380,
      status: 'HIGH OCCUPANCY (76%)',
      safeRoute: 'Via Badarpur-Silchar Highway NH-37',
      facilities: ['Emergency Clinic', 'Food Supply Depot', 'Boat Evacuation Point'],
      medicalOfficer: 'Dr. S. Roy',
      officerPhone: '+91 94351 98765',
      helpline: '1077 / 03842-245860',
      lat: 24.8333,
      lng: 92.7789
    },
    {
      id: 'SHELTER-AS-03',
      name: 'Kaziranga High Ground Wildlife & Community Refuge',
      city: 'Bokakhat',
      district: 'Golaghat',
      state: 'assam',
      address: 'Bokakhat Stadium Grounds, Golaghat, Assam 785612',
      totalCapacity: 400,
      occupied: 95,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via NH-715 (Elevated Highway Speed Regulated)',
      facilities: ['Veterinary Unit', 'Mobile Medical Van', 'Satellite Comms'],
      medicalOfficer: 'Dr. P. Hazarika',
      officerPhone: '+91 94352 45678',
      helpline: '1077 / 03776-268007',
      lat: 26.6022,
      lng: 93.5932
    },
    {
      id: 'SHELTER-AR-01',
      name: 'Itanagar Golden Jubilee Banquet Hall Relief Hub',
      city: 'Itanagar',
      district: 'Papum Pare',
      state: 'arunachal',
      address: 'VIP Road, Bank Tinali, Itanagar, Arunachal Pradesh 791111',
      totalCapacity: 350,
      occupied: 85,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via NH-415 Hollongi Expressway',
      facilities: ['Heating Units', 'Helipad Access', 'Trauma First Aid', 'Oxygen Bank'],
      medicalOfficer: 'Dr. T. Riba',
      officerPhone: '+91 94360 23456',
      helpline: '1077 / 0360-2212339',
      lat: 27.0844,
      lng: 93.6053
    },
    {
      id: 'SHELTER-AR-02',
      name: 'Pasighat Outdoor Stadium Emergency Camp',
      city: 'Pasighat',
      district: 'East Siang',
      state: 'arunachal',
      address: 'Main Town Center, Pasighat, Arunachal Pradesh 791102',
      totalCapacity: 300,
      occupied: 40,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Bogibeel Bridge -> Pasighat Highway NH-515',
      facilities: ['Riverine Flood Monitoring', 'Purified Water Storage', 'NDRF Post'],
      medicalOfficer: 'Dr. K. Perme',
      officerPhone: '+91 94360 78901',
      helpline: '1077 / 0368-2222234',
      lat: 28.0667,
      lng: 95.3333
    },
    {
      id: 'SHELTER-ME-01',
      name: 'JN Sports Complex Polo Ground Evacuation Camp',
      city: 'Shillong',
      district: 'East Khasi Hills',
      state: 'meghalaya',
      address: 'Polo Ground Road, Shillong, Meghalaya 793001',
      totalCapacity: 600,
      occupied: 110,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Guwahati-Shillong Expressway NH-06',
      facilities: ['Thermal Blankets', '24/7 Civil Hospital Liaison', 'Power Gensets'],
      medicalOfficer: 'Dr. M. Nongrum',
      officerPhone: '+91 94361 34567',
      helpline: '1077 / 0364-2225289',
      lat: 25.5788,
      lng: 91.8933
    },
    {
      id: 'SHELTER-MN-01',
      name: 'Khuman Lampak Main Stadium Evacuation Center',
      city: 'Imphal',
      district: 'Imphal East',
      state: 'manipur',
      address: 'Khuman Lampak Sports Complex, Imphal, Manipur 795001',
      totalCapacity: 700,
      occupied: 310,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Imphal-Dimapur NH-02 (Convoys escorted)',
      facilities: ['Armed Security Guard', 'Mobile Medical Unit', 'Baby Food Depot'],
      medicalOfficer: 'Dr. L. Singh',
      officerPhone: '+91 94360 45678',
      helpline: '1077 / 0385-2458100',
      lat: 24.8170,
      lng: 93.9368
    },
    {
      id: 'SHELTER-TR-01',
      name: 'Badharghat Stadium Relief Shelter',
      city: 'Agartala',
      district: 'West Tripura',
      state: 'tripura',
      address: 'Badharghat, Bypass Road, Agartala, Tripura 799003',
      totalCapacity: 450,
      occupied: 90,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Agartala Airport Bypass -> NH-08',
      facilities: ['Flood Pump Operations', 'Clean Water Tankers', 'Medical Camp'],
      medicalOfficer: 'Dr. D. Debbarma',
      officerPhone: '+91 94361 56789',
      helpline: '1077 / 0381-2323355',
      lat: 23.8315,
      lng: 91.2868
    },
    {
      id: 'SHELTER-MZ-01',
      name: 'Aizawl AR Ground Emergency Transit Shelter',
      city: 'Aizawl',
      district: 'Aizawl',
      state: 'mizoram',
      address: 'Lammual AR Ground, Khatla, Aizawl, Mizoram 796001',
      totalCapacity: 350,
      occupied: 60,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Silchar-Aizawl NH-306 (Landslide patrols active)',
      facilities: ['Landslide Response Team', 'Ration Packs', 'Satellite Phone Link'],
      medicalOfficer: 'Dr. R. Lalrinawma',
      officerPhone: '+91 94361 67890',
      helpline: '1077 / 0389-2325333',
      lat: 23.7271,
      lng: 92.7176
    },
    {
      id: 'SHELTER-NL-01',
      name: 'Kohima Local Ground Indira Stadium Shelter',
      city: 'Kohima',
      district: 'Kohima',
      state: 'nagaland',
      address: 'Khuochiezie, Local Ground, Kohima, Nagaland 797001',
      totalCapacity: 400,
      occupied: 130,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Dimapur-Kohima 4-Lane NH-29',
      facilities: ['Heating Stations', 'Heavy Earthmovers Standby', 'Medical ICU Unit'],
      medicalOfficer: 'Dr. K. Angami',
      officerPhone: '+91 94360 89012',
      helpline: '1077 / 0370-2290028',
      lat: 25.6751,
      lng: 94.1086
    },
    {
      id: 'SHELTER-SK-01',
      name: 'Paljor Stadium Emergency Civilian Refuge',
      city: 'Gangtok',
      district: 'East Sikkim',
      state: 'sikkim',
      address: 'Paljor Stadium Road, Gangtok, Sikkim 737101',
      totalCapacity: 500,
      occupied: 140,
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Siliguri-Gangtok NH-10 (Controlled Traffic)',
      facilities: ['GLOF Early Warning Display', 'Army Medical Team', 'Thermal Sleeping Bags'],
      medicalOfficer: 'Dr. P. Bhutia',
      officerPhone: '+91 94340 12345',
      helpline: '1077 / 03592-202664',
      lat: 27.3389,
      lng: 88.6065
    }
  ];

  const evacuationCorridors = [
    {
      id: 'CORR-01',
      corridor: 'Guwahati - Shillong Safe Transit',
      highway: 'NH-06',
      status: 'CLEAR & MONITORED',
      color: '#287A45',
      advisory: '4-lane expressway dry and fully navigable. Police escorts active at Byrnihat.'
    },
    {
      id: 'CORR-02',
      corridor: 'Jorhat - Kaziranga - Nagaon Corridor',
      highway: 'NH-715',
      status: 'CAUTION - ANIMAL CROSSING',
      color: '#D97706',
      advisory: 'Speed restricted to 40 km/h due to flood-driven animal movement. Road surface clear.'
    },
    {
      id: 'CORR-03',
      corridor: 'Dimapur - Kohima Express Link',
      highway: 'NH-29',
      status: 'CLEAR',
      color: '#287A45',
      advisory: 'Single-lane managed at Pakala Pahar debris clearing site. Travel before 19:00 IST advised.'
    },
    {
      id: 'CORR-04',
      corridor: 'Siliguri - Sevoke - Gangtok Route',
      highway: 'NH-10',
      status: 'ESCORT ONLY',
      color: '#D97706',
      advisory: 'Periodic rock-clearing near 29th Mile. Convoy movement operates in batches of 40 vehicles.'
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
    if (toggleGoBagItem) {
      toggleGoBagItem(key);
    }
  };

  const packedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = Object.keys(checklist).length;
  const packedPct = Math.round((packedCount / totalCount) * 100);

  return (
    <div
      className="evacuation-container"
      style={{
        padding: '24px 28px 48px',
        maxWidth: '1360px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: 'transparent',
        color: '#F7F8F2'
      }}
    >
      {/* 1. TOP HERO BANNER */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)'
        }}
      >
        <div
          className="neris-card"
          style={{
            background: '#F7F8F2',
            borderRadius: '16px',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            padding: '24px 28px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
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
                borderRadius: '12px',
                background: '#EAF1E8',
                border: '1px solid rgba(8, 43, 41, 0.12)',
                color: '#287A45',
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
                    fontWeight: 800,
                    color: '#082B29',
                    background: '#D6FB00',
                    border: '1px solid rgba(8, 43, 41, 0.15)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    letterSpacing: '0.06em'
                  }}
                >
                  CIVILIAN SAFETY NETWORK
                </span>
                <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
                  8 State Shelters • Real-Time Occupancy Live
                </span>
              </div>
              <h1
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 900,
                  color: '#082B29',
                  margin: 0,
                  letterSpacing: '-0.02em'
                }}
              >
                Emergency Evacuation Shelters & Safe Corridors
              </h1>
              <p style={{ fontSize: '0.84rem', color: '#718477', margin: '4px 0 0' }}>
                Authorized relief centers, verified bed capacity, on-site medical staff, and safe ingress routes.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('sos')}
            style={{
              background: '#DC2626',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '11px 20px',
              fontWeight: 800,
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
              transition: 'all 0.2s ease'
            }}
          >
            <Radio size={16} />
            <span>INSTANT SOS BEACON</span>
          </button>
        </div>
      </section>

      {/* 2. GO-BAG SURVIVAL KIT & SAFE TRANSIT CORRIDORS */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '20px'
          }}
        >
          {/* Civilian Emergency Go-Bag Checklist Card */}
          <div
            className="neris-card"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '22px 24px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HeartPulse size={18} color="#287A45" />
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
                    Emergency Evacuation Go-Bag
                  </h3>
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: '10px',
                    background: packedPct === 100 ? '#287A45' : '#FEF3C7',
                    color: packedPct === 100 ? '#FFFFFF' : '#92400E',
                    border: `1px solid ${packedPct === 100 ? '#287A45' : '#FCD34D'}`
                  }}
                >
                  {packedCount}/{totalCount} PACKED ({packedPct}%)
                </span>
              </div>

              <p style={{ fontSize: '0.80rem', color: '#718477', margin: '0 0 12px' }}>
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
                      background: checklist[item.key] ? '#EAF1E8' : '#FFFFFF',
                      border: checklist[item.key] ? '1px solid #287A45' : '1px solid rgba(8, 43, 41, 0.08)',
                      borderRadius: '10px',
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '5px',
                        background: checklist[item.key] ? '#287A45' : '#FFFFFF',
                        border: `1.5px solid ${checklist[item.key] ? '#287A45' : 'rgba(8, 43, 41, 0.3)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {checklist[item.key] && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                    </div>
                    <span style={{ fontSize: '0.74rem', fontWeight: 600, color: checklist[item.key] ? '#082B29' : '#718477' }}>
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
                background: '#EAF1E8',
                borderRadius: '4px',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${packedPct}%`,
                  height: '100%',
                  background: packedPct === 100 ? '#287A45' : '#D97706',
                  borderRadius: '4px',
                  transition: 'width 0.4s ease'
                }}
              />
            </div>
          </div>

          {/* Civilian Safe Transit Corridors Status */}
          <div
            className="neris-card"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '22px 24px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Navigation size={18} color="#287A45" />
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
                  Civilian Safe Transit Corridors
                </h3>
              </div>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: '#EAF1E8',
                  color: '#287A45',
                  border: '1px solid rgba(40, 122, 69, 0.25)'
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
                    background: '#FFFFFF',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(8, 43, 41, 0.08)',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#082B29' }}>
                        {corridor.corridor}
                      </span>
                      <span style={{ fontSize: '0.68rem', color: '#287A45', fontWeight: 700 }}>
                        [{corridor.highway}]
                      </span>
                    </div>
                    <p style={{ fontSize: '0.74rem', color: '#718477', margin: '2px 0 0', lineHeight: 1.35 }}>
                      {corridor.advisory}
                    </p>
                  </div>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '10px',
                      background: `${corridor.color}15`,
                      color: corridor.color,
                      border: `1px solid ${corridor.color}40`,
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
      </section>

      {/* 3. SHELTER SEARCH & FILTER CONTROLS */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }}
      >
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
              <Home size={20} color="#287A45" />
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
                Designated Emergency Shelters
              </h2>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: '#EAF1E8',
                  color: '#287A45',
                  border: '1px solid rgba(40, 122, 69, 0.25)'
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
              ].map((f) => {
                const isActive = statusFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setStatusFilter(f.id)}
                    style={{
                      background: isActive ? '#082B29' : '#FFFFFF',
                      border: `1px solid ${isActive ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                      borderRadius: '8px',
                      padding: '6px 12px',
                      color: isActive ? '#D6FB00' : '#718477',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {f.label}
                  </button>
                );
              })}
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
                color="#718477"
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, district, or relief camp name..."
                style={{
                  width: '100%',
                  background: '#FFFFFF',
                  border: '1px solid rgba(8, 43, 41, 0.15)',
                  borderRadius: '12px',
                  padding: '10px 14px 10px 38px',
                  color: '#082B29',
                  fontSize: '0.84rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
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
                  background: selectedState === 'all' ? '#082B29' : '#FFFFFF',
                  border: `1px solid ${selectedState === 'all' ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                  borderRadius: '8px',
                  padding: '6px 12px',
                  color: selectedState === 'all' ? '#D6FB00' : '#718477',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                }}
              >
                All 8 States
              </button>
              {nerStates?.filter(s => s.id !== 'all').map((st) => {
                const isActive = selectedState === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      setSelectedState(st.id);
                      setStateFilter(st.id);
                    }}
                    style={{
                      background: isActive ? '#082B29' : '#FFFFFF',
                      border: `1px solid ${isActive ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                      borderRadius: '8px',
                      padding: '6px 12px',
                      color: isActive ? '#D6FB00' : '#718477',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                    }}
                  >
                    {st.name}
                  </button>
                );
              })}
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
                className="neris-card neris-card-interactive"
                style={{
                  background: '#F7F8F2',
                  borderRadius: '16px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  padding: '22px',
                  boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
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
                          fontSize: '0.66rem',
                          fontWeight: 800,
                          color: '#718477',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}
                      >
                        {shelter.district}, {shelter.state.toUpperCase()}
                      </span>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#082B29', margin: '2px 0 0' }}>
                        {shelter.name}
                      </h3>
                    </div>

                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: '8px',
                        background: isHighOcc ? '#FEF3C7' : '#DCFCE7',
                        color: isHighOcc ? '#92400E' : '#166534',
                        border: `1px solid ${isHighOcc ? '#FCD34D' : '#86EFAC'}`,
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {shelter.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#718477', marginBottom: '12px' }}>
                    <MapPin size={14} color="#287A45" />
                    <span>{shelter.address}</span>
                  </div>

                  {/* Real-Time Capacity Bar */}
                  <div
                    style={{
                      background: '#FFFFFF',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(8, 43, 41, 0.08)',
                      boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                      marginBottom: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.72rem', color: '#718477', fontWeight: 600 }}>
                        Bed Availability:
                      </span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#082B29' }}>
                        <strong style={{ color: '#287A45' }}>{freeBeds} FREE</strong> / {shelter.totalCapacity} Total
                      </span>
                    </div>

                    <div
                      style={{
                        width: '100%',
                        height: '7px',
                        background: '#EAF1E8',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          width: `${occPct}%`,
                          height: '100%',
                          background: isHighOcc ? '#D97706' : '#287A45',
                          borderRadius: '4px'
                        }}
                      />
                    </div>
                  </div>

                  {/* Safe Ingress Route Notice */}
                  <div
                    style={{
                      background: '#EFF6FF',
                      border: '1px solid rgba(59, 130, 246, 0.25)',
                      borderRadius: '10px',
                      padding: '8px 12px',
                      fontSize: '0.74rem',
                      color: '#1E40AF',
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <Navigation size={14} color="#2563EB" style={{ flexShrink: 0 }} />
                    <span><strong>Safe Route:</strong> {shelter.safeRoute}</span>
                  </div>

                  {/* Facilities Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {shelter.facilities.map((fac) => (
                      <span
                        key={fac}
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: '#FFFFFF',
                          color: '#082B29',
                          border: '1px solid rgba(8, 43, 41, 0.10)',
                          boxShadow: '0 1px 3px rgba(8, 43, 41, 0.03)'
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
                    borderTop: '1px solid rgba(8, 43, 41, 0.10)'
                  }}
                >
                  <a
                    href={`tel:${shelter.officerPhone}`}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 43, 41, 0.15)',
                      borderRadius: '10px',
                      padding: '9px 12px',
                      color: '#082B29',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                    }}
                  >
                    <Phone size={14} color="#287A45" />
                    <span>Call Officer</span>
                  </a>

                  <button
                    onClick={() => {
                      setActiveTab('map');
                      setStateFilter(shelter.state);
                    }}
                    className="soft-button neris-btn-primary"
                    style={{
                      background: '#287A45',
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
                      gap: '6px',
                      boxShadow: '0 2px 8px rgba(40, 122, 69, 0.25)'
                    }}
                  >
                    <MapPin size={14} color="#D6FB00" />
                    <span>View on Map</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
