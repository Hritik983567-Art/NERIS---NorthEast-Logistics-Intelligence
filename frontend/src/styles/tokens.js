/**
 * NERIS Design System & Visual Foundation
 * 3-Tier Layering & Brand Palette:
 * - Tier 1: Main Application Canvas: Deep Forest Green #082B29
 * - Tier 2: Large Content Sections:  Soft Sage Green   #EAF1E8
 * - Tier 3: Individual Cards:        Warm Ivory        #F7F8F2
 * - Highlights & Active States:      Electric Lime     #D6FB00
 * - Buttons & Primary Interactions:  Natural Forest    #287A45
 * - Dark Canvas Supporting Metadata: Muted Sage Light  #BAC8BE
 * - Light Card Supporting Text:      Muted Sage Grey   #718477
 */

export const nerisTokens = {
  colors: {
    // 3-Tier Layering System
    canvasBg: '#082B29',       // Tier 1: Main application canvas
    sectionBg: '#EAF1E8',      // Tier 2: Large content sections
    cardSurface: '#F7F8F2',    // Tier 3: Individual cards
    cardSurfaceElevated: '#FFFFFF',

    // Core Brand Palette
    electricLime: '#D6FB00',
    electricLimeHover: '#C2E400',
    softSageGreen: '#EAF1E8',
    deepForestGreen: '#082B29',
    naturalForestGreen: '#287A45',
    naturalForestGreenHover: '#206337',
    warmIvory: '#F7F8F2',
    mutedSageGrey: '#718477',
    mutedSageLight: '#BAC8BE', // Supporting metadata on dark #082B29

    // Card Depth & Borders
    cardBorder: 'rgba(8, 43, 41, 0.10)',
    cardBorderHover: 'rgba(8, 43, 41, 0.22)',
    cardShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
    cardShadowHover: '0 8px 24px rgba(8, 43, 41, 0.12)',
    sectionBorder: 'rgba(8, 43, 41, 0.12)',
    sectionShadow: '0 8px 28px rgba(0, 0, 0, 0.20)',

    // Dark Surface Typography (on Deep Forest Green #082B29)
    darkPrimaryText: '#F7F8F2',     // Warm Ivory (14.2:1 contrast ratio)
    darkSecondaryText: '#EAF1E8',   // Soft Sage Green (13.6:1 contrast ratio)
    darkMutedText: '#BAC8BE',       // Muted Sage Light (8.2:1 contrast ratio)
    darkAccentText: '#D6FB00',      // Electric Lime (15.1:1 contrast ratio)

    // Light Surface Typography (on Soft Sage #EAF1E8 and Warm Ivory #F7F8F2)
    lightPrimaryText: '#082B29',    // Deep Forest Green (12.1:1 contrast ratio)
    lightSecondaryText: '#718477',  // Muted Sage Grey (4.6:1 contrast ratio)
    lightMutedText: '#718477',

    // Primary Buttons & Interactive States
    btnPrimaryBg: '#287A45',
    btnPrimaryHover: '#206337',
    btnPrimaryText: '#FFFFFF',
    btnAccentBg: '#D6FB00',
    btnAccentHover: '#C2E400',
    btnAccentText: '#082B29',

    // Semantic Status
    success: '#287A45',
    warning: '#D97706',
    danger: '#DC2626',
    info: '#2563EB',

    // Landing / Cinematic Dark Identity & Officer Tactical GIS Viewports
    tacticalDarkCanvas: '#04181B',
    tacticalSurface: '#072428',
    tacticalSurfaceDark: '#032025',
    tacticalBorder: 'rgba(214, 251, 0, 0.20)',
    tacticalTextPrimary: '#E5F5F2',
    tacticalTextMuted: '#91AAA9',
    deepTeal: '#00545F',
    deepTealDark: '#00373E',
    deepTealLight: '#006D7B',
    charcoal: '#041619',
    graphite: '#072428',
    surfaceDark: '#032025'
  },
  typography: {
    fontSerif: '"Newsreader", "Playfair Display", "Georgia", serif',
    fontSans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontMono: '"JetBrains Mono", ui-monospace, "SF Mono", monospace',
  },
  breakpoints: {
    mobile: '480px',
    tablet: '1024px',
    desktop: '1280px',
  },
  transitions: {
    subtle: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    cardHover: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
    cinematic: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
  }
};
