/**
 * NERIS Design System & Visual Foundation
 * Final Brand Palette:
 * - Electric Lime:       #D6FB00 (48% Accent Dominance)
 * - Soft Sage Green:     #EAF1E8 (20% Operational Background)
 * - Deep Forest Green:   #082B29 (12% Headings & Primary Text)
 * - Natural Forest Green:#287A45 (10% Semantic Active/Success)
 * - Warm Ivory:          #F7F8F2 (10% Card & Content Surface)
 * - Muted Sage Grey:     #718477 (Secondary/Metadata)
 */

export const nerisTokens = {
  colors: {
    // Final Brand Palette
    electricLime: '#D6FB00',
    electricLimeHover: '#C2E400',
    softSageGreen: '#EAF1E8',
    deepForestGreen: '#082B29',
    naturalForestGreen: '#287A45',
    warmIvory: '#F7F8F2',
    mutedSageGrey: '#718477',

    // Operational Page & Card Surfaces
    pageBg: '#EAF1E8',
    cardSurface: '#F7F8F2',
    cardSurfaceElevated: '#FFFFFF',
    cardBorder: 'rgba(8, 43, 41, 0.10)',
    cardBorderHover: 'rgba(8, 43, 41, 0.22)',
    cardShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
    cardShadowHover: '0 8px 24px rgba(8, 43, 41, 0.12)',

    // Typography Roles
    textPrimary: '#082B29',
    textSecondary: '#718477',
    textMuted: '#718477',

    // Semantic Status
    success: '#287A45',
    warning: '#D97706',
    danger: '#DC2626',
    info: '#2563EB',

    // Landing / Cinematic Dark Identity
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
