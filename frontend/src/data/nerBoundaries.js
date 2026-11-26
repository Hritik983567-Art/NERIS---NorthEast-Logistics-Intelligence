/**
 * nerBoundaries.js
 * Accurate geographic boundary polygons and centroids for the 8 North-Eastern Sister States:
 * Assam, Arunachal Pradesh, Meghalaya, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.
 */

export const nerStateBoundaries = [
  {
    id: 'assam',
    name: 'Assam',
    capital: 'Dispur / Guwahati',
    color: '#20C9BD',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    centroid: [26.2006, 92.9376],
    advisory: 'Flood Watch (Brahmaputra & Barak Basins)',
    // Coordinated polygon enclosing Brahmaputra valley, Karbi Anglong, and Barak valley
    coordinates: [
      [26.15, 89.85], // Dhubri / West Bengal border
      [26.45, 90.15],
      [26.75, 90.45], // Kokrajhar / Bhutan border
      [26.85, 91.00], // Manas National Park
      [26.90, 91.80], // Baksa / Udalguri
      [27.00, 92.80], // Sonitpur / Tezpur north
      [27.25, 93.65], // Biswanath
      [27.50, 94.40], // North Lakhimpur
      [27.75, 95.10], // Dhemaji
      [27.95, 95.70], // Sadiya / Easternmost Brahmaputra
      [27.70, 95.95], // Tinsukia / Dibru-Saikhowa
      [27.25, 95.40], // Dibrugarh / Charaideo
      [26.80, 94.60], // Sivasagar / Jorhat
      [26.50, 93.80], // Golaghat
      [26.00, 93.30], // Karbi Anglong (Diphu)
      [25.50, 93.10], // Dima Hasao (Haflong)
      [24.95, 93.15], // Cachar / Barak Valley entrance
      [24.60, 93.00], // Silchar southern border
      [24.50, 92.40], // Karimganj / Hailakandi
      [24.85, 92.35], // Badarpur
      [25.30, 92.75], // Dima Hasao west
      [25.80, 92.50], // Hojai / Nagaon
      [26.10, 91.80], // Kamrup Metropolitan / Guwahati
      [26.05, 91.20], // Goalpara
      [25.95, 90.30], // South of Dhubri / Meghalaya border
      [26.15, 89.85]  // Close polygon
    ]
  },
  {
    id: 'arunachal',
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    color: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    centroid: [28.2180, 94.7278],
    advisory: 'Landslide Caution (NH-13 Sela Pass)',
    // Northern Himalayan crescent
    coordinates: [
      [27.45, 91.85], // Tawang / Bhutan border
      [27.90, 92.10], // Bum La Pass
      [28.00, 92.75], // West Kameng north
      [28.25, 93.50], // Kurung Kumey
      [28.75, 94.20], // Upper Subansiri
      [29.10, 95.00], // Upper Siang / Tuting
      [28.95, 96.00], // Dibang Valley
      [28.40, 97.00], // Anjaw (Kibithu / Easternmost India)
      [27.80, 96.60], // Lohit / Tezu
      [27.30, 95.90], // Changlang / Tirap foothills
      [27.00, 95.50], // Longding
      [27.20, 95.10], // Assam border contact
      [27.60, 94.50], // Lower Siang border
      [27.20, 93.70], // Papum Pare / Itanagar
      [27.10, 93.00], // Pakke Kessang
      [27.15, 92.20], // West Kameng (Bhalukpong)
      [27.45, 91.85]  // Close polygon
    ]
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    capital: 'Shillong',
    color: '#818CF8',
    glowColor: 'rgba(129, 140, 248, 0.4)',
    centroid: [25.5788, 91.3933],
    advisory: 'Heavy Downpour Alert (Cherrapunji & Mawsynram)',
    // Garo, Khasi, and Jaintia Hills
    coordinates: [
      [25.95, 89.90], // West Garo Hills (Tikrikilla)
      [25.85, 90.60], // North Garo Hills (Resubelpara)
      [25.95, 91.40], // West Khasi Hills (Nongstoin north)
      [26.00, 91.85], // Ri-Bhoi (Nongpoh / Guwahati contact)
      [25.75, 92.50], // West Jaintia Hills north
      [25.40, 92.75], // East Jaintia Hills (Khliehriat)
      [25.10, 92.40], // Dawki / Bangladesh southern border
      [25.20, 91.70], // Cherrapunji / Shella
      [25.15, 91.20], // South West Khasi Hills (Mawkyrwat)
      [25.20, 90.60], // South Garo Hills (Baghmara)
      [25.45, 90.00], // Dalu / Tura south
      [25.80, 89.85], // Phulbari
      [25.95, 89.90]  // Close polygon
    ]
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    capital: 'Kohima',
    color: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    centroid: [26.1584, 94.5624],
    advisory: 'Mao Gate Landslide Clearance Underway',
    // Northeast mountain ridge bordering Myanmar
    coordinates: [
      [26.90, 95.10], // Mon district north
      [26.70, 95.30], // Myanmar border crest
      [26.10, 95.00], // Tuensang / Kiphire
      [25.50, 94.50], // Phek / Southern Myanmar ridge
      [25.40, 94.15], // Mao Gate / Manipur border
      [25.60, 93.80], // Kohima / Peren west
      [25.90, 93.70], // Dimapur / Assam border
      [26.30, 94.20], // Wokha
      [26.60, 94.50], // Mokokchung
      [26.85, 94.80], // Longleng
      [26.90, 95.10]  // Close polygon
    ]
  },
  {
    id: 'manipur',
    name: 'Manipur',
    capital: 'Imphal',
    color: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    centroid: [24.6637, 93.9063],
    advisory: 'NH-37 & NH-2 Corridor Highway Watch',
    // Imphal valley and surrounding hill ranges
    coordinates: [
      [25.45, 94.15], // Mao Gate contact
      [25.55, 94.50], // Senapati / Ukhrul north
      [25.00, 94.60], // Ukhrul east (Myanmar border)
      [24.30, 94.35], // Moreh / Indo-Myanmar trade gate
      [23.90, 93.90], // Chandel south
      [24.00, 93.30], // Churachandpur south
      [24.50, 93.10], // Pherzawl / Mizoram border
      [24.80, 93.20], // Tamenglong / Jiribam (Assam border)
      [25.20, 93.50], // Tamenglong north
      [25.45, 94.15]  // Close polygon
    ]
  },
  {
    id: 'mizoram',
    name: 'Mizoram',
    capital: 'Aizawl',
    color: '#14B8A6',
    glowColor: 'rgba(20, 184, 166, 0.4)',
    centroid: [23.1645, 92.9376],
    advisory: 'Normal Operational Status (Light Rain)',
    // Southern wedge bordering Bangladesh and Myanmar
    coordinates: [
      [24.35, 92.75], // Vairengte (Assam gateway)
      [24.20, 93.10], // Kolasib east
      [23.85, 93.30], // Champhai north
      [23.35, 93.45], // Zokhawthar / Myanmar border
      [22.40, 93.20], // Saiha / Lawngtlai south
      [21.90, 92.90], // Southernmost tip of Mizoram
      [22.20, 92.60], // Lawngtlai west (Bangladesh border)
      [22.80, 92.50], // Lunglei west
      [23.40, 92.40], // Mamit west / Tripura contact
      [24.10, 92.55], // Kolasib west
      [24.35, 92.75]  // Close polygon
    ]
  },
  {
    id: 'tripura',
    name: 'Tripura',
    capital: 'Agartala',
    color: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.4)',
    centroid: [23.8315, 91.5868],
    advisory: 'Clear Civilian Passage (NH-8 Operable)',
    // Pocket wrapped by Bangladesh on three sides
    coordinates: [
      [24.50, 92.20], // North Tripura (Dharmanagar / Assam contact)
      [24.10, 92.40], // Jampui Hills / Mizoram border
      [23.60, 92.10], // Dhalai south
      [23.20, 91.90], // South Tripura (Sabroom tip)
      [23.15, 91.45], // Belonia
      [23.50, 91.25], // Sonamura
      [23.85, 91.25], // Agartala / Akhaura border
      [24.15, 91.40], // Khowai north
      [24.35, 91.80], // Unakoti / Kailashahar
      [24.50, 92.20]  // Close polygon
    ]
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    capital: 'Gangtok',
    color: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    centroid: [27.5330, 88.5122],
    advisory: 'Teesta Dam Discharge Watch (NH-10 Caution)',
    // Himalayan state bordering Nepal, Tibet, Bhutan, and West Bengal
    coordinates: [
      [27.15, 88.10], // West Bengal (Darjeeling) contact
      [27.30, 88.05], // Kangchenjunga / Nepal border
      [27.80, 88.15], // North-west Sikkim
      [28.05, 88.60], // Gurudongmar / Tibet border
      [27.85, 88.90], // North-east Sikkim
      [27.40, 88.85], // Nathu La Pass / Bhutan border
      [27.20, 88.70], // East Sikkim (Rangpo / Siliguri contact)
      [27.10, 88.35], // Namchi / South Sikkim
      [27.15, 88.10]  // Close polygon
    ]
  }
];
