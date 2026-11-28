import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { getLocalizedCategory, getLocalizedLocation, getLocalizedSeverity, getLocalizedNewsText } from '../data/newsTranslations';
import {
  Globe,
  AlertTriangle,
  CloudRain,
  Truck,
  Waves,
  Mountain,
  Construction,
  Landmark,
  ShieldAlert,
  Package,
  Newspaper,
  RefreshCw,
  ExternalLink,
  BookOpen,
  FileWarning,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Info,
  CheckCircle2,
  UploadCloud,
  X
} from 'lucide-react';

/**
 * 11 Semantic Categories mapped to Lucide Icons
 * Text is kept purely for tooltips and aria-labels (Icon-Only buttons)
 */
const CATEGORIES_LIST = [
  { id: 'ALL', label: 'All Categories', icon: Globe },
  { id: 'DISASTER', label: 'Disaster', icon: AlertTriangle },
  { id: 'WEATHER', label: 'Weather', icon: CloudRain },
  { id: 'ROAD & TRANSPORT', label: 'Road & Transport', icon: Truck },
  { id: 'FLOOD', label: 'Flood', icon: Waves },
  { id: 'LANDSLIDE', label: 'Landslide', icon: Mountain },
  { id: 'INFRASTRUCTURE', label: 'Infrastructure', icon: Construction },
  { id: 'GOVERNMENT ADVISORY', label: 'Govt Advisory', icon: Landmark },
  { id: 'EMERGENCY RESPONSE', label: 'Emergency Response', icon: ShieldAlert },
  { id: 'LOGISTICS', label: 'Logistics', icon: Package },
  { id: 'GENERAL', label: 'General', icon: Newspaper }
];

const LOCATIONS_LIST = [
  'ALL NER',
  'ASSAM',
  'ARUNACHAL PRADESH',
  'MEGHALAYA',
  'MANIPUR',
  'MIZORAM',
  'NAGALAND',
  'TRIPURA',
  'SIKKIM'
];

export const NewsCenter = () => {
  const { lang, stateFilter, setStateFilter, setActiveTab, addIncidentReport, user } = useApp();

  const isCitizen = Boolean(
    user?.isPublic ||
    user?.role?.toLowerCase().includes('citizen') ||
    user?.role?.toLowerCase().includes('tourist')
  );

  // Filter State
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedLocation, setSelectedLocation] = useState(() => {
    return stateFilter && stateFilter !== 'all' ? stateFilter.toUpperCase() : 'ALL NER';
  });
  const [selectedSeverity, setSelectedSeverity] = useState('ALL');
  const [selectedLanguage, setSelectedLanguage] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');

  // Pagination State (Default 6 articles per page)
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 6;

  // Data State
  const [articlesList, setArticlesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastRetrievedAt, setLastRetrievedAt] = useState(null);
  const [errorNotice, setErrorNotice] = useState(null);
  const [refreshNotice, setRefreshNotice] = useState(false);

  // Modal State
  const [activeArticleModal, setActiveArticleModal] = useState(null);
  const [aiSummaryData, setAiSummaryData] = useState(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [leadNotice, setLeadNotice] = useState(null);

  // Upload News Bulletin Modal State (for Officer operations)
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isSubmittingNews, setIsSubmittingNews] = useState(false);
  const [uploadSuccessNotice, setUploadSuccessNotice] = useState(null);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    summary: '',
    location: 'ASSAM',
    category: 'DISASTER',
    severity: 'HIGH',
    source: 'BRO Project Command Desk',
    source_url: '',
    original_language: 'en',
    image_url: '/images/news/landslide.jpg'
  });

  // Synchronize global stateFilter with news location filter
  useEffect(() => {
    if (stateFilter && stateFilter !== 'all') {
      setSelectedLocation(stateFilter.toUpperCase());
    }
  }, [stateFilter]);

  // Reset pagination to page 1 whenever any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedLocation, selectedSeverity, selectedLanguage, sortBy]);

  // Merge user uploaded news from localStorage
  const getMergedArticles = useCallback((baseList = []) => {
    try {
      const savedStr = localStorage.getItem('neris_user_uploaded_news');
      if (savedStr) {
        const userNews = JSON.parse(savedStr);
        if (Array.isArray(userNews) && userNews.length > 0) {
          const userIds = new Set(userNews.map(u => u.id));
          return [...userNews, ...baseList.filter(b => !userIds.has(b.id))];
        }
      }
    } catch { }
    return baseList;
  }, []);

  // HTML stripping & text cleanup
  const stripHtmlTags = (rawStr = '') => {
    if (!rawStr) return '';
    return String(rawStr)
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  };

  // Clean summaries: remove repetitive boilerplate prefixes and headline echoes
  const cleanSummary = (rawStr = '', rawTitle = '') => {
    if (!rawStr) return 'Regional disaster intelligence and transit assessment.';
    let clean = stripHtmlTags(rawStr);
    clean = clean.replace(/^Regional disaster & logistics update published by [^.]+ regarding /i, '');
    clean = clean.replace(/^Regional disaster & logistics update regarding /i, '');
    clean = clean.replace(/^Regional disaster & logistics update published by [^.]+ \./i, '');
    clean = clean.trim();

    const normClean = clean.replace(/[.:\-–—,\s]/g, '').toLowerCase();
    const normTitle = String(rawTitle).replace(/[.:\-–—,\s]/g, '').toLowerCase();
    if (!clean || normClean === normTitle || normClean.startsWith(normTitle) || normTitle.startsWith(normClean)) {
      return 'Official transit intelligence and situation report for the affected regional corridor.';
    }
    return clean;
  };

  // Human-readable date formatting (NO raw UTC timestamps)
  const formatDisplayDate = (dateVal) => {
    if (!dateVal) return 'Recent';
    if (typeof dateVal === 'string' && (dateVal.includes('ago') || dateVal.includes('Just now') || dateVal.includes('Recent'))) {
      return dateVal;
    }
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return String(dateVal);
      return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return String(dateVal);
    }
  };

  // Human-readable sync timestamp
  const formatSyncTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    if (typeof timestamp === 'string' && !timestamp.includes('T')) return timestamp;
    try {
      const d = new Date(timestamp);
      if (isNaN(d.getTime())) return timestamp;
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return timestamp;
    }
  };

  // Image integrity resolver
  const resolveNewsImage = (title = '', summary = '', category = '', image_url = null) => {
    if (image_url && image_url.startsWith('http') && !image_url.includes('photo-1464822759023') && !image_url.includes('photo-1506744038136')) {
      return image_url;
    }
    if (image_url && image_url.startsWith('/images/')) return image_url;

    const text = (title + ' ' + summary + ' ' + category).toLowerCase();

    if (text.includes('landslide') || text.includes('rockfall') || text.includes('debris') || text.includes('mudslide') || text.includes('sela pass')) {
      return '/images/news/landslide.jpg';
    }
    if (text.includes('flood') || text.includes('inundation') || text.includes('brahmaputra') || text.includes('teesta') || text.includes('waterlog')) {
      return '/images/news/flood.jpg';
    }
    if (text.includes('bro') || text.includes('clearance') || text.includes('excavator') || text.includes('bulldozer') || text.includes('road')) {
      return '/images/news/road_clearing.jpg';
    }
    if (text.includes('truck') || text.includes('convoy') || text.includes('freight') || text.includes('vaccine') || text.includes('logistics')) {
      return '/images/news/truck_convoy.jpg';
    }
    if (text.includes('bridge') || text.includes('washout') || text.includes('collapse') || text.includes('structure')) {
      return '/images/news/bridge_damage.jpg';
    }
    if (text.includes('rain') || text.includes('monsoon') || text.includes('imd') || text.includes('weather') || text.includes('cloudburst')) {
      return '/images/news/heavy_rain.jpg';
    }

    return '/images/news/landslide.jpg';
  };

  // Resolve direct source URL
  const resolveSourceUrl = (article) => {
    if (!article) return 'https://news.google.com';
    const rawUrl = article.source_url || article.url || article.link || article.original_url || '';
    if (rawUrl && (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) && rawUrl !== '#' && !rawUrl.includes('example.com')) {
      return rawUrl;
    }
    const cleanTitle = (typeof article.title === 'string' ? article.title : (article.title?.en || article.title || 'Northeast India disaster news'))
      .replace(/[:\-–—()\[\]"'’`]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const locationTag = (article.state || article.location || 'Northeast India').replace(/ALL/gi, '').trim();
    const stopWords = new Set(['and', 'or', 'in', 'the', 'near', 'of', 'to', 'for', 'with', 'a', 'an', 'at', 'by', 'on', 'from', 'is', 'are']);
    const keywords = cleanTitle.split(' ')
      .filter(w => w.length > 2 && !stopWords.has(w.toLowerCase()))
      .slice(0, 4)
      .join(' ');

    const query = encodeURIComponent(`${keywords} ${locationTag}`.trim());
    return `https://news.google.com/search?q=${query}&hl=en-IN&gl=IN&ceid=IN:en`;
  };

  // Fetch news feed from backend API
  const fetchNewsFeed = useCallback(async (forceRefresh = false, silent = false) => {
    if (!silent) setIsLoading(true);
    setErrorNotice(null);

    const response = await api.getNewsFeed({
      category: selectedCategory,
      location: selectedLocation,
      severity: selectedSeverity,
      language: 'ALL',
      sortBy: sortBy,
      isDemo: false,
      refresh: forceRefresh
    });

    if (!silent) setIsLoading(false);

    if (response && response.status !== 'ERROR' && response.is_live_available !== false) {
      setArticlesList(getMergedArticles(response.articles || []));
      setLastRetrievedAt(response.retrieved_at || new Date().toLocaleTimeString());

      if (forceRefresh && !silent) {
        setRefreshNotice(true);
        setTimeout(() => setRefreshNotice(false), 3000);
      }
    } else if (!silent) {
      setArticlesList(getMergedArticles([]));
      setErrorNotice('Live news feed is currently unavailable. Click Refresh to retry.');
    }
  }, [selectedCategory, selectedLocation, selectedSeverity, sortBy, lang, getMergedArticles]);

  useEffect(() => {
    fetchNewsFeed(true, false);
    const ONE_MINUTE_MS = 60 * 1000;
    const intervalId = setInterval(() => {
      fetchNewsFeed(true, true);
    }, ONE_MINUTE_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchNewsFeed(true, true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchNewsFeed]);

  const handleManualRefresh = () => {
    fetchNewsFeed(true, false);
  };

  // Severity styling with Soft UI semantic tokens
  const getSeverityStyle = (sev) => {
    const s = String(sev || '').toUpperCase();
    if (s === 'CRITICAL') {
      return {
        bg: '#FEF2F2',
        text: '#B91C1C',
        border: '1px solid #FECACA',
        label: 'CRITICAL'
      };
    }
    if (s === 'HIGH') {
      return {
        bg: '#FFF0E6',
        text: '#EA580C',
        border: '1px solid #FED7AA',
        label: 'HIGH'
      };
    }
    if (s === 'MODERATE') {
      return {
        bg: '#FFF7D6',
        text: '#854D0E',
        border: '1px solid #FDE68A',
        label: 'MODERATE'
      };
    }
    return {
      bg: '#EAF1E8',
      text: '#287A45',
      border: '1px solid rgba(40, 122, 69, 0.25)',
      label: 'NORMAL'
    };
  };

  // Compact language indicator
  const getLanguageBadge = (langCode) => {
    const code = (langCode || 'en').toLowerCase();
    switch (code) {
      case 'as': return { label: 'অসমীয়া', bg: '#FFF7D6', color: '#854D0E', border: '#FDE68A' };
      case 'bn': return { label: 'বাংলা', bg: '#EAF1E8', color: '#287A45', border: 'rgba(40, 122, 69, 0.25)' };
      case 'hi': return { label: 'हिंदी', bg: '#FFF0E6', color: '#C2410C', border: '#FED7AA' };
      case 'mn': return { label: 'ꯃꯩꯇꯩꯂꯣꯟ', bg: '#F3E8FF', color: '#7E22CE', border: '#E9D5FF' };
      default: return { label: 'EN', bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' };
    }
  };

  // Optional Bedrock / AI factual summary generator
  const handleGenerateAiSummary = async (articleId) => {
    setIsGeneratingAi(true);
    const summaryRes = await api.getArticleAISummary(articleId, activeArticleModal);
    setIsGeneratingAi(false);
    if (summaryRes) {
      setAiSummaryData(summaryRes);
    }
  };

  // Convert news article to Unverified Report for Field Investigation
  const handleConvertToOperationalLead = async (article) => {
    await api.convertToUnverifiedReport(article.id);
    const unverifiedLead = {
      title: `[Unverified External Report] ${article.title}`,
      type: article.category === 'FLOOD' ? 'flood' : (article.category === 'LANDSLIDE' ? 'landslide' : 'roadblock'),
      severity: article.severity || 'HIGH',
      state: (article.location || 'ASSAM').toLowerCase(),
      locationName: `${article.location} Corridor (Source: ${article.source})`,
      lat: 26.1445,
      lng: 91.7362,
      description: `UNVERIFIED EXTERNAL REPORT — Requires commander verification.\nSource: ${article.source}\nPublished: ${article.published_at}\n\nHeadline: ${article.title}\nSummary: ${article.summary}`,
      reporter: `Unverified External Report (${article.source})`,
      photoUrl: resolveNewsImage(article.title, article.summary, article.category, article.image_url)
    };

    addIncidentReport(unverifiedLead);
    setLeadNotice(article.id);
    setTimeout(() => {
      setLeadNotice(null);
      setActiveArticleModal(null);
      setActiveTab('incidents');
    }, 1200);
  };

  // Upload handler for Officer operations
  const handleUploadNewsSubmit = async (e) => {
    e.preventDefault();
    if (!uploadForm.title.trim() || !uploadForm.summary.trim()) return;
    setIsSubmittingNews(true);

    const res = await api.uploadNewsArticle(uploadForm);
    setIsSubmittingNews(false);

    const uploadedArticle = (res && res.article) ? res.article : {
      id: 'USER-PUB-' + Date.now(),
      title: uploadForm.title,
      summary: uploadForm.summary,
      location: uploadForm.location || 'ASSAM',
      category: uploadForm.category || 'DISASTER',
      severity: uploadForm.severity || 'HIGH',
      source: uploadForm.source || 'BRO Project Command Desk',
      source_url: uploadForm.source_url ? uploadForm.source_url.trim() : null,
      published_at: 'Just now',
      retrieved_at: new Date().toLocaleTimeString(),
      image_url: uploadForm.image_url || '/images/news/landslide.jpg',
      relevance_score: 99
    };

    try {
      const savedStr = localStorage.getItem('neris_user_uploaded_news');
      const existing = savedStr ? JSON.parse(savedStr) : [];
      const updated = [uploadedArticle, ...existing.filter(a => a.id !== uploadedArticle.id)];
      localStorage.setItem('neris_user_uploaded_news', JSON.stringify(updated));
    } catch { }

    setArticlesList(prev => [uploadedArticle, ...prev.filter(a => a.id !== uploadedArticle.id)]);
    setUploadSuccessNotice('Field News Bulletin Uploaded & Published Live!');
    setShowUploadModal(false);
    setUploadForm({
      title: '',
      summary: '',
      location: 'ASSAM',
      category: 'DISASTER',
      severity: 'HIGH',
      source: 'BRO Project Command Desk',
      source_url: '',
      original_language: 'en',
      image_url: '/images/news/landslide.jpg'
    });
    setTimeout(() => setUploadSuccessNotice(null), 5000);
  };

  // Filtered, deduplicated and sorted master articles list
  const displayArticles = useMemo(() => {
    let list = articlesList;

    if (selectedCategory && selectedCategory !== 'ALL') {
      list = list.filter(art => {
        const c = (art.category || '').toUpperCase();
        const normTarget = selectedCategory.replace('&', '').replace(/\s+/g, '');
        const normArticle = c.replace('&', '').replace(/\s+/g, '').replace(/_/g, '');
        return normArticle === normTarget || c === selectedCategory;
      });
    }

    if (selectedLocation && selectedLocation !== 'ALL NER') {
      list = list.filter(art => {
        const loc = (art.location || art.state || '').toUpperCase();
        return loc === selectedLocation || selectedLocation.includes(loc);
      });
    }

    if (selectedSeverity && selectedSeverity !== 'ALL') {
      list = list.filter(art => (art.severity || 'LOW').toUpperCase() === selectedSeverity);
    }

    if (selectedLanguage && selectedLanguage !== 'ALL') {
      list = list.filter(art => (art.original_language || 'en').toLowerCase() === selectedLanguage.toLowerCase());
    }

    // Deduplication of identical articles
    const seen = new Set();
    list = list.filter(art => {
      const titleStr = typeof art.title === 'string' ? art.title : (art.title?.en || '');
      const key = (art.source_url || titleStr).trim().toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'language') {
        const order = { as: 1, bn: 2, hi: 3, mn: 4, en: 5 };
        const langA = (a.original_language || 'en').toLowerCase();
        const langB = (b.original_language || 'en').toLowerCase();
        return (order[langA] || 99) - (order[langB] || 99);
      }
      if (sortBy === 'newest') {
        const timeA = new Date(a.published_at || a.published_timestamp || 0).getTime() || 0;
        const timeB = new Date(b.published_at || b.published_timestamp || 0).getTime() || 0;
        return timeB - timeA;
      }
      if (sortBy === 'severity') {
        const sevRank = { CRITICAL: 4, HIGH: 3, MODERATE: 2, LOW: 1 };
        return (sevRank[b.severity] || 0) - (sevRank[a.severity] || 0);
      }
      return (b.relevance_score || 0) - (a.relevance_score || 0);
    });
  }, [articlesList, selectedCategory, selectedLocation, selectedSeverity, selectedLanguage, sortBy]);

  // Featured article is separated and NEVER duplicated into the regular paginated feed
  const featuredArticle = displayArticles.length > 0 ? displayArticles[0] : null;
  const feedArticles = displayArticles.length > 1 ? displayArticles.slice(1) : [];

  // Pagination calculation
  const totalPages = Math.ceil(feedArticles.length / PAGE_SIZE) || 1;
  const paginatedArticles = feedArticles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div
      className="citizen-portal-canvas"
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '16px 20px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: 'transparent',
        color: '#F7F8F2',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
      }}
    >
      {/* ================================================================== */}
      {/* SECTION 1: HEADER & FILTER NAVIGATION CONTAINER                    */}
      {/* ================================================================== */}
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
        {/* 1. MINIMAL NEWS HEADER */}
        <header
          className="soft-surface neris-card"
          style={{
            padding: '18px 24px',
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
          {/* Left: Heading & Dynamic Article Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              className="soft-well"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#287A45',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <Newspaper size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1
                  style={{
                    fontSize: 'clamp(1.35rem, 2.4vw, 1.65rem)',
                    fontWeight: 800,
                    margin: 0,
                    color: '#082B29',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2
                  }}
                >
                  Regional News
                </h1>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'var(--news-light-green, #EAF1E8)',
                    color: 'var(--news-green, #287A45)',
                    border: '1px solid rgba(40, 122, 69, 0.25)'
                  }}
                >
                  {displayArticles.length} Reports
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {!isCitizen && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="soft-button"
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: '#082B29',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <UploadCloud size={14} color="#287A45" />
                <span>Upload Bulletin</span>
              </button>
            )}

            {/* Sync Button: ONLY "Sync" */}
            <button
              onClick={handleManualRefresh}
              disabled={isLoading}
              className="soft-button"
              style={{
                padding: '8px 18px',
                borderRadius: '12px',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                color: '#082B29',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: isLoading
                  ? 'inset 0 1px 3px rgba(8, 43, 41, 0.12)'
                  : '0 2px 8px rgba(8, 43, 41, 0.04)',
                transition: 'all 0.15s ease'
              }}
              title="Synchronize live regional news feed"
            >
              <RefreshCw size={13} className={isLoading ? 'spin-animation' : ''} />
              <span>{isLoading ? 'Syncing...' : 'Sync'}</span>
            </button>
          </div>
        </header>

        {/* Notifications */}
        {uploadSuccessNotice && (
          <div
            style={{
              padding: '10px 16px',
              borderRadius: '12px',
              background: 'var(--news-light-green, #EAF1E8)',
              border: '1px solid rgba(40, 122, 69, 0.25)',
              color: 'var(--news-green, #287A45)',
              fontSize: '0.80rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} />
            <span>{uploadSuccessNotice}</span>
          </div>
        )}

        {refreshNotice && (
          <div
            style={{
              padding: '10px 16px',
              borderRadius: '12px',
              background: 'var(--news-light-green, #EAF1E8)',
              border: '1px solid rgba(40, 122, 69, 0.25)',
              color: 'var(--news-green, #287A45)',
              fontSize: '0.80rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} />
            <span>Regional news feed synchronized with latest IMD, BRO and SDMA reports.</span>
          </div>
        )}

        {errorNotice && (
          <div
            style={{
              padding: '10px 16px',
              borderRadius: '12px',
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#B91C1C',
              fontSize: '0.80rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <span>⚠️ {errorNotice}</span>
            <button
              onClick={handleManualRefresh}
              style={{
                background: '#B91C1C',
                color: '#FFFFFF',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.72rem',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* ================================================================== */}
        {/* 2. ICON-ONLY CATEGORY NAVIGATION (NO TEXT, NO HORIZONTAL SCROLL)   */}
        {/* ================================================================== */}
        <section
          className="soft-surface"
          style={{
            padding: '16px 20px',
            background: '#F7F8F2',
            borderRadius: '16px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            border: '1px solid rgba(8, 43, 41, 0.10)'
          }}
          aria-label="News Categories Navigation"
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            {CATEGORIES_LIST.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const IconComponent = cat.icon;
              const categoryLabel = getLocalizedCategory(cat.id, lang);

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  title={categoryLabel}
                  aria-label={categoryLabel}
                  className={`neris-card-interactive ${isSelected ? 'neris-card-selected' : ''}`}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                    background: isSelected ? '#082B29' : '#FFFFFF',
                    color: isSelected ? '#D6FB00' : '#718477',
                    border: isSelected
                      ? '2px solid #D6FB00'
                      : '1px solid rgba(8, 43, 41, 0.10)',
                    boxShadow: isSelected
                      ? '0 0 0 2px rgba(214, 251, 0, 0.35), 0 4px 12px rgba(8, 43, 41, 0.15)'
                      : '0 2px 6px rgba(8, 43, 41, 0.04)',
                    transition: 'all 0.18s ease'
                  }}
                >
                  <IconComponent size={20} />
                </button>
              );
            })}
          </div>
        </section>

        {/* ================================================================== */}
        {/* 3. PROPERLY ARRANGED FILTER TOOLBAR (RESPONSIVE GRID)              */}
        {/* ================================================================== */}
        <section
          className="soft-surface"
          style={{
            padding: '16px 20px',
            background: '#F7F8F2',
            borderRadius: '16px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          {/* Row 1: Location, Severity, Language */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px'
            }}
          >
            {/* Location Filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase' }}>
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedLocation(val);
                  if (val !== 'ALL NER') {
                    setStateFilter(val.toLowerCase());
                  } else {
                    setStateFilter('all');
                  }
                }}
                style={{
                  height: '38px',
                  padding: '0 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  background: '#FFFFFF',
                  color: '#082B29',
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  cursor: 'pointer'
                }}
              >
                {LOCATIONS_LIST.map((loc) => (
                  <option key={loc} value={loc}>
                    {getLocalizedLocation(loc, lang)}
                  </option>
                ))}
              </select>
            </div>

            {/* Severity Filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase' }}>
                Severity
              </label>
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                style={{
                  height: '38px',
                  padding: '0 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  background: '#FFFFFF',
                  color: '#082B29',
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  cursor: 'pointer'
                }}
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MODERATE">Moderate</option>
                <option value="LOW">Normal / Low</option>
              </select>
            </div>

            {/* Language Filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase' }}>
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{
                  height: '38px',
                  padding: '0 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  background: '#FFFFFF',
                  color: '#082B29',
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  cursor: 'pointer'
                }}
              >
                <option value="ALL">All Languages</option>
                <option value="en">English</option>
                <option value="as">অসমীয়া (Assamese)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="mn">ꯃꯩꯇꯩꯂꯣꯟ (Manipuri)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Sort By */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '220px' }}>
              <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                Sort By:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  height: '36px',
                  flex: 1,
                  maxWidth: '320px',
                  padding: '0 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  background: '#FFFFFF',
                  color: '#082B29',
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  cursor: 'pointer'
                }}
              >
                <option value="relevance">Most Relevant (NERIS Score)</option>
                <option value="newest">Newest First</option>
                <option value="severity">Highest Severity</option>
                <option value="language">By Language</option>
              </select>
            </div>

            {(selectedCategory !== 'ALL' || selectedLocation !== 'ALL NER' || selectedSeverity !== 'ALL' || selectedLanguage !== 'ALL') && (
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSelectedLocation('ALL NER');
                  setSelectedSeverity('ALL');
                  setSelectedLanguage('ALL');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#287A45',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        </section>
      </section>

      {/* ================================================================== */}
      {/* SECTION 2: ARTICLES FEED & PAGINATION CONTAINER                    */}
      {/* ================================================================== */}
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
          gap: '20px'
        }}
      >

        {/* ================================================================== */}
        {/* 4. COMPACT SYNC & FEED STATUS INFORMATION                          */}
        {/* ================================================================== */}
        <div
          className="soft-well"
          style={{
            padding: '10px 18px',
            borderRadius: '14px',
            background: '#FFFFFF',
            boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
            border: '1px solid rgba(8, 43, 41, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.76rem'
          }}
        >
          {/* Left: Concise Source Disclaimer */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#718477' }}
            title="External reports are informational and should be independently verified with official disaster authorities."
          >
            <Info size={15} color="#854D0E" />
            <span style={{ fontWeight: 600 }}>
              External reports · Verify official advisories.
            </span>
          </div>

          {/* Right: Sync Status & Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '6px',
                background: 'var(--news-light-green, #EAF1E8)',
                color: 'var(--news-green, #287A45)',
                border: '1px solid rgba(40, 122, 69, 0.25)',
                fontWeight: 800,
                fontSize: '0.70rem'
              }}
            >
              Scheduled Sync: Active
            </span>
            <span style={{ color: '#718477', fontSize: '0.72rem' }}>
              Updated {formatSyncTime(lastRetrievedAt)}
            </span>
            <span style={{ fontWeight: 800, color: 'var(--news-green, #287A45)', fontSize: '0.74rem' }}>
              {displayArticles.length} articles found
            </span>
          </div>
        </div>

        {/* ================================================================== */}
        {/* 5. ONE FEATURED NEWS ARTICLE (NOT REPEATED IN REGULAR FEED)        */}
        {/* ================================================================== */}
        {featuredArticle && !isLoading && (
          <section
            className="soft-surface neris-card-interactive"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '22px',
              position: 'relative'
            }}
            aria-label="Featured News Story"
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
                alignItems: 'center'
              }}
            >
              {/* Story Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Badges Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'var(--news-green, #287A45)',
                      color: '#FFFFFF',
                      letterSpacing: '0.04em'
                    }}
                  >
                    FEATURED
                  </span>
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '6px',
                      ...getSeverityStyle(featuredArticle.severity)
                    }}
                  >
                    {getLocalizedCategory(featuredArticle.category, lang)} · {getLocalizedSeverity(featuredArticle.severity, lang)}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: '#718477', fontWeight: 700 }}>
                    📍 {getLocalizedLocation(featuredArticle.location, lang)}
                  </span>
                  {featuredArticle.original_language && (
                    <span
                      style={{
                        fontSize: '0.64rem',
                        fontWeight: 800,
                        padding: '2px 6px',
                        borderRadius: '4px',
                        ...getLanguageBadge(featuredArticle.original_language)
                      }}
                    >
                      {getLanguageBadge(featuredArticle.original_language).label}
                    </span>
                  )}
                </div>

                {/* Headline */}
                <h2
                  onClick={() => setActiveArticleModal(featuredArticle)}
                  style={{
                    fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                    fontWeight: 800,
                    color: '#082B29',
                    lineHeight: 1.35,
                    margin: 0,
                    cursor: 'pointer'
                  }}
                >
                  {stripHtmlTags(getLocalizedNewsText(featuredArticle.title, lang))}
                </h2>

                {/* Clean Summary (no title repetition, no boilerplate) */}
                <p style={{ fontSize: '0.82rem', color: '#718477', lineHeight: 1.5, margin: 0 }}>
                  {cleanSummary(getLocalizedNewsText(featuredArticle.summary, lang), featuredArticle.title)}
                </p>

                {/* Publisher & Clean Publication Date */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.74rem', color: '#718477' }}>
                  <span>Source: <strong style={{ color: '#082B29' }}>{featuredArticle.source}</strong></span>
                  <span>•</span>
                  <span>{formatDisplayDate(featuredArticle.published_at)}</span>
                </div>

                {/* Compact Action Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
                  <button
                    onClick={() => setActiveArticleModal(featuredArticle)}
                    className="soft-button neris-btn-primary"
                    style={{
                      padding: '8px 18px',
                      borderRadius: '10px',
                      background: '#287A45',
                      color: '#FFFFFF',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(40, 122, 69, 0.25)'
                    }}
                  >
                    <BookOpen size={14} />
                    <span>Read Story</span>
                  </button>

                  <a
                    href={resolveSourceUrl(featuredArticle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="soft-button"
                    style={{
                      padding: '8px 14px',
                      borderRadius: '10px',
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 43, 41, 0.10)',
                      color: '#082B29',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <ExternalLink size={13} color="#287A45" />
                    <span>Source</span>
                  </a>

                  <button
                    onClick={() => handleConvertToOperationalLead(featuredArticle)}
                    className="soft-button"
                    style={{
                      padding: '8px 12px',
                      borderRadius: '10px',
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 43, 41, 0.10)',
                      color: '#854D0E',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      cursor: 'pointer'
                    }}
                    title="Flag as Unverified Report for Field Investigation"
                  >
                    <FileWarning size={13} color="#D97706" />
                    <span>Investigate</span>
                  </button>
                </div>
              </div>

              {/* Featured Image (NO Score overlay!) */}
              <div
                onClick={() => setActiveArticleModal(featuredArticle)}
                style={{
                  position: 'relative',
                  height: '210px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.08)'
                }}
              >
                <img
                  src={resolveNewsImage(featuredArticle.title, featuredArticle.summary, featuredArticle.category, featuredArticle.image_url)}
                  alt={featuredArticle.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/news/landslide.jpg'; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </section>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div
            className="soft-surface"
            style={{
              padding: '40px',
              textAlign: 'center',
              color: '#718477',
              background: '#F7F8F2',
              borderRadius: '16px',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)'
            }}
          >
            <RefreshCw size={28} className="spin-animation" style={{ margin: '0 auto 10px', color: 'var(--news-green, #287A45)' }} />
            <p style={{ fontWeight: 700, margin: 0 }}>Fetching Regional Intelligence Feed...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && displayArticles.length === 0 && (
          <div
            className="soft-surface"
            style={{
              padding: '40px 24px',
              textAlign: 'center',
              color: '#718477',
              background: '#F7F8F2',
              borderRadius: '16px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <FileWarning size={36} color="#718477" style={{ margin: '0 auto 10px' }} />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#082B29', margin: 0 }}>
              No Matching News Reports
            </h3>
            <p style={{ fontSize: '0.80rem', margin: '6px 0 16px', color: '#718477' }}>
              No reports matched your selected category, location, or severity filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSelectedLocation('ALL NER');
                setSelectedSeverity('ALL');
                setSelectedLanguage('ALL');
              }}
              className="soft-button"
              style={{
                padding: '8px 18px',
                borderRadius: '10px',
                background: '#082B29',
                color: '#D6FB00',
                fontSize: '0.78rem',
                fontWeight: 800,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* ================================================================== */}
        {/* 6. CLEAN ARTICLE GRID (2 COLUMNS ON DESKTOP, 1 ON MOBILE)          */}
        {/* ================================================================== */}
        {!isLoading && paginatedArticles.length > 0 && (
          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
              gap: '20px'
            }}
            aria-label="Regional News Articles"
          >
            {paginatedArticles.map((article) => {
              const isLeadAdded = leadNotice === article.id;
              const langBadge = getLanguageBadge(article.original_language);
              const headline = stripHtmlTags(getLocalizedNewsText(article.title, lang));
              const summaryText = cleanSummary(getLocalizedNewsText(article.summary, lang), headline);

              return (
                <article
                  key={article.id}
                  className="soft-surface neris-card-interactive"
                  onClick={() => setActiveArticleModal(article)}
                  style={{
                    background: '#F7F8F2',
                    borderRadius: '16px',
                    boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
                    border: '1px solid rgba(8, 43, 41, 0.10)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div>
                    {/* Top Metadata Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.62rem',
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            ...getSeverityStyle(article.severity)
                          }}
                        >
                          {getLocalizedCategory(article.category, lang)} · {getLocalizedSeverity(article.severity, lang)}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: '#718477', fontWeight: 600 }}>
                          📍 {getLocalizedLocation(article.location, lang)}
                        </span>
                      </div>

                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          ...langBadge
                        }}
                      >
                        {langBadge.label}
                      </span>
                    </div>

                    {/* Article Image (NO Score overlay!) */}
                    <div
                      style={{
                        height: '170px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        marginBottom: '12px',
                        boxShadow: '0 2px 6px rgba(8, 43, 41, 0.06)'
                      }}
                    >
                      <img
                        src={resolveNewsImage(article.title, article.summary, article.category, article.image_url)}
                        alt={headline}
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/news/landslide.jpg'; }}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    {/* Headline */}
                    <h3
                      style={{
                        fontSize: '0.98rem',
                        fontWeight: 800,
                        color: '#082B29',
                        lineHeight: 1.35,
                        margin: '0 0 6px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {headline}
                    </h3>

                    {/* Summary */}
                    <p
                      style={{
                        fontSize: '0.78rem',
                        color: '#718477',
                        lineHeight: 1.45,
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {summaryText}
                    </p>
                  </div>

                  {/* Bottom Metadata & Actions */}
                  <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(8, 43, 41, 0.10)' }}>
                    {/* Publisher & Clean Publication Date (NO Raw UTC Timestamps!) */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', color: '#718477', marginBottom: '10px' }}>
                      <span style={{ fontWeight: 700, color: '#082B29' }}>{article.source}</span>
                      <span>{formatDisplayDate(article.published_at)}</span>
                    </div>

                    {/* Compact Action Buttons */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveArticleModal(article);
                        }}
                        className="soft-button neris-btn-primary"
                        style={{
                          flex: 1,
                          height: '34px',
                          borderRadius: '10px',
                          background: '#287A45',
                          color: '#FFFFFF',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(40, 122, 69, 0.25)'
                        }}
                      >
                        <BookOpen size={13} />
                        <span>Read Story</span>
                      </button>

                      <a
                        href={resolveSourceUrl(article)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="soft-button"
                        style={{
                          height: '34px',
                          padding: '0 12px',
                          borderRadius: '10px',
                          background: '#FFFFFF',
                          border: '1px solid rgba(8, 43, 41, 0.10)',
                          color: '#082B29',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          textDecoration: 'none'
                        }}
                      >
                        <ExternalLink size={13} color="#287A45" />
                        <span>Source</span>
                      </a>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConvertToOperationalLead(article);
                        }}
                        className="soft-button"
                        style={{
                          height: '34px',
                          padding: '0 10px',
                          borderRadius: '10px',
                          background: isLeadAdded ? 'var(--news-light-green, #EAF1E8)' : '#FFFFFF',
                          border: `1px solid ${isLeadAdded ? 'rgba(40, 122, 69, 0.25)' : 'rgba(8, 43, 41, 0.10)'}`,
                          color: isLeadAdded ? 'var(--news-green, #287A45)' : '#854D0E',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          cursor: 'pointer'
                        }}
                        title="Flag as Unverified Report for Field Investigation"
                      >
                        {isLeadAdded ? <CheckCircle2 size={13} /> : <FileWarning size={13} color="#D97706" />}
                        <span>{isLeadAdded ? 'Logged' : 'Investigate'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* ================================================================== */}
        {/* 7. NUMBERED PAGINATION CONTROLS (6 ARTICLES / PAGE)                */}
        {/* ================================================================== */}
        {!isLoading && feedArticles.length > PAGE_SIZE && (
          <nav
            aria-label="News Page Navigation"
            className="soft-surface"
            style={{
              padding: '14px 20px',
              borderRadius: '16px',
              background: '#F7F8F2',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px'
            }}
          >
            {/* Article count summary */}
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#718477' }}>
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, feedArticles.length)} of {feedArticles.length} reports
            </span>

            {/* Numbered Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {/* Previous Button */}
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Go to previous page"
                className="soft-button"
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  background: '#FFFFFF',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: currentPage === 1 ? '#9CA3AF' : '#082B29',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  opacity: currentPage === 1 ? 0.5 : 1
                }}
              >
                <ChevronLeft size={14} />
                <span>Previous</span>
              </button>

              {/* Numeric Page Buttons */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => {
                const isCurrent = currentPage === pg;
                return (
                  <button
                    key={pg}
                    onClick={() => setCurrentPage(pg)}
                    aria-label={`Go to page ${pg}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.80rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      background: isCurrent ? '#082B29' : '#FFFFFF',
                      color: isCurrent ? '#D6FB00' : '#082B29',
                      border: isCurrent ? '1.5px solid #082B29' : '1px solid rgba(8, 43, 41, 0.10)',
                      boxShadow: isCurrent
                        ? '0 2px 8px rgba(8, 43, 41, 0.20)'
                        : '0 2px 6px rgba(8, 43, 41, 0.04)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {pg}
                  </button>
                );
              })}

              {/* Next Button */}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Go to next page"
                className="soft-button"
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  background: '#FFFFFF',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: currentPage === totalPages ? '#9CA3AF' : '#082B29',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  opacity: currentPage === totalPages ? 0.5 : 1
                }}
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </nav>
        )}
      </section>

      {/* ================================================================== */}
      {/* 8. ARTICLE READING MODAL                                           */}
      {/* ================================================================== */}
      {activeArticleModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8, 43, 41, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => {
            setActiveArticleModal(null);
            setAiSummaryData(null);
          }}
        >
          <div
            className="soft-surface"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '680px',
              background: '#F7F8F2',
              padding: '24px',
              borderRadius: '16px',
              boxShadow: '0 12px 36px rgba(8, 43, 41, 0.20)',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '6px',
                      ...getSeverityStyle(activeArticleModal.severity)
                    }}
                  >
                    {getLocalizedCategory(activeArticleModal.category, lang)} · {getLocalizedSeverity(activeArticleModal.severity, lang)}
                  </span>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#718477' }}>
                    📍 {getLocalizedLocation(activeArticleModal.location, lang)}
                  </span>
                </div>

                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#082B29', lineHeight: 1.35, margin: 0 }}>
                  {stripHtmlTags(getLocalizedNewsText(activeArticleModal.title, lang))}
                </h2>
              </div>

              <button
                onClick={() => {
                  setActiveArticleModal(null);
                  setAiSummaryData(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  color: '#718477',
                  padding: '4px'
                }}
              >
                ✕
              </button>
            </div>

            {/* Banner Image */}
            <div style={{ height: '220px', borderRadius: '14px', overflow: 'hidden', marginBottom: '16px' }}>
              <img
                src={resolveNewsImage(activeArticleModal.title, activeArticleModal.summary, activeArticleModal.category, activeArticleModal.image_url)}
                alt="Article"
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/news/landslide.jpg'; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Summary */}
            <p style={{ fontSize: '0.88rem', color: '#374151', lineHeight: 1.6, margin: '0 0 16px', fontWeight: 500 }}>
              {cleanSummary(getLocalizedNewsText(activeArticleModal.summary, lang), activeArticleModal.title)}
            </p>

            {/* Bedrock AI Summary Generator */}
            {aiSummaryData ? (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: '#F5F3FF',
                  border: '1px solid #DDD6FE',
                  color: '#5B21B6',
                  fontSize: '0.80rem',
                  marginBottom: '16px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, marginBottom: '4px' }}>
                  <Sparkles size={16} />
                  <span>Factual AI Summary</span>
                </div>
                <p style={{ lineHeight: 1.5, margin: '4px 0' }}>{aiSummaryData.ai_summary}</p>
                <p style={{ fontSize: '0.68rem', color: '#7C3AED', margin: '4px 0 0', fontWeight: 700 }}>
                  ⚠️ {aiSummaryData.disclaimer}
                </p>
              </div>
            ) : (
              <button
                onClick={() => handleGenerateAiSummary(activeArticleModal.id)}
                disabled={isGeneratingAi}
                className="soft-button"
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: '#F5F3FF',
                  border: '1px solid #DDD6FE',
                  color: '#6D28D9',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: isGeneratingAi ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '16px'
                }}
              >
                <Sparkles size={14} className={isGeneratingAi ? 'spin-animation' : ''} />
                <span>{isGeneratingAi ? 'Generating Factual Summary...' : 'Generate Factual AI Summary'}</span>
              </button>
            )}

            {/* Source & Attribution Box */}
            <div
              className="soft-well"
              style={{
                padding: '10px 14px',
                borderRadius: '10px',
                background: '#FFFFFF',
                boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                fontSize: '0.74rem',
                color: '#718477',
                marginBottom: '16px'
              }}
            >
              <div>Publisher: <strong style={{ color: '#082B29' }}>{activeArticleModal.source}</strong></div>
              <div>Published: <strong style={{ color: '#082B29' }}>{formatDisplayDate(activeArticleModal.published_at)}</strong></div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '10px', borderTop: '1px solid rgba(8, 43, 41, 0.10)' }}>
              <a
                href={resolveSourceUrl(activeArticleModal)}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-button"
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: '#082B29',
                  color: '#D6FB00',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  border: 'none',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.20)'
                }}
              >
                <ExternalLink size={14} />
                <span>Read Original Article on Publisher Site</span>
              </a>

              <button
                onClick={() => handleConvertToOperationalLead(activeArticleModal)}
                className="soft-button"
                style={{
                  padding: '8px 14px',
                  borderRadius: '10px',
                  background: '#FFFFFF',
                  border: '1px solid #D97706',
                  color: '#854D0E',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <FileWarning size={14} color="#D97706" />
                <span>Flag for Field Investigation</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* 9. UPLOAD & PUBLISH FIELD NEWS BULLETIN MODAL (FOR OFFICERS)       */}
      {/* ================================================================== */}
      {showUploadModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8, 43, 41, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="soft-surface"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '620px',
              width: '100%',
              padding: '24px',
              borderRadius: '16px',
              background: '#F7F8F2',
              boxShadow: '0 12px 36px rgba(8, 43, 41, 0.20)',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(8, 43, 41, 0.10)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <UploadCloud size={22} color="var(--news-green, #287A45)" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#082B29' }}>
                  Upload Field News Bulletin
                </h3>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                style={{ background: 'none', border: 'none', color: '#718477', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUploadNewsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, marginBottom: '4px', color: '#718477' }}>
                  Headline <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sela Pass Clearance Operations Accelerated by BRO"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.82rem', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, marginBottom: '4px', color: '#718477' }}>
                  Field Summary <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detailed situation assessment regarding road blockages or weather..."
                  value={uploadForm.summary}
                  onChange={(e) => setUploadForm({ ...uploadForm, summary: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.82rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, marginBottom: '4px', color: '#718477' }}>
                    State / Region
                  </label>
                  <select
                    value={uploadForm.location}
                    onChange={(e) => setUploadForm({ ...uploadForm, location: e.target.value })}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.80rem', fontWeight: 700 }}
                  >
                    <option value="ASSAM">ASSAM</option>
                    <option value="ARUNACHAL PRADESH">ARUNACHAL PRADESH</option>
                    <option value="MEGHALAYA">MEGHALAYA</option>
                    <option value="MANIPUR">MANIPUR</option>
                    <option value="MIZORAM">MIZORAM</option>
                    <option value="NAGALAND">NAGALAND</option>
                    <option value="TRIPURA">TRIPURA</option>
                    <option value="SIKKIM">SIKKIM</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, marginBottom: '4px', color: '#718477' }}>
                    Category
                  </label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.80rem', fontWeight: 700 }}
                  >
                    <option value="DISASTER">Disaster</option>
                    <option value="WEATHER">Weather</option>
                    <option value="ROAD & TRANSPORT">Road & Transport</option>
                    <option value="FLOOD">Flood</option>
                    <option value="LANDSLIDE">Landslide</option>
                    <option value="INFRASTRUCTURE">Infrastructure</option>
                    <option value="GOVERNMENT ADVISORY">Govt Advisory</option>
                    <option value="EMERGENCY RESPONSE">Emergency Response</option>
                    <option value="LOGISTICS">Logistics</option>
                    <option value="GENERAL">General</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, marginBottom: '4px', color: '#718477' }}>
                    Severity Level
                  </label>
                  <select
                    value={uploadForm.severity}
                    onChange={(e) => setUploadForm({ ...uploadForm, severity: e.target.value })}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.80rem', fontWeight: 700 }}
                  >
                    <option value="CRITICAL">Critical</option>
                    <option value="HIGH">High</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="LOW">Low</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px', paddingTop: '12px', borderTop: '1px solid rgba(8, 43, 41, 0.10)' }}>
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="soft-button"
                  style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid rgba(8, 43, 41, 0.12)', background: '#FFFFFF', color: '#082B29', fontSize: '0.78rem', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingNews}
                  className="soft-button"
                  style={{ padding: '8px 20px', borderRadius: '8px', background: '#082B29', color: '#D6FB00', border: 'none', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', boxShadow: '0 2px 8px rgba(8, 43, 41, 0.20)' }}
                >
                  {isSubmittingNews ? 'Publishing...' : 'Publish Bulletin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
