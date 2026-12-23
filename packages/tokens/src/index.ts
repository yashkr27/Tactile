/**
 * Machine-readable Tactile design tokens matching docs/design.md.
 */

export const colors = {
  white: '#FFFFFF',
  wash: '#F5F6FB',
  tint: '#E9ECF8',
  ink: '#17203A',
  muted: '#48536C',
  brand: '#676E9B',
  action: '#414B80',
  hover: '#303962',
  accent: '#BD372B',
  line: '#D9DDE9',
  control: '#737D95',
  focus: '#244FC4',
  success: '#146344',
  warning: '#814A06',
  danger: '#AA2439',
} as const;

export type ColorToken = keyof typeof colors;

export const typography = {
  families: {
    display: "'Manrope Variable', 'Manrope', system-ui, Arial, sans-serif",
    sans: "'Inter Variable', 'Inter', system-ui, Arial, sans-serif",
  },
  proseMaxWidth: '68ch',
  scale: {
    homeDisplay: {
      compactSizePx: 36,
      compactLinePx: 42,
      wideSizePx: 60,
      wideLinePx: 68,
      weight: 700,
      tracking: '-0.035em',
    },
    pageH1: {
      compactSizePx: 32,
      compactLinePx: 38,
      wideSizePx: 48,
      wideLinePx: 56,
      weight: 700,
      tracking: '-0.025em',
    },
    sectionH2: {
      compactSizePx: 26,
      compactLinePx: 34,
      wideSizePx: 36,
      wideLinePx: 44,
      weight: 700,
      tracking: '-0.02em',
    },
    cardH3: {
      compactSizePx: 20,
      compactLinePx: 28,
      wideSizePx: 22,
      wideLinePx: 30,
      weight: 650,
      tracking: '-0.01em',
    },
    intro: {
      compactSizePx: 18,
      compactLinePx: 28,
      wideSizePx: 20,
      wideLinePx: 32,
      weight: 400,
      tracking: 'normal',
    },
    body: {
      compactSizePx: 16,
      compactLinePx: 26,
      wideSizePx: 16,
      wideLinePx: 26,
      weight: 400,
      tracking: 'normal',
    },
    cmsTitle: {
      compactSizePx: 24,
      compactLinePx: 32,
      wideSizePx: 28,
      wideLinePx: 36,
      weight: 650,
      tracking: '-0.01em',
    },
    actions: {
      compactSizePx: 16,
      compactLinePx: 22,
      wideSizePx: 16,
      wideLinePx: 22,
      weight: 600,
      tracking: 'normal',
    },
    label: {
      compactSizePx: 14,
      compactLinePx: 20,
      wideSizePx: 14,
      wideLinePx: 20,
      weight: 500,
      tracking: 'normal',
    },
    metadata: {
      compactSizePx: 13,
      compactLinePx: 20,
      wideSizePx: 13,
      wideLinePx: 20,
      weight: 400,
      tracking: 'normal',
    },
  },
} as const;

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  22: 88,
} as const;

export const layout = {
  breakpoints: {
    compact: 360,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
  publicMaxWidthPx: 1200,
  adminSidebarWidthPx: 240,
  adminFormMaxWidthPx: 800,
  dialogMaxWidthPx: 520,
  mastheadHeightPx: {
    desktop: 90,
    compact: 80,
  },
  minTargetPx: 44,
  controlHeightPx: 48,
} as const;

export const radii = {
  controlPx: 8,
  cardPx: 12,
} as const;

export const motionTokens = {
  colorDurationMs: 140,
  drawerDurationMs: 200,
  colorDurationSec: 0.14,
  drawerDurationSec: 0.2,
  easeOut: [0, 0, 0.2, 1] as const,
} as const;

export const logoTokens = {
  intrinsicWidth: 283,
  intrinsicHeight: 92,
  desktopWidth: 200,
  compactWidth: 168,
  minClearSpacePx: 12,
} as const;

export const tokens = {
  colors,
  typography,
  spacing,
  layout,
  radii,
  motion: motionTokens,
  logo: logoTokens,
} as const;
