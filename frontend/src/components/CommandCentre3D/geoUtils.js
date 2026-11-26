/**
 * geoUtils.js
 * High-precision geospatial coordinate mapping & elevation engine for India's Seven Sisters:
 * Assam, Arunachal Pradesh, Meghalaya, Manipur, Mizoram, Nagaland, and Tripura.
 * Strictly excludes Sikkim from primary regional 3D bounds per specification.
 */

export const CENTER_LNG = 93.555;
export const CENTER_LAT = 25.705;
export const SCALE = 12.0;

// Seven Sisters canonical keys
export const SEVEN_SISTERS = [
  'Arunachal Pradesh',
  'Assam',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Tripura'
];

/**
 * Projects WGS84 (lng, lat) to local 3D world space (x, z)
 */
export function projectGeo(lng, lat) {
  const rad = (25.7 * Math.PI) / 180;
  const x = (lng - CENTER_LNG) * Math.cos(rad) * SCALE;
  const z = -(lat - CENTER_LAT) * SCALE;
  return { x, z };
}

/**
 * Inverse projection: 3D world space (x, z) to WGS84 (lng, lat)
 */
export function unprojectGeo(x, z) {
  const rad = (25.7 * Math.PI) / 180;
  const lng = x / (Math.cos(rad) * SCALE) + CENTER_LNG;
  const lat = -z / SCALE + CENTER_LAT;
  return { lng, lat };
}

/**
 * Realistic digital elevation model for Northeast Indian topography:
 * - High Himalayan mountain range along northern Arunachal Pradesh border
 * - Flat Brahmaputra River alluvial plain cutting east-to-west across Assam
 * - Steep elevated tableland of Meghalaya (Shillong Plateau)
 * - Parallel north-south mountain folds of Naga Hills, Manipur & Mizo Hills
 * - Gentle undulating lowlands of Tripura
 */
export function getTerrainElevation(lng, lat) {
  // Northern Himalayan wall (Arunachal Pradesh border with Tibet / Himalayas)
  let elevation = 0.35;

  // 1. Arunachal Pradesh Northern Himalaya High Mountains (Lat 27.2 to 29.5)
  if (lat > 27.0) {
    const northFactor = Math.max(0, (lat - 27.0) / 2.4);
    // Mountain ridges with multi-frequency sinusoidal detail
    const ridgeNoise =
      Math.sin(lng * 3.8 + lat * 2.1) * 0.9 +
      Math.sin(lng * 7.5 - lat * 4.2) * 0.45 +
      Math.cos(lng * 12.0 + lat * 8.0) * 0.25;
    const baseHeight = Math.pow(northFactor, 1.4) * 5.2;
    elevation += Math.max(0, baseHeight + ridgeNoise * northFactor * 1.8);
  }

  // 2. Meghalaya Elevated Plateau (Lat 25.1 to 25.8, Lng 90.0 to 92.5)
  if (lat >= 25.0 && lat <= 25.9 && lng >= 90.0 && lng <= 92.6) {
    const dLat = 1 - Math.abs(lat - 25.45) / 0.45;
    const dLng = 1 - Math.abs(lng - 91.3) / 1.3;
    if (dLat > 0 && dLng > 0) {
      const platFactor = Math.sin(Math.max(0, dLat * Math.PI * 0.5)) * Math.sin(Math.max(0, dLng * Math.PI * 0.5));
      const microRelief = Math.sin(lng * 6.0) * Math.cos(lat * 6.0) * 0.35;
      elevation += platFactor * 2.2 + microRelief * platFactor;
    }
  }

  // 3. Nagaland & Manipur Ranges (Lat 24.3 to 27.0, Lng 93.4 to 95.3)
  if (lng >= 93.4 && lng <= 95.3 && lat >= 24.2 && lat <= 27.0) {
    const eastFactor = (lng - 93.4) / 1.9;
    // North-South trending ridges (characteristic of Indo-Burma ranges)
    const nsRidges = Math.sin(lng * 10.5) * 0.9 + Math.cos(lat * 3.2) * 0.5;
    elevation += Math.max(0, eastFactor * 2.0 + nsRidges * 0.85);
  }

  // 4. Mizoram Mountain Folds (Lat 21.9 to 24.4, Lng 92.2 to 93.6)
  if (lat >= 21.9 && lat <= 24.4 && lng >= 92.2 && lng <= 93.6) {
    const mizoRidges = Math.sin(lng * 12.0) * 0.85 + Math.sin(lat * 4.5) * 0.35;
    const factor = Math.max(0, (24.4 - lat) / 2.5);
    elevation += Math.max(0, 1.3 * factor + mizoRidges * 0.7);
  }

  // 5. Brahmaputra River Valley Carve-Out (Assam Plains: Lat ~26.0 to 27.4, Lng ~90.0 to 95.5)
  // Distance from the braided Brahmaputra river path
  const riverLat = 26.0 + 0.02 * Math.pow(lng - 90.0, 2) + 0.15 * (lng - 90.0);
  const distToRiver = Math.abs(lat - riverLat);
  if (lng >= 89.8 && lng <= 95.8 && distToRiver < 0.65) {
    const riverTrough = Math.cos((distToRiver / 0.65) * (Math.PI / 2));
    // Valley floor stays flat and gentle for the Brahmaputra plain
    elevation *= Math.max(0.18, 1 - riverTrough * 0.78);
  }

  // 6. Tripura Lowlands (Lat 23.0 to 24.5, Lng 91.1 to 92.4)
  if (lat >= 23.0 && lat <= 24.5 && lng >= 91.1 && lng <= 92.4) {
    elevation = Math.min(elevation, 0.75 + Math.sin(lng * 8.0) * 0.25);
  }

  return Math.max(0.12, elevation);
}

// Canonical state centroids & intelligence profiles for the Seven Sisters
export const SEVEN_SISTERS_DATA = {
  assam: {
    id: 'assam',
    name: 'Assam',
    fullName: 'State of Assam',
    capital: 'Dispur / Guwahati',
    centroid: [92.46, 26.15],
    color: '#20C9BD',
    glow: 'rgba(32, 201, 189, 0.7)',
    riskLevel: 'HIGH',
    riskScore: 78,
    activeIncidents: 6,
    affectedAreas: 14,
    reliefCamps: 4,
    roadPassability: '76%',
    weather: { temp: '26°C', condition: 'Light Rain', rain: '48 mm/h', wind: '14 km/h', humidity: '88%' },
    riverSurge: '+3.4m (Brahmaputra Warning)',
    keyCorridors: ['NH-27 East-West Lifeline', 'NH-15 North Bank Corridor'],
    description: 'Brahmaputra and Barak river basins under active flood surge monitoring. Heavy runoff reported in Dhemaji and Cachar.'
  },
  arunachal: {
    id: 'arunachal',
    name: 'Arunachal Pradesh',
    fullName: 'State of Arunachal Pradesh',
    capital: 'Itanagar',
    centroid: [94.50, 28.10],
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.7)',
    riskLevel: 'MODERATE',
    riskScore: 56,
    activeIncidents: 2,
    affectedAreas: 5,
    reliefCamps: 1,
    roadPassability: '84%',
    weather: { temp: '19°C', condition: 'Dense Fog & Showers', rain: '32 mm/h', wind: '18 km/h', humidity: '92%' },
    riverSurge: '+1.8m (Siang Basin)',
    keyCorridors: ['NH-13 Trans-Arunachal Highway', 'NH-515 Pasighat Axis'],
    description: 'High Himalayan slopes experience intermittent debris slides. Siang and Subansiri river headwaters surging.'
  },
  meghalaya: {
    id: 'meghalaya',
    name: 'Meghalaya',
    fullName: 'State of Meghalaya',
    capital: 'Shillong',
    centroid: [91.35, 25.50],
    color: '#75E5D2',
    glow: 'rgba(117, 229, 210, 0.7)',
    riskLevel: 'MODERATE',
    riskScore: 62,
    activeIncidents: 1,
    affectedAreas: 3,
    reliefCamps: 1,
    roadPassability: '88%',
    weather: { temp: '21°C', condition: 'Heavy Rainfall', rain: '64 mm/h', wind: '22 km/h', humidity: '96%' },
    riverSurge: '+1.2m (Umiam Surcharge)',
    keyCorridors: ['NH-6 Guwahati-Shillong-Silchar Axis'],
    description: 'Intense orographic precipitation across the Southern Khasi-Jaintia escarpment. Escarpment drainage stable.'
  },
  nagaland: {
    id: 'nagaland',
    name: 'Nagaland',
    fullName: 'State of Nagaland',
    capital: 'Kohima',
    centroid: [94.38, 26.05],
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.7)',
    riskLevel: 'HIGH',
    riskScore: 72,
    activeIncidents: 2,
    affectedAreas: 4,
    reliefCamps: 1,
    roadPassability: '68%',
    weather: { temp: '22°C', condition: 'Overcast & Drizzle', rain: '24 mm/h', wind: '11 km/h', humidity: '84%' },
    riverSurge: '+0.8m (Doyang Basin)',
    keyCorridors: ['NH-2 Kohima-Dimapur Bypass', 'NH-29 Lifeline'],
    description: 'Critical mudslide risk on the Dimapur-Kohima ghat section. Rapid clearance teams deployed.'
  },
  manipur: {
    id: 'manipur',
    name: 'Manipur',
    fullName: 'State of Manipur',
    capital: 'Imphal',
    centroid: [93.90, 24.80],
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.7)',
    riskLevel: 'HIGH',
    riskScore: 75,
    activeIncidents: 1,
    affectedAreas: 3,
    reliefCamps: 1,
    roadPassability: '62%',
    weather: { temp: '23°C', condition: 'Scattered Storms', rain: '28 mm/h', wind: '12 km/h', humidity: '82%' },
    riverSurge: '+2.1m (Imphal River Watch)',
    keyCorridors: ['NH-2 Imphal-Mao Lifeline', 'NH-37 Jiribam-Imphal Highway'],
    description: 'Flash inundation in low-lying Imphal Valley basins. Mao Gate corridor under managed convoys.'
  },
  mizoram: {
    id: 'mizoram',
    name: 'Mizoram',
    fullName: 'State of Mizoram',
    capital: 'Aizawl',
    centroid: [92.70, 23.30],
    color: '#06B6D4',
    glow: 'rgba(6, 182, 212, 0.7)',
    riskLevel: 'LOW',
    riskScore: 34,
    activeIncidents: 0,
    affectedAreas: 1,
    reliefCamps: 0,
    roadPassability: '94%',
    weather: { temp: '24°C', condition: 'Partly Cloudy', rain: '12 mm/h', wind: '9 km/h', humidity: '76%' },
    riverSurge: '+0.4m (Tlawng Baseline)',
    keyCorridors: ['NH-54 Silchar-Aizawl Axis', 'NH-102B Tuivawl Bridge'],
    description: 'Mizo hill corridors operational. Regular transit proceeding without impediment.'
  },
  tripura: {
    id: 'tripura',
    name: 'Tripura',
    fullName: 'State of Tripura',
    capital: 'Agartala',
    centroid: [91.73, 23.75],
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.7)',
    riskLevel: 'LOW',
    riskScore: 38,
    activeIncidents: 1,
    affectedAreas: 2,
    reliefCamps: 0,
    roadPassability: '91%',
    weather: { temp: '27°C', condition: 'Passing Showers', rain: '18 mm/h', wind: '10 km/h', humidity: '80%' },
    riverSurge: '+0.7m (Howrah River Buffer)',
    keyCorridors: ['NH-8 Assam-Agartala Lifeline'],
    description: 'Southern river buffers nominal. Agartala corridor traffic running on schedule.'
  }
};

// Canonical 3D Emergency Incident Markers matching reference image & live operations
export const COMMAND_INCIDENTS = [
  {
    id: 'INC-DHEMAJI-01',
    type: 'flood',
    title: 'Flood Alert',
    location: 'Dhemaji District',
    state: 'assam',
    stateName: 'Assam',
    severity: 'High',
    severityColor: '#EF4444',
    lng: 94.58,
    lat: 27.48,
    affectedPopulation: '≈ 18,400',
    impact: 'Inundation, road disruption',
    resourcesDeployed: 'NDRF (1), SDRF (2), Boats (6)',
    timestamp: '14 mins ago',
    details: 'Brahmaputra tributary Jiadhal river breach causing inundation in Dhemaji revenue circle. Relief shelters activated.'
  },
  {
    id: 'INC-DIMA-HASAO-02',
    type: 'landslide',
    title: 'Landslide Blockage',
    location: 'Dima Hasao (NH-27)',
    state: 'assam',
    stateName: 'Assam',
    severity: 'Critical',
    severityColor: '#EF4444',
    lng: 93.02,
    lat: 25.18,
    affectedPopulation: '≈ 4,200',
    impact: 'East-West Corridor Cutoff',
    resourcesDeployed: 'BRO Bulldozers (4), PWD Quick Teams',
    timestamp: '32 mins ago',
    details: 'Massive mudslide along Haflong-Silchar ghat corridor. Heavy earthmoving equipment actively clearing debris.'
  },
  {
    id: 'INC-MAO-GATE-03',
    type: 'blockage',
    title: 'Highway Disruption',
    location: 'Mao Gate Axis (NH-2)',
    state: 'nagaland',
    stateName: 'Nagaland / Manipur',
    severity: 'High',
    severityColor: '#F59E0B',
    lng: 94.15,
    lat: 25.43,
    affectedPopulation: '≈ 8,900',
    impact: 'Trade Lifeline Restricted',
    resourcesDeployed: 'Highway Police Patrols, SDRF Convoy Escort',
    timestamp: '1 hr ago',
    details: 'Shoulder subsidence near interstate border. Single-lane alternating convoy transit active.'
  },
  {
    id: 'INC-SILCHAR-04',
    type: 'river',
    title: 'Barak River Surge',
    location: 'Silchar Bypass',
    state: 'assam',
    stateName: 'Assam',
    severity: 'Moderate',
    severityColor: '#06B6D4',
    lng: 92.80,
    lat: 24.82,
    affectedPopulation: '≈ 12,100',
    impact: 'Flash Surcharge in Lowlands',
    resourcesDeployed: 'Water Resources Dept, Flood Pumps (8)',
    timestamp: '2 hrs ago',
    details: 'Barak river gauge standing 1.2m above danger level at Annapurna Ghat. Embankment patrol reinforced.'
  },
  {
    id: 'INC-SIANG-05',
    type: 'rainfall',
    title: 'Extreme Rain Warning',
    location: 'Pasighat, East Siang',
    state: 'arunachal',
    stateName: 'Arunachal Pradesh',
    severity: 'Moderate',
    severityColor: '#38BDF8',
    lng: 95.33,
    lat: 28.06,
    affectedPopulation: '≈ 3,600',
    impact: 'Flash Runoff Alert',
    resourcesDeployed: 'Disaster Cell Alert, Siren Relays',
    timestamp: '3 hrs ago',
    details: 'Continuous cloudburst in upper catchment. Downstream alert issued for Assam-Arunachal boundary.'
  }
];
