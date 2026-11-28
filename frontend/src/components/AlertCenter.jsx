import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { localizedFleets } from '../data/localizedData';
import { api } from '../services/api';
import {
  Radio,
  ShieldAlert,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Send,
  Volume2,
  Megaphone,
  Shield,
  ShieldCheck,
  Lock,
  Clock,
  Compass,
  UserCheck,
  Activity,
  MapPin,
  Users,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  ListFilter,
  RotateCcw,
  Snowflake,
  Truck,
  FileText,
  Siren,
  SlidersHorizontal,
  FileCheck,
  Bell,
  X
} from 'lucide-react';

const fleetStatements = {
  "NER-MED-8041": {
    badge: "COLD-CHAIN MEDICAL ESCORT",
    badgeColor: "#20C9BD",
    notice: {
      en: "Directly vector military/SDRF escorts, temperature-controlled cold-chain protection, and priority BRO clearing teams for high-priority life-saving medical supplies.",
      as: "জিৱনৰক্ষাকাৰী চিকিৎসা সামগ্ৰীৰ বাবে প্ৰাথমিকতাৰে মিলিটাৰী/SDRF এস্কৰ্ট আৰু শীতল শৃংখলা সুৰক্ষা প্ৰদান কৰক।",
      bn: "জীবনরক্ষাকারী চিকিৎসা সামগ্রীর জন্য অগ্রাধিকারের ভিত্তিতে সামরিক/SDRF এস্কর্ট এবং কোল্ড চেইন সুরক্ষা প্রদান করুন।",
      hi: "जीवनरक्षक चिकित्सा आपूर्ति के लिए सैन्य/SDRF एस्कॉर्ट और कोल्ड-चेन सुरक्षा तुरंत प्रदान करें।",
      mn: "Life-saving medicine supply ꯒꯤꯗꯃꯛ military/SDRF escort ꯑꯃꯁꯨꯡ cold-chain protection ꯄꯤꯌꯨ"
    },
    reason: {
      en: "Urgent medical escort and cold-chain temperature monitoring required through high-risk landslide zone.",
      as: "উচ্চ বিপদসংকুল ভূস্খলন অঞ্চলৰ মাজেৰে জৰুৰী চিকিৎসা এস্কৰ্ট আৰু শীতল শৃংখলা নিৰীক্ষণৰ প্ৰয়োজন।",
      bn: "উচ্চ ঝুঁকিপূর্ণ পাহাড় ধস অঞ্চলের মধ্য দিয়ে জরুরি চিকিৎসা এস্কর্ট এবং কোল্ড-চেইন নিরীক্ষণ প্রয়োজন।",
      hi: "उच्च जोखिम वाले भूस्खलन क्षेत्र के माध्यम से तत्काल चिकित्सा एस्कॉर्ट और कोल्ड-चेन निगरानी आवश्यक है।",
      mn: "Landslide area ꯗ urgent medical escort ꯑꯃꯁꯨꯡ cold-chain monitoring ꯃꯊꯧ ꯇꯥꯏ"
    }
  },
  "NER-FOOD-9102": {
    badge: "FCI GRAIN RELIEF ESCORT",
    badgeColor: "#F59E0B",
    notice: {
      en: "Priority dispatch for FCI essential grain convoys to prevent food supply disruptions and regional storage depletion across vulnerable flood-affected districts.",
      as: "বানপানী প্ৰভাৱিত জিলাসমূহত খাদ্য সামগ্ৰীৰ নাটনি ৰোধ কৰিবলৈ FCI শস্য কনভয়ৰ প্ৰাথমিক প্ৰেৰণ।",
      bn: "বন্যা কবলিত জেলাগুলিতে খাদ্য সংকট রোধ করতে এফসিআই শস্য কনভয়ের অগ্রাধিকার ভিত্তিতে জরুরি পাঠাও।",
      hi: "बाढ़ प्रभावित जिलों में खाद्य आपूर्ति संकट रोकने हेतु FCI खाद्यान्न काफिले की प्राथमिकता से निकासी।",
      mn: "Flood hit areas ꯗ food shortage ꯊꯤꯡꯅꯕ FCI grain convoy ꯒꯤ priority dispatch ꯄꯤꯌꯨ"
    },
    reason: {
      en: "Urgent FCI grain convoy clearance and SDRF heavy vehicle escort required across inundated highway corridor.",
      as: "বানপানী প্লাবিত হাইৱে কৰিডৰৰ মাজেৰে FCI শস্য কনভয়ৰ জৰুৰী SDRF এস্কৰ্টৰ প্ৰয়োজন।",
      bn: "প্লাবিত হাইওয়ে করিডোরের মধ্য দিয়ে এফসিআই শস্য কনভয়ের জন্য জরুরি এসডিআরএফ এস্কর্ট প্রয়োজন।",
      hi: "जलमग्न राजमार्ग गलियारे के माध्यम से FCI खाद्यान्न काफिले की तत्काल निकासी और SDRF एस्कॉर्ट आवश्यक।",
      mn: "Inundated highway corridor ꯗ FCI grain convoy ꯒꯤ Urgent SDRF escort ꯃꯊꯧ ꯇꯥꯏ"
    }
  },
  "NER-OXY-3055": {
    badge: "HAZMAT CRYOGENIC LMO ESCORT",
    badgeColor: "#EF4444",
    notice: {
      en: "CRITICAL LMO HAZMAT ESCORT: Immediate high-priority clearance with police pilot escort for cryogenic liquid medical oxygen tankers heading to district hospitals.",
      as: "অত্যন্ত গুৰুত্বপূৰ্ণ লিকুইড অক্সিজেন টেংকাৰ: জিলা চিকিৎসালয়লৈ যোৱা ক্ৰায়'জেনিক অক্সিজেন টেংকাৰৰ বাবে জৰুৰী পুলিচ পাইলট এস্কৰ্ট।",
      bn: "অত্যন্ত গুরুত্বপূর্ণ তরল অক্সিজেন ট্যাংকার: জেলা হাসপাতালে গমনকারী ক্রায়োজেনিক অক্সিজেন ট্যাংকারের জন্য জরুরি পুলিশ পাইলট এস্কর্ট।",
      hi: "अति-गंभीर LMO क्रायोजेनिक टैंकर: जिला अस्पतालों के लिए पुलिस पायलट एस्कॉर्ट के साथ तत्काल प्राथमिकता निकासी।",
      mn: "Hospital ꯗ ꯆꯠꯀꯗꯕ Cryogenic Oxygen Tanker ꯒꯤꯗꯃꯛ Immediate Police Pilot Escort ꯃꯊꯧ ꯇꯥꯏ"
    },
    reason: {
      en: "CRITICAL: Cryogenic LMO pressure alert & hazardous terrain escort needed. Zero-delay passage required for hospital oxygen supply.",
      as: "জৰুৰী: ক্ৰায়'জেনিক LMO চাপৰ সঁহাৰি আৰু বিপদসংকুল পথত আৰক্ষী এস্কৰ্টৰ প্ৰয়োজন।",
      bn: "জরুরি: ক্রায়োজেনিক এলএমও প্রেশার অ্যালার্ট ও ঝুঁকিপূর্ণ ট্র্যাকে জরুরি পুলিশ এস্কর্ট প্রয়োজন।",
      hi: "अत्यंत गंभीर: क्रायोजेनिक LMO दबाव अलर्ट और खतरनाक इलाके में त्वरित एस्कॉर्ट की आवश्यकता।",
      mn: "CRITICAL: Cryogenic LMO pressure alert! Zero-delay passage required for hospital oxygen supply"
    }
  },
  "NER-MAT-1104": {
    badge: "BRO BRIDGE MACHINERY VECTOR",
    badgeColor: "#8B5CF6",
    notice: {
      en: "Heavy BRO engineering clearance and structural equipment transport for immediate bailey bridge construction and road restoration teams.",
      as: "বেলী দলং নিৰ্মাণ আৰু পথ পুনৰুদ্ধাৰকাৰী দলৰ বাবে BRO ইঞ্জিনিয়াৰিং সঁজুলি আৰু গধুৰ বাহনৰ প্ৰাথমিকতা প্ৰদান।",
      bn: "বেইলি ব্রিজ নির্মাণ এবং সড়ক পুনর্বাসন দলের জন্য বিআরও ইঞ্জিনিয়ারিং সরঞ্জাম বহনকারী ভারী বাহনের অগ্রাধিকার গমন।",
      hi: "बेली ब्रिज निर्माण और सड़क बहाली टीमों के लिए भारी BRO इंजीनियरिंग उपकरण परिवहन की प्राथमिकता निकासी।",
      mn: "Bailey bridge ꯁꯥꯅꯕ ꯑꯃꯁꯨꯡ road repair team ꯒꯤꯗꯃꯛ Heavy BRO engineering equipment clearance ꯃꯊꯧ ꯇꯥꯏ"
    },
    reason: {
      en: "Priority BRO engineering escort for structural steel & bridge machinery deployment to washed-out river crossing.",
      as: "নদীৰ উটি যোৱা দলং স্থানলৈ ষ্টীল আৰু যন্ত্ৰপাতি প্ৰেৰণৰ বাবে BRO ইঞ্জিনিয়াৰিং এস্কৰ্ট।",
      bn: "ক্ষতিগ্রস্ত নদী পারাপারের স্থানে বেইলি ব্রিজের যন্ত্রপাতি পাঠাতে বিআরও ইঞ্জিনিয়ারিং এস্কর্ট প্রয়োজন।",
      hi: "क्षतिग्रस्त नदी पारगमन स्थल पर बेली ब्रिज मशीनरी की तैनाती के लिए प्राथमिकता BRO इंजीनियरिंग एस्कॉर्ट।",
      mn: "Washed-out river crossing ꯗ bridge machinery deploy ꯇꯧꯅꯕ BRO engineering escort ꯃꯊꯧ ꯇꯥꯏ"
    }
  },
  "NER-AGRI-5590": {
    badge: "PERISHABLE AGRI CORRIDOR CLEARANCE",
    badgeColor: "#20C9BD",
    notice: {
      en: "Time-sensitive agricultural corridor clearance for perishable organic produce and regional farmer supply chains under monsoon weather risks.",
      as: "পচনশীল জৈৱিক কৃষি সামগ্ৰী আৰু আঞ্চলিক কৃষকৰ যোগান শৃংখলা ৰক্ষাৰ বাবে সময়-সংবেদনশীল হাইৱে ক্লিয়াৰেন্স।",
      bn: "পচনশীল জৈব কৃষি পণ্য এবং আঞ্চলিক কৃষক সরবরাহ নিশ্চিত করতে সময়-সংবেদনশীল সড়ক অগ্রাধিকার প্রদান।",
      hi: "नाशवान जैविक कृषि उपज और क्षेत्रीय किसान आपूर्ति श्रृंखला के संरक्षण हेतु समय-संवेदनशील निकासी।",
      mn: "Perishable organic produce ꯒꯤ supply chain ꯉꯥꯛꯇꯨꯅ ꯊꯝꯅꯕ time-sensitive highway clearance ꯄꯤꯌꯨ"
    },
    reason: {
      en: "Priority clearance required for perishable organic produce convoy facing extended highway blockades.",
      as: "হাইৱে বন্ধৰ বাবে আবদ্ধ হৈ থকা পচনশীল জৈৱিক কৃষি সামগ্ৰীৰ কনভয়ৰ জৰুৰী ক্লিয়াৰেন্সৰ প্ৰয়োজন।",
      bn: "হাইওয়ে অবরোধে আটকে থাকা পচনশীল জৈব কৃষি পণ্যের কনভয়ের জন্য জরুরি অগ্রাধিকার প্রয়োজন।",
      hi: "राजमार्ग रुकावट में फंसे नाशवान जैविक उपज काफिले के लिए तत्काल प्राथमिकता निकासी आवश्यक।",
      mn: "Highway blockades ꯗ ꯁꯣꯛꯂꯕ organic produce convoy ꯒꯤ priority clearance ꯃꯊꯧ ꯇꯥꯏ"
    }
  }
};

export const AlertCenter = () => {
  const {
    t,
    alerts = [],
    isCommander,
    acknowledgeCommandAlert,
    resolveCommandAlert,
    broadcastAlerts,
    setBroadcastAlerts,
    triggerSOSAlert,
    fleets,
    lang,
    user,
    setActiveTab,
    nerStates,
    stateFilter,
    setStateFilter
  } = useApp();

  const isCitizen = Boolean(
    user?.isPublic ||
    user?.role?.toLowerCase().includes('citizen') ||
    user?.role?.toLowerCase().includes('tourist')
  );

  // Citizen Mode State
  const [citizenFilter, setCitizenFilter] = useState('ALL'); // ALL, CRITICAL, FLOOD, HIGHWAY, HEALTH, WEATHER
  const [citizenSeverityFilter, setCitizenSeverityFilter] = useState('ALL'); // ALL, CRITICAL, WARNING, ADVISORY
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState({});
  const [citizenSearch, setCitizenSearch] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [citizenCurrentPage, setCitizenCurrentPage] = useState(1);
  const CITIZEN_PAGE_SIZE = 5;

  const toggleAcknowledge = (id) => {
    setAcknowledgedAlerts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    if (acknowledgeCommandAlert && String(id).startsWith('ALT-')) {
      acknowledgeCommandAlert(id).catch(() => {});
    }
  };

  const onManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const citizenAlertItems = [
    {
      id: 'CIT-ALT-01',
      severity: 'RED ALERT',
      severityLevel: 'critical',
      category: 'CRITICAL',
      agency: 'IMD Guwahati Regional Met Center',
      title: 'Extremely Heavy Monsoonal Rainfall Warning',
      location: 'Dima Hasao, Cachar, & West Siang',
      state: 'assam',
      time: '12 mins ago',
      message: 'Intense precipitation exceeding 120mm/24h forecast across south Assam hill tracts and Barak valley. High risk of debris flow, flash flooding, and mudslides in valley settlements.',
      actionNeeded: 'Move to designated highland shelters. Avoid travelling along hillside corridors.',
      shelterLinked: true
    },
    {
      id: 'CIT-ALT-02',
      severity: 'CRITICAL INUNDATION',
      severityLevel: 'critical',
      category: 'FLOOD',
      agency: 'Central Water Commission (CWC)',
      title: 'Barak River Water Level Crosses Danger Mark',
      location: 'Silchar (Annapurna Ghat)',
      state: 'assam',
      time: '24 mins ago',
      message: 'Water gauge reading 19.83m (Danger Level: 19.80m). River embankment seepage reported near Tarapur. Municipal ward relief camps are fully operational.',
      actionNeeded: 'Residents in low-lying riverside wards must evacuate immediately to Silchar Medical College Camp.',
      shelterLinked: true
    },
    {
      id: 'CIT-ALT-03',
      severity: 'HIGHWAY CLOSED',
      severityLevel: 'warning',
      category: 'HIGHWAY',
      agency: 'Border Roads Organisation (BRO)',
      title: 'NH-2 Mao Gate Landslide Blockage',
      location: 'Nagaland - Manipur Border',
      state: 'manipur',
      time: '45 mins ago',
      message: 'Massive rockslide has cut off NH-2 near Mao Gate. Heavy machinery, hydraulic excavators, and BRO rock clearing teams deployed. Clearance estimated: 6-8 hours.',
      actionNeeded: 'Civilian and commercial vehicles must halt at Dimapur or Kohima staging grounds. Do not attempt night transit.',
      mapLinked: true
    },
    {
      id: 'CIT-ALT-04',
      severity: 'HEALTH ADVISORY',
      severityLevel: 'advisory',
      category: 'HEALTH',
      agency: 'State Disaster Management Authority (SDMA)',
      title: 'Clean Drinking Water & Halogen Tablets Notice',
      location: 'Kamrup & Nagaon Flood Sectors',
      state: 'assam',
      time: '1 hour ago',
      message: 'Groundwater tube wells inundated by flood run-off. Free chlorine water-purification halogen tablets and ORS kits are being distributed at all municipal camps.',
      actionNeeded: 'Boil all drinking water for at least 10 minutes. Collect water purification tablets from nearest health post.'
    },
    {
      id: 'CIT-ALT-05',
      severity: 'WEATHER WATCH',
      severityLevel: 'advisory',
      category: 'WEATHER',
      agency: 'Sikkim State Disaster Authority',
      title: 'Teesta River Controlled Dam Discharge',
      location: 'Sevoke Gorge & Singtam',
      state: 'sikkim',
      time: '2 hours ago',
      message: 'NHPC Teesta-V dam spillway opened for regulated reservoir release. River level expected to swell by 1.8 meters downstream.',
      actionNeeded: 'Tourists and riverside residents strictly prohibited from entering riverbanks or ghats.'
    },
    {
      id: 'CIT-ALT-06',
      severity: 'TRAFFIC CAUTION',
      severityLevel: 'warning',
      category: 'HIGHWAY',
      agency: 'Meghalaya Police & BRO',
      title: 'NH-06 Sonapur Tunnel Rockfall Hazard',
      location: 'East Jaintia Hills',
      state: 'meghalaya',
      time: '3 hours ago',
      message: 'Scattered rockfalls and dense fog near Sonapur tunnel approach. Single-lane convoy passage enforced by traffic police.',
      actionNeeded: 'Drive with low-beam fog lights below 30 km/h. Maintain safety gap between vehicles.'
    }
  ];

  // Unified list merging static items with dynamic backend alerts
  const combinedAlerts = useMemo(() => {
    const dynamicItems = (alerts || [])
      .filter(a => a && a.id && !citizenAlertItems.some(c => c.id === a.id))
      .map(a => {
        const isCritical = a.type === 'sos' || a.severity === 'CRITICAL' || String(a.title || '').includes('RED ALERT') || String(a.title || '').includes('EMERGENCY');
        const isFlood = String(a.title || '').toLowerCase().includes('flood') || String(a.title || '').toLowerCase().includes('water') || String(a.title || '').toLowerCase().includes('inundation');
        const isRoad = String(a.title || '').toLowerCase().includes('road') || String(a.title || '').toLowerCase().includes('highway') || String(a.title || '').toLowerCase().includes('landslide');
        const isHealth = String(a.title || '').toLowerCase().includes('health') || String(a.title || '').toLowerCase().includes('medical');

        return {
          id: a.id,
          severity: isCritical ? 'RED ALERT' : isFlood ? 'FLOOD WATCH' : isRoad ? 'HIGHWAY CAUTION' : 'PUBLIC ADVISORY',
          severityLevel: isCritical ? 'critical' : isFlood || isRoad ? 'warning' : 'advisory',
          category: isCritical ? 'CRITICAL' : isFlood ? 'FLOOD' : isRoad ? 'HIGHWAY' : isHealth ? 'HEALTH' : 'WEATHER',
          agency: a.source || 'State Emergency Operations (SEOC)',
          title: a.title,
          location: a.district || a.location || 'Northeast Corridor',
          state: String(a.district || a.state || 'assam').toLowerCase(),
          time: a.timestamp || 'Just now',
          message: a.message || a.description || 'Verified emergency broadcast for regional safety.',
          actionNeeded: a.actionNeeded || (isCritical ? 'Follow local disaster management authority directives and move to nearest shelter.' : 'Exercise caution and monitor emergency transit updates.'),
          shelterLinked: isFlood || isCritical,
          mapLinked: isRoad,
          isResolved: a.status === 'RESOLVED',
          isAcknowledged: a.status === 'ACKNOWLEDGED'
        };
      });

    return [...citizenAlertItems, ...dynamicItems];
  }, [alerts]);

  // Dynamic category counts
  const categoryCounts = useMemo(() => {
    return {
      ALL: combinedAlerts.length,
      CRITICAL: combinedAlerts.filter(a => a.category === 'CRITICAL' || a.severityLevel === 'critical').length,
      FLOOD: combinedAlerts.filter(a => a.category === 'FLOOD').length,
      HIGHWAY: combinedAlerts.filter(a => a.category === 'HIGHWAY').length,
      HEALTH: combinedAlerts.filter(a => a.category === 'HEALTH').length,
      WEATHER: combinedAlerts.filter(a => a.category === 'WEATHER').length
    };
  }, [combinedAlerts]);

  // Semantic Severity Color System Tokens
  const getSeverityTokens = (level, severityText = '') => {
    const s = String(severityText).toLowerCase();
    const l = String(level).toLowerCase();

    if (l === 'critical' || s.includes('red') || s.includes('critical') || s.includes('emergency')) {
      return {
        badgeBg: '#FEF2F2',
        badgeText: '#B91C1C',
        badgeBorder: '#FECACA',
        accentBorder: '#DC2626',
        directiveBg: '#FEF2F2',
        directiveText: '#991B1B',
        directiveBorder: '#FECACA',
        directiveIconColor: '#DC2626',
        directiveLabel: 'IMMEDIATE ACTION REQUIRED'
      };
    }
    if (l === 'warning' || s.includes('closed') || s.includes('highway') || s.includes('warning') || s.includes('caution')) {
      return {
        badgeBg: '#FFF0E6',
        badgeText: '#C2410C',
        badgeBorder: '#FED7AA',
        accentBorder: '#EA580C',
        directiveBg: '#FFF0E6',
        directiveText: '#9A3412',
        directiveBorder: '#FED7AA',
        directiveIconColor: '#EA580C',
        directiveLabel: 'SAFETY DIRECTIVE'
      };
    }
    if (l === 'advisory' || s.includes('advisory') || s.includes('watch') || s.includes('notice')) {
      return {
        badgeBg: '#FFF5D9',
        badgeText: '#854D0E',
        badgeBorder: '#FDE68A',
        accentBorder: '#E6B83F',
        directiveBg: '#FFF5D9',
        directiveText: '#854D0E',
        directiveBorder: '#FDE68A',
        directiveIconColor: '#D97706',
        directiveLabel: 'PUBLIC ADVISORY'
      };
    }
    return {
      badgeBg: '#E8F2E5',
      badgeText: '#166534',
      badgeBorder: '#BBF7D0',
      accentBorder: '#287A45',
      directiveBg: '#E8F2E5',
      directiveText: '#166534',
      directiveBorder: '#BBF7D0',
      directiveIconColor: '#287A45',
      directiveLabel: 'ACTION DIRECTIVE'
    };
  };

  const filteredCitizenAlerts = useMemo(() => {
    return combinedAlerts.filter(item => {
      // Category filter
      const matchesCategory =
        citizenFilter === 'ALL' ||
        (citizenFilter === 'CRITICAL' && (item.category === 'CRITICAL' || item.severityLevel === 'critical')) ||
        (citizenFilter === 'FLOOD' && item.category === 'FLOOD') ||
        (citizenFilter === 'HIGHWAY' && item.category === 'HIGHWAY') ||
        (citizenFilter === 'HEALTH' && item.category === 'HEALTH') ||
        (citizenFilter === 'WEATHER' && item.category === 'WEATHER');

      // Severity filter
      const matchesSeverity =
        citizenSeverityFilter === 'ALL' ||
        (citizenSeverityFilter === 'CRITICAL' && item.severityLevel === 'critical') ||
        (citizenSeverityFilter === 'WARNING' && item.severityLevel === 'warning') ||
        (citizenSeverityFilter === 'ADVISORY' && item.severityLevel === 'advisory');

      // Text search
      const q = citizenSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.agency.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.actionNeeded.toLowerCase().includes(q);

      // State corridor filter
      const matchesState = stateFilter === 'all' || !stateFilter || item.state === stateFilter;

      return matchesCategory && matchesSeverity && matchesSearch && matchesState;
    });
  }, [combinedAlerts, citizenFilter, citizenSeverityFilter, citizenSearch, stateFilter]);

  // Reset citizen pagination to page 1 whenever any filter or search query changes
  useEffect(() => {
    setCitizenCurrentPage(1);
  }, [citizenFilter, citizenSeverityFilter, citizenSearch, stateFilter]);

  // Citizen Pagination Calculations (5 alerts per page)
  const totalMatchingAlerts = filteredCitizenAlerts.length;
  const citizenTotalPages = Math.max(1, Math.ceil(totalMatchingAlerts / CITIZEN_PAGE_SIZE));
  const safeCitizenCurrentPage = Math.min(Math.max(1, citizenCurrentPage), citizenTotalPages);

  const startItemIndex = totalMatchingAlerts === 0 ? 0 : (safeCitizenCurrentPage - 1) * CITIZEN_PAGE_SIZE + 1;
  const endItemIndex = Math.min(safeCitizenCurrentPage * CITIZEN_PAGE_SIZE, totalMatchingAlerts);

  const paginatedCitizenAlerts = useMemo(() => {
    const startIndex = (safeCitizenCurrentPage - 1) * CITIZEN_PAGE_SIZE;
    return filteredCitizenAlerts.slice(startIndex, startIndex + CITIZEN_PAGE_SIZE);
  }, [filteredCitizenAlerts, safeCitizenCurrentPage, CITIZEN_PAGE_SIZE]);

  // Smart page numbers array with ellipses for numbered pagination
  const getCitizenPageNumbers = (current, total) => {
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (current <= 4) {
      return [1, 2, 3, 4, 5, '...', total];
    }
    if (current >= total - 3) {
      return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
    }
    return [1, '...', current - 1, current, current + 1, '...', total];
  };

  const handleCitizenPageChange = (newPage) => {
    setCitizenCurrentPage(newPage);
    const container = document.querySelector('.main-content');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isCitizen) {
    return (
      <div
        className="citizen-alert-hub"
        style={{
          padding: '24px 28px 48px',
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          backgroundColor: 'transparent',
          color: '#F7F8F2',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        {/* ============================================================== */}
        {/* SECTION 1: CONTROLS & FILTERS CONTAINER                        */}
        {/* ============================================================== */}
        <section
          className="neris-section-container"
          style={{
            background: '#EAF1E8',
            borderRadius: '20px',
            padding: '22px 24px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
            border: '1px solid rgba(8, 43, 41, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {/* 1. COMPACT HEADER */}
          <header
            className="soft-surface neris-card"
            style={{
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              background: '#F7F8F2',
              borderRadius: '16px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              className="soft-well"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#DC2626',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <Bell size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1
                  style={{
                    fontSize: 'clamp(1.4rem, 2.2vw, 1.7rem)',
                    fontWeight: 800,
                    color: '#082B29',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2
                  }}
                >
                  Alert Center
                </h1>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '9999px',
                    background: categoryCounts.CRITICAL > 0 ? '#FEF2F2' : '#EAF7EF',
                    color: categoryCounts.CRITICAL > 0 ? '#B91C1C' : '#287A45',
                    border: `1px solid ${categoryCounts.CRITICAL > 0 ? '#FECACA' : '#BBF7D0'}`
                  }}
                  aria-live="polite"
                >
                  {combinedAlerts.length} Active {combinedAlerts.length === 1 ? 'Alert' : 'Alerts'}
                </span>
              </div>
            </div>
          </div>

          {/* Telemetry Sync Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#287A45',
                background: '#EAF7EF',
                border: '1px solid #BBF7D0',
                padding: '4px 10px',
                borderRadius: '9999px'
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#287A45'
                }}
              />
              <span>Live Emergency Feeds Synced</span>
            </span>

            <button
              onClick={onManualRefresh}
              disabled={isRefreshing}
              className="soft-button"
              title="Sync latest disaster & flood alerts"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '10px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#082B29',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={13} className={isRefreshing ? 'spin-animation' : ''} />
              <span>{isRefreshing ? 'Syncing...' : 'Sync'}</span>
            </button>
          </div>
        </header>

        {/* ============================================================== */}
        {/* 2. CONSOLIDATED FILTER & DISCOVERY DOCK                        */}
        {/* ============================================================== */}
        <div
          className="soft-surface neris-card"
          style={{
            padding: '16px 20px',
            background: '#F7F8F2',
            borderRadius: '16px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          {/* Category & Severity Navigation Dock */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Category Navigation Pills */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}
              role="toolbar"
              aria-label="Filter alerts by hazard category"
            >
              {[
                { id: 'ALL', label: 'All Categories', count: categoryCounts.ALL },
                { id: 'CRITICAL', label: 'Critical Only', count: categoryCounts.CRITICAL, isCritical: true },
                { id: 'FLOOD', label: 'Floods & Rivers', count: categoryCounts.FLOOD },
                { id: 'HIGHWAY', label: 'Road Closures', count: categoryCounts.HIGHWAY },
                { id: 'HEALTH', label: 'Health', count: categoryCounts.HEALTH },
                { id: 'WEATHER', label: 'Weather', count: categoryCounts.WEATHER }
              ].map((cat) => {
                const isSelected = citizenFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCitizenFilter(cat.id)}
                    aria-label={`Category ${cat.label}, ${cat.count} alerts`}
                    className={`neris-card-interactive ${isSelected ? 'neris-card-selected' : ''}`}
                    style={{
                      padding: '7px 14px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.18s ease',
                      background: isSelected ? (cat.isCritical ? '#DC2626' : '#082B29') : '#FFFFFF',
                      color: isSelected ? (cat.isCritical ? '#FFFFFF' : '#D6FB00') : '#082B29',
                      border: isSelected
                        ? `1.5px solid ${cat.isCritical ? '#DC2626' : '#082B29'}`
                        : '1px solid rgba(8, 43, 41, 0.10)',
                      boxShadow: isSelected
                        ? '0 2px 8px rgba(8, 43, 41, 0.15)'
                        : '0 2px 8px rgba(8, 43, 41, 0.04)'
                    }}
                  >
                    <span>{cat.label}</span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '1px 6px',
                        borderRadius: '9999px',
                        background: isSelected
                          ? (cat.isCritical ? 'rgba(255, 255, 255, 0.25)' : 'rgba(214, 251, 0, 0.25)')
                          : '#F7F8F2',
                        color: isSelected
                          ? (cat.isCritical ? '#FFFFFF' : '#D6FB00')
                          : '#718477'
                      }}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Consolidated Severity Filter Sub-Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                paddingTop: '6px'
              }}
              role="toolbar"
              aria-label="Filter alerts by severity level"
            >
              <span style={{ fontSize: '0.70rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '4px' }}>
                Severity:
              </span>
              {[
                { id: 'ALL', label: 'All Severities' },
                { id: 'CRITICAL', label: 'Critical / Red', color: '#DC2626' },
                { id: 'WARNING', label: 'Warning / Caution', color: '#EA580C' },
                { id: 'ADVISORY', label: 'Advisory / Watch', color: '#287A45' }
              ].map((sev) => {
                const isSelected = citizenSeverityFilter === sev.id;
                return (
                  <button
                    key={sev.id}
                    onClick={() => setCitizenSeverityFilter(sev.id)}
                    aria-label={`Severity filter ${sev.label}`}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '8px',
                      fontSize: '0.74rem',
                      fontWeight: isSelected ? 800 : 600,
                      cursor: 'pointer',
                      border: isSelected
                        ? `1.5px solid ${sev.color || '#082B29'}`
                        : '1px solid rgba(8, 43, 41, 0.10)',
                      background: isSelected ? (sev.color ? `${sev.color}18` : '#082B29') : '#FFFFFF',
                      color: isSelected ? (sev.color || '#D6FB00') : '#718477',
                      transition: 'all 0.15s ease',
                      boxShadow: isSelected ? '0 1px 4px rgba(8, 43, 41, 0.08)' : 'none'
                    }}
                  >
                    {sev.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Integrated Search & Severity Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid rgba(8, 43, 41, 0.08)',
              paddingTop: '12px'
            }}
          >
          {/* Location / Agency / Keyword Search Box */}
          <div
            className="soft-well"
            style={{
              flex: '1 1 300px',
              maxWidth: '520px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              background: '#FFFFFF',
              borderRadius: '12px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
              padding: '0 12px'
            }}
          >
            <Search size={16} color="#718477" style={{ flexShrink: 0, marginRight: '8px' }} />
            <input
              type="text"
              value={citizenSearch}
              onChange={(e) => setCitizenSearch(e.target.value)}
              placeholder="Search by location, authority, keyword..."
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                padding: '9px 0',
                fontSize: '0.80rem',
                color: '#082B29',
                fontFamily: 'inherit'
              }}
            />
            {citizenSearch && (
              <button
                onClick={() => setCitizenSearch('')}
                title="Clear search"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#718477',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Controls: Reset & Quick Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {(citizenSearch || citizenFilter !== 'ALL' || citizenSeverityFilter !== 'ALL') && (
              <button
                onClick={() => {
                  setCitizenSearch('');
                  setCitizenFilter('ALL');
                  setCitizenSeverityFilter('ALL');
                }}
                className="soft-button"
                style={{
                  padding: '7px 14px',
                  borderRadius: '10px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#DC2626',
                  background: '#FEF2F2',
                  border: '1px solid #FECACA',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <X size={13} />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>

      {/* Screen Reader Live Region for Updates */}
      <div aria-live="polite" className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
        Showing {totalMatchingAlerts} emergency dispatches on page {safeCitizenCurrentPage} of {citizenTotalPages}. Category: {citizenFilter}, Severity: {citizenSeverityFilter}.
      </div>

      {/* ============================================================== */}
      {/* SECTION 2: ALERTS FEED & PAGINATION CONTAINER                  */}
      {/* ============================================================== */}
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
        {/* Total results subheader */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '4px' }}>
          <span style={{ fontSize: '0.80rem', fontWeight: 800, color: '#082B29' }}>
            Showing {startItemIndex + 1}–{endItemIndex} of {totalMatchingAlerts} Dispatches
          </span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#718477' }}>
            Sorted by Severity &amp; Priority
          </span>
        </div>

        {/* 4. ALERTS FEED LIST */}
        {filteredCitizenAlerts.length === 0 ? (
          <div
            className="soft-well"
            style={{
              padding: '48px 24px',
              borderRadius: '16px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              background: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
              border: '1px solid rgba(8, 43, 41, 0.08)'
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: '#F7F8F2',
                color: '#287A45',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Search size={22} />
            </div>
            <h3 style={{ fontSize: '1.0rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
              No Alerts Match Current Filters
            </h3>
            <p style={{ fontSize: '0.80rem', color: '#718477', margin: 0, maxWidth: '420px', lineHeight: 1.4 }}>
              No official emergency broadcasts match your search or category filter. Check back for real-time updates or reset filters.
            </p>
            <button
              onClick={() => {
                setCitizenSearch('');
                setCitizenFilter('ALL');
                setCitizenSeverityFilter('ALL');
              }}
              className="soft-button"
              style={{
                marginTop: '8px',
                padding: '8px 18px',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.78rem',
                color: '#082B29',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                cursor: 'pointer'
              }}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {paginatedCitizenAlerts.map((item) => {
              const isAck = acknowledgedAlerts[item.id] || item.isAcknowledged;
              const tokens = getSeverityTokens(item.severityLevel, item.severity);

              return (
                <article
                  key={item.id}
                  className="soft-surface neris-card-interactive"
                  style={{
                    background: '#F7F8F2',
                    borderRadius: '16px',
                    boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
                    border: '1px solid rgba(8, 43, 41, 0.10)',
                    borderLeft: `5px solid ${tokens.accentBorder}`,
                    padding: '20px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    opacity: isAck ? 0.85 : 1,
                    transition: 'all 0.2s ease'
                  }}
                >
                  {/* A, B, C: Metadata Row (Severity, Source/Time, Location) */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '8px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      {/* A. Severity Badge */}
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '3px 9px',
                          borderRadius: '8px',
                          background: tokens.badgeBg,
                          color: tokens.badgeText,
                          border: `1px solid ${tokens.badgeBorder}`,
                          letterSpacing: '0.03em'
                        }}
                      >
                        {item.severity}
                      </span>

                      {/* B. Source & Time */}
                      <span style={{ fontSize: '0.76rem', color: '#718477', fontWeight: 600 }}>
                        {item.agency} · {item.time}
                      </span>
                    </div>

                    {/* C. Affected Location */}
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: '#082B29',
                        background: '#FFFFFF',
                        border: '1px solid rgba(8, 43, 41, 0.10)',
                        padding: '3px 10px',
                        borderRadius: '8px'
                      }}
                    >
                      <MapPin size={13} color="#287A45" />
                      <span>{item.location}</span>
                    </span>
                  </div>

                  {/* D & E: Headline & Description */}
                  <div>
                    <h2
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: '#082B29',
                        margin: '0 0 6px',
                        lineHeight: 1.3
                      }}
                    >
                      {item.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '0.84rem',
                        color: '#374151',
                        margin: 0,
                        lineHeight: 1.5
                      }}
                    >
                      {item.message}
                    </p>
                  </div>

                  {/* F: Action Directive Box */}
                  <div
                    style={{
                      background: tokens.directiveBg,
                      border: `1px solid ${tokens.directiveBorder}`,
                      borderRadius: '12px',
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px'
                    }}
                  >
                    <AlertTriangle
                      size={18}
                      color={tokens.directiveIconColor}
                      style={{ flexShrink: 0, marginTop: '2px' }}
                    />
                    <div style={{ fontSize: '0.80rem', lineHeight: 1.45, color: tokens.directiveText }}>
                      <strong style={{ fontWeight: 800, letterSpacing: '0.02em', marginRight: '6px' }}>
                        {tokens.directiveLabel}:
                      </strong>
                      <span>{item.actionNeeded}</span>
                    </div>
                  </div>

                  {/* G: Actions Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(8, 43, 41, 0.10)'
                    }}
                  >
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {item.shelterLinked && (
                        <button
                          onClick={() => setActiveTab('evacuation')}
                          className="soft-button"
                          style={{
                            padding: '7px 14px',
                            borderRadius: '10px',
                            background: '#FFFFFF',
                            color: '#287A45',
                            fontSize: '0.76rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            border: '1px solid rgba(8, 43, 41, 0.10)',
                            boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                          }}
                        >
                          <ShieldCheck size={14} color="#287A45" />
                          <span>View Shelters</span>
                        </button>
                      )}

                      {item.mapLinked && (
                        <button
                          onClick={() => setActiveTab('map')}
                          className="soft-button"
                          style={{
                            padding: '7px 14px',
                            borderRadius: '10px',
                            background: '#FFFFFF',
                            color: '#082B29',
                            fontSize: '0.76rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            border: '1px solid rgba(8, 43, 41, 0.10)',
                            boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                          }}
                        >
                          <Compass size={14} color="#287A45" />
                          <span>Open GIS</span>
                        </button>
                      )}
                    </div>

                    {/* Mark as Understood Action */}
                    <button
                      onClick={() => toggleAcknowledge(item.id)}
                      style={{
                        background: isAck ? '#EAF1E8' : '#FFFFFF',
                        border: `1.5px solid ${isAck ? '#287A45' : 'rgba(8, 43, 41, 0.15)'}`,
                        borderRadius: '10px',
                        padding: '7px 14px',
                        color: isAck ? '#287A45' : '#082B29',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: isAck
                          ? '0 1px 4px rgba(40, 122, 69, 0.2)'
                          : '0 2px 6px rgba(8, 43, 41, 0.04)',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <CheckCircle2 size={15} color={isAck ? '#287A45' : '#718477'} />
                      <span>{isAck ? 'Understood' : 'Mark as Understood'}</span>
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Numbered Pagination Control */}
            <nav
              aria-label="Citizen Alerts Page Navigation"
              className="soft-surface"
              style={{
                marginTop: '12px',
                padding: '16px 20px',
                borderRadius: '16px',
                background: '#F7F8F2',
                boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              {/* Result Indicator */}
              <div style={{ fontSize: '0.82rem', color: '#718477', fontWeight: 600 }}>
                Showing{' '}
                <span className="tabular-nums" style={{ fontWeight: 800, color: '#082B29' }}>
                  {startItemIndex}–{endItemIndex}
                </span>{' '}
                of{' '}
                <span className="tabular-nums" style={{ fontWeight: 800, color: '#287A45' }}>
                  {totalMatchingAlerts}
                </span>{' '}
                alerts
              </div>

              {/* Numbered Page Buttons & Prev / Next */}
              {citizenTotalPages > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {/* Previous Button */}
                  <button
                    onClick={() => handleCitizenPageChange(Math.max(1, safeCitizenCurrentPage - 1))}
                    disabled={safeCitizenCurrentPage <= 1}
                    className="soft-button"
                    style={{
                      padding: '7px 14px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: safeCitizenCurrentPage <= 1 ? 'not-allowed' : 'pointer',
                      opacity: safeCitizenCurrentPage <= 1 ? 0.45 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: '#FFFFFF',
                      color: '#082B29',
                      border: '1px solid rgba(8, 43, 41, 0.10)',
                      boxShadow: safeCitizenCurrentPage <= 1 ? 'none' : '0 2px 6px rgba(8, 43, 41, 0.04)',
                      transition: 'all 0.15s ease'
                    }}
                    title="Previous page"
                  >
                    <ChevronLeft size={14} />
                    <span>Previous</span>
                  </button>

                  {/* Numbered Page Buttons */}
                  {getCitizenPageNumbers(safeCitizenCurrentPage, citizenTotalPages).map((p, idx) => {
                    if (p === '...') {
                      return (
                        <span
                          key={`citizen-ellipsis-${idx}`}
                          style={{
                            padding: '0 6px',
                            color: '#718477',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            userSelect: 'none'
                          }}
                        >
                          ...
                        </span>
                      );
                    }

                    const isActive = p === safeCitizenCurrentPage;
                    return (
                      <button
                        key={`citizen-page-${p}`}
                        onClick={() => handleCitizenPageChange(p)}
                        style={{
                          minWidth: '34px',
                          height: '34px',
                          padding: '0 8px',
                          borderRadius: '8px',
                          border: `1.5px solid ${isActive ? '#082B29' : 'rgba(8, 43, 41, 0.10)'}`,
                          background: isActive ? '#082B29' : '#FFFFFF',
                          color: isActive ? '#D6FB00' : '#082B29',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          boxShadow: isActive
                            ? '0 2px 8px rgba(8, 43, 41, 0.20)'
                            : '0 2px 6px rgba(8, 43, 41, 0.04)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {p}
                      </button>
                    );
                  })}

                  {/* Next Button */}
                  <button
                    onClick={() => handleCitizenPageChange(Math.min(citizenTotalPages, safeCitizenCurrentPage + 1))}
                    disabled={safeCitizenCurrentPage >= citizenTotalPages}
                    className="soft-button"
                    style={{
                      padding: '7px 14px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: safeCitizenCurrentPage >= citizenTotalPages ? 'not-allowed' : 'pointer',
                      opacity: safeCitizenCurrentPage >= citizenTotalPages ? 0.45 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: '#FFFFFF',
                      color: '#082B29',
                      border: '1px solid rgba(8, 43, 41, 0.10)',
                      boxShadow: safeCitizenCurrentPage >= citizenTotalPages ? 'none' : '0 2px 6px rgba(8, 43, 41, 0.04)',
                      transition: 'all 0.15s ease'
                    }}
                    title="Next page"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </nav>
          </div>
        )}
        </section>
      </div>
    );
  }

  // OFFICER VIEW BELOW

  // State for operational panels & fleet selection
  const [selectedFleetId, setSelectedFleetId] = useState(fleets[0]?.id || "NER-MED-8041");
  const [sosReason, setSosReason] = useState(() => {
    const initFleet = fleets[0]?.id || "NER-MED-8041";
    return fleetStatements[initFleet]?.reason?.en || "Urgent medical escort required through landslide zone";
  });

  const handleFleetChange = (newFleetId) => {
    setSelectedFleetId(newFleetId);
    const fleetConfig = fleetStatements[newFleetId];
    if (fleetConfig) {
      const defaultReason = fleetConfig.reason[lang] || fleetConfig.reason.en;
      setSosReason(defaultReason);
    }
  };

  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [sentBroadcastFeedback, setSentBroadcastFeedback] = useState(false);
  const [sosFeedback, setSosFeedback] = useState(false);
  const [sosSubmitting, setSosSubmitting] = useState(false);
  const [sosError, setSosError] = useState(null);
  const [broadcastError, setBroadcastError] = useState(null);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sourceFilter, setSourceFilter] = useState("ALL"); // ALL, IN_APP, INTERNAL
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [activeCategoryTab, setActiveCategoryTab] = useState("alerts"); // alerts, advisory, convoy, logs

  // Accordion expansion state
  const [expandedAlertId, setExpandedAlertId] = useState(null);

  // Pagination & Auto-refresh states
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [actionInProgress, setActionInProgress] = useState({});

  const toggleAccordion = (id) => {
    setExpandedAlertId(prev => prev === id ? null : id);
  };

  const handleManualSOS = async (e) => {
    e.preventDefault();
    if (sosSubmitting) return;
    setSosSubmitting(true);
    setSosError(null);
    try {
      const result = await triggerSOSAlert(selectedFleetId, sosReason);
      if (result) {
        setSosFeedback(true);
        setTimeout(() => setSosFeedback(false), 4500);
      } else {
        setSosError("SOS Dispatch Failed: Server error.");
      }
    } catch (err) {
      setSosError(`SOS Dispatch Failed: ${err.message || 'Server connection error.'}`);
    } finally {
      setSosSubmitting(false);
    }
  };

  const currentStatement = fleetStatements[selectedFleetId] || {
    badge: "EMERGENCY DISASTER ESCALATION",
    badgeColor: "#DC2626",
    notice: {
      en: "Directly vector military/SDRF escorts and priority BRO clearing teams for stranded medical and essential commodity convoys.",
      as: "আৱদ্ধ হৈ থকা চিকিৎসা আৰু অপৰিহাৰ্য সামগ্ৰীৰ কনভয়ৰ বাবে প্ৰাথমিকতাৰে মিলিটাৰী/SDRF এস্কৰ্ট আৰু BRO দল প্ৰেৰণ কৰক।",
      bn: "আটকে থাকা চিকিৎসা এবং নিত্যপ্রয়োজনীয় পণ্যের কনভয়ের জন্য অগ্রাধিকারের ভিত্তিতে সামরিক/এসডিআরএফ এস্কর্ট পাঠাও।",
      hi: "फंसे हुए चिकित्सा और आवश्यक वस्तु काफ़िलों के लिए सैन्य/SDRF एस्कॉर्ट्स को तुरंत निर्देशित करें।",
      mn: "Medical and essential commodity convoys ꯒꯤꯗꯃꯛ military/SDRF escort ꯄꯤꯌꯨ"
    },
    reason: {
      en: "Emergency tactical priority dispatch for stranded critical supply convoy.",
      as: "আৱদ্ধ হৈ থকা জটিল যোগান কনভয়ৰ বাবে জৰুৰী প্ৰেৰণ।",
      bn: "আটকে থাকা জরুরি কনভয়ের জন্য অগ্রাধিকারমূলক প্রেরণ।",
      hi: "फंसे हुए महत्वपूर्ण आपूर्ति काफिले के लिए आपातकालीन प्राथमिकता निकासी।",
      mn: "Emergency tactical priority dispatch"
    }
  };

  const handleCustomBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    setBroadcastError(null);
    try {
      const res = await api.createAlert({
        title: "Operational Command Advisory",
        message: broadcastMessage.trim(),
        type: "OPERATIONAL_ADVISORY",
        severity: "HIGH",
        recipientScope: "ALL_COMMANDERS",
        district: "ASSAM"
      });
      if (res && (res.id || res.alert_id || res.status === 'CREATED')) {
        setSentBroadcastFeedback(true);
        setTimeout(() => {
          setSentBroadcastFeedback(false);
          setBroadcastMessage("");
        }, 3000);
      } else {
        setBroadcastError("Broadcast Failed: Server error.");
      }
    } catch (err) {
      console.warn("Failed to persist broadcast alert to DynamoDB:", err);
      setBroadcastError(`Broadcast Failed: ${err.message || 'Server connection error.'}`);
    }
  };

  const handleAcknowledge = async (e, alertId) => {
    e.stopPropagation();
    if (actionInProgress[alertId]) return;
    setActionInProgress(prev => ({ ...prev, [alertId]: 'ack' }));
    try {
      if (alertId.startsWith('b-') || alertId.startsWith('live-')) {
        setBroadcastAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'ACKNOWLEDGED', acknowledged_by: user?.name || "Commander R. Gogoi", acknowledged_at: new Date().toISOString() } : a));
      } else {
        await acknowledgeCommandAlert(alertId);
      }
    } catch (err) {
      console.error("Failed to acknowledge alert:", err);
    } finally {
      setActionInProgress(prev => ({ ...prev, [alertId]: null }));
    }
  };

  const handleResolve = async (e, alertId) => {
    e.stopPropagation();
    if (actionInProgress[alertId]) return;
    setActionInProgress(prev => ({ ...prev, [alertId]: 'res' }));
    try {
      if (alertId.startsWith('b-') || alertId.startsWith('live-')) {
        setBroadcastAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'RESOLVED', resolved_by: user?.name || "Commander R. Gogoi", resolved_at: new Date().toISOString() } : a));
      } else {
        await resolveCommandAlert(alertId);
      }
    } catch (err) {
      console.error("Failed to resolve alert:", err);
    } finally {
      setActionInProgress(prev => ({ ...prev, [alertId]: null }));
    }
  };

  // Helper to extract location name cleanly
  const extractLocation = (alert) => {
    if (alert.district) {
      const dist = alert.district.toUpperCase();
      if (dist !== 'ASSAM' && dist !== 'NER') return alert.district;
    }
    const msg = alert.message || alert.description || alert.title || '';
    const atMatch = msg.match(/(?:at|near|corridor|in)\s+([^,.\[\]]+(?:Metropolitan|Pass|Ghat|Highway|Road|Bridge|Gate|Stretch|Valley|Hasao|Siang|Rangpo)?)/i);
    if (atMatch && atMatch[1]) {
      return atMatch[1].trim().slice(0, 24);
    }
    return alert.district || 'NER Corridor';
  };

  // Helper to extract trapped victims count
  const extractTrapped = (alert) => {
    if (alert.trapped_count) return `${alert.trapped_count} trapped`;
    const msg = alert.message || alert.description || '';
    const match = msg.match(/Trapped:\s*([0-9]+(?:-[0-9]+)?(?:\s*persons?)?)/i);
    if (match && match[1]) {
      return match[1].toLowerCase().includes('trapped') ? match[1] : `${match[1]} trapped`;
    }
    return null;
  };

  // Helper to extract clean short title
  const getShortTitle = (rawTitle) => {
    if (!rawTitle) return 'Operational Emergency Alert';
    return rawTitle
      .replace(/🚨\s*EMERGENCY SOS DISPATCH:\s*(?:Convoy\s*)?/gi, 'SOS: ')
      .replace(/COMMAND CENTER ALERT:\s*/gi, '')
      .replace(/RED ALERT:\s*/gi, '')
      .replace(/\s*\(AWS DynamoDB\)/gi, '')
      .trim();
  };

  // Helper to format exact timestamp
  const formatExactTime = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleString([], {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return isoString || 'Unknown';
    }
  };

  // Helper to format alert type
  const formatType = (rawType) => {
    if (!rawType) return 'Operational Alert';
    return rawType.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  // Normalizing & combining alerts for unified operational view
  const unifiedAlerts = useMemo(() => {
    const map = new Map();

    // Add persistent backend alerts first
    alerts.forEach((alt) => {
      const rawSev = (alt.severity || 'CRITICAL').toUpperCase();
      const rawStatus = (alt.status || 'ACTIVE').toUpperCase();
      const rawType = (alt.type || 'HAZARD_WARNING').toUpperCase();
      const delivery = alt.delivery_mode || '';
      const isInternal = delivery.toLowerCase().includes('internal') ||
        (alt.source && (alt.source.includes('BRO') || alt.source.includes('IMD') || alt.source.includes('SDMA')));

      map.set(alt.id || alt.alertId, {
        id: alt.id || alt.alertId,
        incidentId: alt.incident_id || alt.incidentId || alt.id || alt.alertId,
        title: alt.title || 'Operational Emergency Alert',
        shortTitle: getShortTitle(alt.title),
        message: (alt.message || alt.description || '').replace(/\s*\[Historical[^\]]+\]/g, '').replace(/\s*\([^\)]*Risk Evaluation:[^\)]*\)/g, '').trim(),
        description: alt.description || alt.message,
        severity: rawSev === 'MODERATE' ? 'HIGH' : rawSev,
        status: rawStatus,
        type: rawType,
        source: isInternal ? 'Internal' : 'In-App',
        sourceOriginal: alt.source || 'NERIS Operational Hub',
        rawDelivery: delivery,
        createdAt: alt.created_at || alt.createdAt || new Date().toISOString(),
        acknowledgedBy: alt.acknowledged_by || alt.acknowledgedBy,
        acknowledgedAt: alt.acknowledged_at || alt.acknowledgedAt,
        resolvedBy: alt.resolved_by || alt.resolvedBy,
        resolvedAt: alt.resolved_at || alt.resolvedAt,
        location: extractLocation(alt),
        trapped: extractTrapped(alt),
        vehicleId: alt.vehicle_id || alt.vehicleId || null,
        district: alt.district || 'Assam',
        recipientScope: alt.recipientScope || alt.recipient_scope || null,
        notes: alt.notes || alt.resolution_notes || null,
        isCommanderAlert: true
      });
    });

    // Merge broadcast alerts if not already in list
    broadcastAlerts.forEach((bAlert) => {
      if (!map.has(bAlert.id)) {
        const isInternal = bAlert.source?.includes('IMD') || bAlert.source?.includes('BRO') || bAlert.source?.includes('Regional');
        map.set(bAlert.id, {
          id: bAlert.id,
          incidentId: bAlert.id,
          title: bAlert.title,
          shortTitle: getShortTitle(bAlert.title),
          message: bAlert.title,
          description: bAlert.title,
          severity: bAlert.type === 'sos' ? 'CRITICAL' : 'HIGH',
          status: 'ACTIVE',
          type: bAlert.type === 'sos' ? 'SOS_DISPATCH' : 'HAZARD_WARNING',
          source: isInternal ? 'Internal' : 'In-App',
          sourceOriginal: bAlert.source || 'In-App Operational Alert',
          rawDelivery: 'In-App Live Broadcast',
          createdAt: new Date().toISOString(),
          location: 'NER Corridor',
          trapped: null,
          vehicleId: null,
          district: 'NER Corridor',
          recipientScope: 'Public & Field Units',
          notes: null,
          isCommanderAlert: false
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [alerts, broadcastAlerts]);

  // Dynamic Summary Counts derived from real live data
  const criticalCount = useMemo(() => {
    return unifiedAlerts.filter(a => a.severity === 'CRITICAL' && a.status !== 'RESOLVED').length;
  }, [unifiedAlerts]);

  const highCount = useMemo(() => {
    return unifiedAlerts.filter(a => a.severity === 'HIGH' && a.status !== 'RESOLVED').length;
  }, [unifiedAlerts]);

  const activeCount = useMemo(() => {
    return unifiedAlerts.filter(a => a.status === 'ACTIVE').length;
  }, [unifiedAlerts]);

  const resolvedCount = useMemo(() => {
    return unifiedAlerts.filter(a => a.status === 'RESOLVED').length;
  }, [unifiedAlerts]);

  // Filtered Alert List
  const filteredAlertList = useMemo(() => {
    return unifiedAlerts.filter((item) => {
      // Category switch pill filtering
      if (activeCategoryTab === 'logs') {
        if (item.status === 'ACTIVE') return false;
      }

      // Search query filtering
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesMsg = item.message.toLowerCase().includes(q);
        const matchesLoc = item.location.toLowerCase().includes(q);
        const matchesId = item.incidentId.toLowerCase().includes(q);
        if (!matchesTitle && !matchesMsg && !matchesLoc && !matchesId) return false;
      }

      // Severity filtering
      if (severityFilter !== 'ALL' && item.severity !== severityFilter) {
        return false;
      }

      // Status filtering
      if (statusFilter !== 'ALL' && item.status !== statusFilter) {
        return false;
      }

      // Source filtering
      if (sourceFilter === 'IN_APP' && item.source !== 'In-App') return false;
      if (sourceFilter === 'INTERNAL' && item.source !== 'Internal') return false;

      // Type filtering
      if (typeFilter !== 'ALL') {
        if (typeFilter === 'SOS' && !item.type.includes('SOS')) return false;
        if (typeFilter === 'WARNING' && !item.type.includes('WARNING') && !item.type.includes('HAZARD')) return false;
        if (typeFilter === 'DISASTER' && !item.type.includes('DISASTER')) return false;
        if (typeFilter === 'ADVISORY' && !item.type.includes('ADVISORY')) return false;
      }

      return true;
    });
  }, [unifiedAlerts, activeCategoryTab, searchQuery, severityFilter, statusFilter, sourceFilter, typeFilter]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredAlertList.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pagedAlerts = useMemo(() => {
    const startIdx = (safeCurrentPage - 1) * pageSize;
    return filteredAlertList.slice(startIdx, startIdx + pageSize);
  }, [filteredAlertList, safeCurrentPage, pageSize]);

  const startRecord = filteredAlertList.length > 0 ? (safeCurrentPage - 1) * pageSize + 1 : 0;
  const endRecord = Math.min(safeCurrentPage * pageSize, filteredAlertList.length);

  // Time formatter
  const formatTime = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Just now';
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 105px)',
        maxHeight: 'calc(100vh - 105px)',
        gap: '12px',
        color: '#E2E8F0',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        minHeight: 0
      }}
    >
      {/* 1. TOP HEADER & LIVE SUMMARY ROW */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Top Title Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(214, 251, 0, 0.12)',
                border: '1.5px solid rgba(214, 251, 0, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D6FB00'
              }}
            >
              <Radio size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFFFFF', margin: 0, letterSpacing: '-0.01em' }}>
                  Alert Center
                </h1>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '2px 9px',
                    borderRadius: '12px',
                    background: 'rgba(34, 197, 94, 0.15)',
                    border: '1px solid rgba(34, 197, 94, 0.4)',
                    color: '#4ADE80',
                    fontSize: '0.72rem',
                    fontWeight: 700
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#4ADE80',
                      boxShadow: '0 0 8px #4ADE80'
                    }}
                  />
                  Live
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.74rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <RotateCcw size={13} color="#D6FB00" /> Updated: Just now
            </span>
          </div>
        </div>

        {/* 4 Dynamic Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {/* Card 1: Critical */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.14) 0%, rgba(4, 22, 24, 0.92) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              borderRadius: '10px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#EF4444'
                }}
              >
                <AlertTriangle size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#CBD5E1', fontWeight: 600 }}>Critical</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                  {criticalCount}
                </div>
              </div>
            </div>
            {/* Sparkline curve */}
            <svg width="68" height="24" viewBox="0 0 68 24" fill="none">
              <path d="M2 18 C 14 18, 18 6, 30 12 C 42 18, 48 4, 66 8" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Card 2: High */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.14) 0%, rgba(4, 22, 24, 0.92) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: '10px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'rgba(245, 158, 11, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F59E0B'
                }}
              >
                <AlertCircle size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#CBD5E1', fontWeight: 600 }}>High</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                  {highCount}
                </div>
              </div>
            </div>
            {/* Sparkline curve */}
            <svg width="68" height="24" viewBox="0 0 68 24" fill="none">
              <path d="M2 16 C 12 8, 22 20, 34 10 C 46 4, 56 16, 66 12" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Card 3: Active */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.14) 0%, rgba(4, 22, 24, 0.92) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              borderRadius: '10px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'rgba(214, 251, 0, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D6FB00'
                }}
              >
                <Activity size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#CBD5E1', fontWeight: 600 }}>Active</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                  {activeCount}
                </div>
              </div>
            </div>
            {/* Sparkline curve */}
            <svg width="68" height="24" viewBox="0 0 68 24" fill="none">
              <path d="M2 14 C 12 18, 20 6, 32 14 C 44 20, 52 4, 66 10" stroke="#D6FB00" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Card 4: Resolved */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14) 0%, rgba(4, 22, 24, 0.92) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: '10px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#34D399'
                }}
              >
                <CheckCircle2 size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#CBD5E1', fontWeight: 600 }}>Resolved</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                  {resolvedCount}
                </div>
              </div>
            </div>
            {/* Sparkline curve */}
            <svg width="68" height="24" viewBox="0 0 68 24" fill="none">
              <path d="M2 16 C 16 20, 28 6, 44 14 C 54 8, 58 16, 66 6" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* View Switcher Pills */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'alerts', label: 'Alerts', icon: Radio },
            { id: 'advisory', label: 'Advisory', icon: Send },
            { id: 'convoy', label: 'Convoy', icon: Truck },
            { id: 'logs', label: 'Logs', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeCategoryTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategoryTab(tab.id);
                  if (tab.id === 'advisory') {
                    const el = document.getElementById('advisory-input-officer');
                    if (el) el.focus();
                  } else if (tab.id === 'convoy') {
                    const el = document.getElementById('sos-fleet-select-officer');
                    if (el) el.focus();
                  }
                }}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  background: isTabActive
                    ? 'linear-gradient(135deg, rgba(214, 251, 0, 0.16) 0%, rgba(4, 22, 24, 0.92) 100%)'
                    : 'rgba(4, 22, 24, 0.90)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: `1px solid ${isTabActive ? '#D6FB00' : 'rgba(255, 255, 255, 0.1)'}`,
                  color: isTabActive ? '#D6FB00' : '#CBD5E1',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isTabActive ? '0 0 14px rgba(214, 251, 0, 0.22)' : '0 2px 8px rgba(0, 0, 0, 0.25)'
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. TWO-COLUMN WORKSPACE: INDEPENDENT CENTRAL SCROLL + FIXED RIGHT PANEL */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 350px',
          gap: '12px',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden'
        }}
      >
        {/* LEFT / CENTER: ALERT FEED (INDEPENDENT SCROLL) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            overflow: 'hidden',
            background: 'rgba(6, 26, 27, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(32, 201, 189, 0.2)',
            borderRadius: '12px',
            padding: '12px 14px'
          }}
        >
          {/* Feed Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
              flexShrink: 0
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ListFilter size={16} color="#D6FB00" />
              <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                Alert Feed
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {/* Source pills */}
              <div style={{ display: 'flex', background: 'rgba(0, 0, 0, 0.3)', borderRadius: '6px', padding: '2px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'IN_APP', label: 'In-App' },
                  { id: 'INTERNAL', label: 'Internal' }
                ].map((s) => {
                  const isSel = sourceFilter === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSourceFilter(s.id)}
                      style={{
                        padding: '3px 10px',
                        borderRadius: '4px',
                        border: 'none',
                        background: isSel ? '#287A45' : 'transparent',
                        color: isSel ? '#FFFFFF' : '#94A3B8',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              <button
                title="Reset Filters"
                onClick={() => {
                  setSearchQuery('');
                  setSeverityFilter('ALL');
                  setStatusFilter('ALL');
                  setSourceFilter('ALL');
                  setTypeFilter('ALL');
                }}
                style={{
                  padding: '4px 8px',
                  borderRadius: '6px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#94A3B8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Filter size={13} />
              </button>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '10px',
              flexShrink: 0,
              flexWrap: 'wrap'
            }}
          >
            {/* Search Input */}
            <div
              style={{
                flex: '1 1 180px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                padding: '4px 10px'
              }}
            >
              <Search size={13} color="#94A3B8" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts..."
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#FFFFFF',
                  fontSize: '0.74rem',
                  width: '100%'
                }}
              />
            </div>

            {/* Severity Filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              style={{
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                color: '#CBD5E1',
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '4px 8px',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="ALL">Severity ⌵</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                color: '#CBD5E1',
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '4px 8px',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="ALL">Status ⌵</option>
              <option value="ACTIVE">Active</option>
              <option value="ACKNOWLEDGED">Acknowledged</option>
              <option value="RESOLVED">Resolved</option>
            </select>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                color: '#CBD5E1',
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '4px 8px',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="ALL">Type ⌵</option>
              <option value="SOS">SOS Dispatch</option>
              <option value="WARNING">Hazard Warning</option>
              <option value="DISASTER">Disaster</option>
              <option value="ADVISORY">Advisory</option>
            </select>
          </div>

          {/* CRITICAL: INDEPENDENTLY SCROLLABLE FEED CONTAINER */}
          <div
            id="neris-alert-feed-scroll-container"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              paddingRight: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            {pagedAlerts.length === 0 ? (
              <div
                style={{
                  padding: '24px 16px',
                  textAlign: 'center',
                  color: '#94A3B8',
                  fontSize: '0.8rem',
                  border: '1px dashed rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px'
                }}
              >
                No alerts found matching current search or filter criteria.
              </div>
            ) : (
              pagedAlerts.map((item) => {
                const isCritical = item.severity === 'CRITICAL';
                const isHigh = item.severity === 'HIGH';
                const isActive = item.status === 'ACTIVE';
                const isAcked = item.status === 'ACKNOWLEDGED';
                const isResolved = item.status === 'RESOLVED';
                const isExpanded = expandedAlertId === item.id;
                const isAckLoading = actionInProgress[item.id] === 'ack';
                const isResLoading = actionInProgress[item.id] === 'res';

                const accentColor = isResolved ? '#10B981' : isCritical ? '#EF4444' : isHigh ? '#F59E0B' : '#D6FB00';

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleAccordion(item.id)}
                    style={{
                      background: isExpanded ? 'rgba(9, 38, 40, 0.95)' : 'rgba(8, 30, 32, 0.72)',
                      border: `1px solid ${isExpanded ? 'rgba(214, 251, 0, 0.35)' : 'rgba(255, 255, 255, 0.07)'}`,
                      borderLeft: `3px solid ${accentColor}`,
                      borderRadius: '8px',
                      padding: '8px 12px',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                      boxShadow: isExpanded ? '0 4px 16px rgba(0, 0, 0, 0.35)' : 'none'
                    }}
                  >
                    {/* Compact Two-Line Collapsed Layout */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                      {/* Left: Line 1 (Severity badge + Short title) & Line 2 (Incident location) */}
                      <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {/* Line 1: Severity Badge + Short Alert Title */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                          <span
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 800,
                              letterSpacing: '0.4px',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              background: isCritical ? 'rgba(239, 68, 68, 0.16)' : isHigh ? 'rgba(245, 158, 11, 0.16)' : 'rgba(214, 251, 0, 0.14)',
                              color: isCritical ? '#F87171' : isHigh ? '#FBBF24' : '#D6FB00',
                              border: `1px solid ${isCritical ? 'rgba(239, 68, 68, 0.32)' : isHigh ? 'rgba(245, 158, 11, 0.32)' : 'rgba(214, 251, 0, 0.28)'}`,
                              flexShrink: 0
                            }}
                          >
                            {item.severity}
                          </span>

                          <span
                            style={{
                              fontSize: '0.84rem',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {item.shortTitle || item.title}
                          </span>
                        </div>

                        {/* Line 2: Incident Location */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#94A3B8', fontSize: '0.71rem' }}>
                          <MapPin size={11} color="#64748B" style={{ flexShrink: 0 }} />
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.location}
                          </span>
                        </div>
                      </div>

                      {/* Right: Status badge + Relevant Action button + Expand/collapse control */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                        {/* Current Status Badge */}
                        <span
                          style={{
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            padding: '2px 7px',
                            borderRadius: '4px',
                            background: isActive
                              ? 'rgba(239, 68, 68, 0.14)'
                              : isAcked
                              ? 'rgba(245, 158, 11, 0.14)'
                              : 'rgba(16, 185, 129, 0.14)',
                            color: isActive ? '#EF4444' : isAcked ? '#F59E0B' : '#10B981',
                            border: `1px solid ${isActive ? 'rgba(239, 68, 68, 0.28)' : isAcked ? 'rgba(245, 158, 11, 0.28)' : 'rgba(16, 185, 129, 0.28)'}`
                          }}
                        >
                          {item.status === 'ACTIVE' ? 'Active' : item.status === 'ACKNOWLEDGED' ? 'Acknowledged' : 'Resolved'}
                        </span>

                        {/* Relevant Action Button */}
                        {isActive && (
                          <button
                            onClick={(e) => handleAcknowledge(e, item.id)}
                            disabled={isAckLoading || !isCommander}
                            title={isCommander ? "Acknowledge alert" : "Commander authorization required"}
                            style={{
                              padding: '3px 9px',
                              borderRadius: '5px',
                              background: 'transparent',
                              border: '1px solid #F59E0B',
                              color: '#FBBF24',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              cursor: isCommander ? 'pointer' : 'not-allowed',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              opacity: isCommander ? 1 : 0.6,
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <UserCheck size={11} />
                            <span>{isAckLoading ? 'Acking...' : 'Acknowledge'}</span>
                          </button>
                        )}

                        {isAcked && (
                          <button
                            onClick={(e) => handleResolve(e, item.id)}
                            disabled={isResLoading || !isCommander}
                            title={isCommander ? "Resolve incident alert" : "Commander authorization required"}
                            style={{
                              padding: '3px 9px',
                              borderRadius: '5px',
                              background: 'rgba(16, 185, 129, 0.15)',
                              border: '1px solid #10B981',
                              color: '#34D399',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              cursor: isCommander ? 'pointer' : 'not-allowed',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              opacity: isCommander ? 1 : 0.6,
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <CheckCircle2 size={11} />
                            <span>{isResLoading ? 'Resolving...' : 'Resolve'}</span>
                          </button>
                        )}

                        {isResolved && (
                          <span style={{ fontSize: '0.7rem', color: '#34D399', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <CheckCircle2 size={12} />
                            <span>Resolved</span>
                          </span>
                        )}

                        {/* Expand/collapse Chevron Control */}
                        <div
                          style={{
                            color: '#94A3B8',
                            display: 'flex',
                            alignItems: 'center',
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                            padding: '2px'
                          }}
                        >
                          <ChevronDown size={14} />
                        </div>
                      </div>
                    </div>

                    {/* Expandable Alert Details Drawer */}
                    {isExpanded && (
                      <div
                        style={{
                          marginTop: '10px',
                          paddingTop: '10px',
                          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          fontSize: '0.76rem',
                          color: '#CBD5E1'
                        }}
                      >
                        {/* 1. Full Incident Description */}
                        <div>
                          <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '3px' }}>
                            Full Incident Description
                          </div>
                          <p style={{ margin: 0, lineHeight: 1.5, color: '#E2E8F0', fontSize: '0.78rem' }}>
                            {item.message || item.description || item.title}
                          </p>
                        </div>

                        {/* 2. Structured Metadata Grid Chips */}
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                            gap: '8px',
                            background: 'rgba(0, 0, 0, 0.25)',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            border: '1px solid rgba(255, 255, 255, 0.05)'
                          }}
                        >
                          {/* Reference ID */}
                          <div>
                            <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Reference ID</span>
                            <span style={{ color: '#D6FB00', fontWeight: 700, fontSize: '0.74rem' }}>{item.incidentId}</span>
                          </div>

                          {/* Exact Timestamp */}
                          <div>
                            <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Exact Timestamp</span>
                            <span style={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.74rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Clock size={11} color="#94A3B8" /> {formatExactTime(item.createdAt)}
                            </span>
                          </div>

                          {/* Alert Source & Type */}
                          <div>
                            <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Source & Type</span>
                            <span style={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.74rem' }}>
                              {item.sourceOriginal} ({formatType(item.type)})
                            </span>
                          </div>

                          {/* Trapped Information if present */}
                          {item.trapped && (
                            <div>
                              <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Trapped / Casualties</span>
                              <span style={{ color: '#F87171', fontWeight: 700, fontSize: '0.74rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <Users size={11} /> {item.trapped}
                              </span>
                            </div>
                          )}

                          {/* Target Fleet / Vehicle if present */}
                          {item.vehicleId && (
                            <div>
                              <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Assigned Fleet</span>
                              <span style={{ color: '#FBBF24', fontWeight: 700, fontSize: '0.74rem' }}>{item.vehicleId}</span>
                            </div>
                          )}

                          {/* District / Recipient Scope */}
                          {item.district && (
                            <div>
                              <span style={{ color: '#64748B', fontSize: '0.68rem', display: 'block' }}>Operational District</span>
                              <span style={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.74rem' }}>{item.district}</span>
                            </div>
                          )}
                        </div>

                        {/* 3. Resolution Notes and History */}
                        {(item.acknowledgedBy || item.resolvedBy || item.notes) && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '4px',
                              padding: '6px 10px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid rgba(255, 255, 255, 0.06)',
                              fontSize: '0.72rem'
                            }}
                          >
                            <span style={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.68rem', textTransform: 'uppercase' }}>
                              Audit & Resolution History
                            </span>

                            {item.acknowledgedBy && (
                              <div style={{ color: '#F59E0B', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <UserCheck size={12} />
                                <span>Acknowledged by <strong>{item.acknowledgedBy}</strong> {item.acknowledgedAt ? `at ${formatExactTime(item.acknowledgedAt)}` : ''}</span>
                              </div>
                            )}

                            {item.resolvedBy && (
                              <div style={{ color: '#10B981', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <CheckCircle2 size={12} />
                                <span>Resolved by <strong>{item.resolvedBy}</strong> {item.resolvedAt ? `at ${formatExactTime(item.resolvedAt)}` : ''}</span>
                              </div>
                            )}

                            {item.notes && (
                              <div style={{ color: '#CBD5E1', marginTop: '2px' }}>
                                <strong>Resolution Notes:</strong> {item.notes}
                              </div>
                            )}
                          </div>
                        )}

                        {/* 4. Action Row */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingTop: '4px' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveTab('map');
                            }}
                            style={{
                              background: 'rgba(214, 251, 0, 0.12)',
                              border: '1px solid rgba(214, 251, 0, 0.35)',
                              borderRadius: '5px',
                              padding: '4px 10px',
                              color: '#D6FB00',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <Compass size={12} /> View Incident on GIS Map
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom Pagination Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '10px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              marginTop: '4px',
              flexShrink: 0,
              fontSize: '0.72rem',
              color: '#94A3B8'
            }}
          >
            {/* Record range */}
            <div>
              {filteredAlertList.length > 0 ? (
                <span>
                  {startRecord} – {endRecord} of {filteredAlertList.length}
                </span>
              ) : (
                <span>0 alerts</span>
              )}
            </div>

            {/* Pagination Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <button
                disabled={safeCurrentPage <= 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '4px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  color: safeCurrentPage <= 1 ? '#475569' : '#FFFFFF',
                  cursor: safeCurrentPage <= 1 ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.74rem'
                }}
              >
                &lt;
              </button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                const isCur = pageNum === safeCurrentPage;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '4px',
                      border: isCur ? '1px solid #D6FB00' : '1px solid rgba(255, 255, 255, 0.1)',
                      background: isCur ? '#287A45' : 'rgba(0, 0, 0, 0.3)',
                      color: isCur ? '#FFFFFF' : '#CBD5E1',
                      fontWeight: isCur ? 800 : 500,
                      cursor: 'pointer',
                      fontSize: '0.74rem'
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && <span style={{ padding: '0 2px' }}>...</span>}

              <button
                disabled={safeCurrentPage >= totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '4px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  color: safeCurrentPage >= totalPages ? '#475569' : '#FFFFFF',
                  cursor: safeCurrentPage >= totalPages ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.74rem'
                }}
              >
                &gt;
              </button>
            </div>

            {/* Auto-refresh toggle switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>Auto-refresh</span>
              <div
                onClick={() => setAutoRefresh(!autoRefresh)}
                style={{
                  width: '32px',
                  height: '18px',
                  borderRadius: '10px',
                  background: autoRefresh ? '#10B981' : 'rgba(255, 255, 255, 0.2)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease'
                }}
              >
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    position: 'absolute',
                    top: '2px',
                    left: autoRefresh ? '16px' : '2px',
                    transition: 'left 0.2s ease',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.4)'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: OPERATIONAL DISPATCH & DIRECTIVE PANEL (PINNED / STICKY) */}
        <div
          id="neris-right-operational-panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            overflowY: 'auto',
            maxHeight: '100%',
            minHeight: 0
          }}
        >
          {/* 1. Emergency Convoy Dispatch Card */}
          <div
            style={{
              background: 'rgba(6, 26, 27, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.25)'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Siren size={18} color="#EF4444" />
              <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                Emergency Convoy
              </h3>
            </div>

            {/* Target Fleet Selector Dropdown */}
            <div>
              <label htmlFor="sos-fleet-select-officer" style={{ display: 'none' }}>Target Fleet</label>
              <select
                id="sos-fleet-select-officer"
                value={selectedFleetId}
                onChange={(e) => handleFleetChange(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  padding: '7px 10px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {fleets.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.id} • {localizedFleets[f.id]?.[lang]?.category || f.category}
                  </option>
                ))}
              </select>
            </div>

            {/* Large Red Trigger Convoy Button */}
            <button
              onClick={handleManualSOS}
              disabled={sosSubmitting}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#FFFFFF',
                fontSize: '0.8rem',
                fontWeight: 800,
                letterSpacing: '0.3px',
                cursor: sosSubmitting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
                transition: 'all 0.15s ease'
              }}
            >
              <ShieldAlert size={16} />
              <span>{sosSubmitting ? 'Dispatching...' : '+ Trigger Convoy'}</span>
            </button>

            {/* Feedback notifications */}
            {sosFeedback && (
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid #EF4444',
                  color: '#F87171',
                  fontSize: '0.72rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <CheckCircle2 size={13} color="#EF4444" />
                <span>Convoy Dispatched! SDRF & BRO notified.</span>
              </div>
            )}

            {sosError && (
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid #DC2626',
                  color: '#FCA5A5',
                  fontSize: '0.72rem'
                }}
              >
                {sosError}
              </div>
            )}
          </div>

          {/* 2. Target Fleet Directive Details Card */}
          <div
            style={{
              background: 'rgba(6, 26, 27, 0.85)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${currentStatement.badgeColor || 'rgba(32, 201, 189, 0.2)'}`,
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
            }}
          >
            {/* Header with fleet category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: `${currentStatement.badgeColor || '#D6FB00'}22`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: currentStatement.badgeColor || '#D6FB00'
                }}
              >
                <Snowflake size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.64rem', color: '#94A3B8', fontWeight: 600 }}>Target Directive</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#FFFFFF' }}>
                  {localizedFleets[selectedFleetId]?.[lang]?.category || "Medical Escort"}
                </div>
              </div>
            </div>

            {/* Badges row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#CBD5E1'
                }}
              >
                SDRF
              </span>
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'rgba(214, 251, 0, 0.12)',
                  color: '#D6FB00'
                }}
              >
                Cold-chain
              </span>
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'rgba(239, 68, 68, 0.15)',
                  color: '#F87171'
                }}
              >
                High Priority
              </span>
            </div>

            {/* Reason block */}
            <div style={{ paddingTop: '4px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <FileText size={12} /> Reason
              </div>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#E2E8F0', lineHeight: 1.45 }}>
                {currentStatement.reason?.[lang] || currentStatement.reason?.en || "Urgent medical escort required through landslide zone."}
              </p>
            </div>
          </div>

          {/* 3. Advisory Dispatch Card */}
          <div
            style={{
              background: 'rgba(6, 26, 27, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(32, 201, 189, 0.2)',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={16} color="#D6FB00" />
              <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                Advisory Dispatch
              </h3>
            </div>

            {/* Input textarea */}
            <div>
              <label htmlFor="advisory-input-officer" style={{ display: 'none' }}>Advisory Message</label>
              <textarea
                id="advisory-input-officer"
                rows={3}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                placeholder="Enter advisory..."
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  padding: '8px 10px',
                  fontSize: '0.74rem',
                  outline: 'none',
                  resize: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Bright lime / chartreuse action button matching Image 1 */}
            <button
              onClick={handleCustomBroadcast}
              style={{
                width: '100%',
                background: '#A3E635',
                border: 'none',
                borderRadius: '8px',
                padding: '9px 14px',
                color: '#000000',
                fontSize: '0.8rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 3px 12px rgba(163, 230, 53, 0.35)',
                transition: 'all 0.15s ease'
              }}
            >
              <Send size={14} color="#000000" />
              <span>Send Advisory</span>
            </button>

            {/* Advisory status feedback */}
            {sentBroadcastFeedback && (
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid #10B981',
                  color: '#34D399',
                  fontSize: '0.72rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <CheckCircle2 size={13} color="#10B981" />
                <span>Advisory Logged to Command Center!</span>
              </div>
            )}

            {broadcastError && (
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid #DC2626',
                  color: '#FCA5A5',
                  fontSize: '0.72rem'
                }}
              >
                {broadcastError}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
