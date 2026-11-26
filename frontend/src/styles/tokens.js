/**
 * NERIS Design System & Visual Foundation — Phase 1
 * Palette: Deep Teal (#00545F), Electric Lime (#D6FB00), Soft Lime (#ECFFB6)
 * Typography: Newsreader (Editorial Serif), Inter (Clean Sans-Serif), JetBrains Mono (Technical/Numerical)
 */

export const nerisTokens = {
  colors: {
    deepTeal: '#00545F',
    deepTealDark: '#00373E',
    deepTealLight: '#006D7B',
    deepTealSubtle: 'rgba(0, 84, 95, 0.45)',
    electricLime: '#D6FB00',
    electricLimeHover: '#C2E400',
    softLime: '#ECFFB6',
    softLimeSubtle: 'rgba(236, 255, 182, 0.15)',
    charcoal: '#041619',
    graphite: '#072428',
    surface: '#032025',
    surfaceSubtle: 'rgba(0, 84, 95, 0.18)',
    border: 'rgba(236, 255, 182, 0.18)',
    borderStrong: 'rgba(214, 251, 0, 0.4)',
    textPrimary: '#ECFFB6',
    textSecondary: 'rgba(236, 255, 182, 0.72)',
    textMuted: 'rgba(236, 255, 182, 0.45)',
    danger: '#FF4D4D',
    warning: '#FFB800',
    info: '#D6FB00',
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
    subtle: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
    cinematic: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
  }
};
