export const colors = {
  // Primary brand
  navy: '#0c3050',
  white: '#ffffff',
  darkText: '#14171c',

  // Secondary text
  gray: '#80868f',
  lightGray: '#9aa0a8',
  borderGray: '#e7eaee',
  lighterBorder: '#ececee',

  // Accents
  red: '#c43f33',
  green: '#1f8a5b',
  yellow: '#ffcc00',

  // Background tints
  lightNavy: '#eef2f6',
  lightRed: '#fdf4f3',
  warmTan: '#f4efe6',
  lightBorder: '#f0f1f3',
  rowDivider: '#f4f5f6',

  // Additional text tones
  mediumGray: '#5b626b',
  darkNavy: '#1d2c3c',
  subtleText: '#b0b5bc',
  muted: '#b7bcc2',
  charcoal: '#2c2820',
  tanBorder: '#ece2cf',
  tanLabel: '#a07f3d',
  redBorder: '#f3dcd9',
  redLabel: '#a86157',

  // Nav highlight
  navBg: '#f4f6f8',
} as const;

export const donutColors = [
  '#0c3050', // Shopping & retail
  '#356a92', // Local shop/vendor
  '#5a8fb4', // Loan repayment
  '#88b3d0', // Transfers to people
  '#b9d2e3', // Airtime & data
  '#d8e4ee', // Electricity
  '#eef3f7', // Fuel
] as const;

export const fonts = {
  sans: 'Geist_400Regular',
  sansMedium: 'Geist_500Medium',
  sansSemiBold: 'Geist_600SemiBold',
  sansBold: 'Geist_700Bold',
  mono: 'GeistMono_400Regular',
  monoMedium: 'GeistMono_500Medium',
  monoSemiBold: 'GeistMono_600SemiBold',
  monoBold: 'GeistMono_700Bold',
} as const;

export const type = {
  overline: { fontSize: 11.5, letterSpacing: 1.4, fontFamily: fonts.monoSemiBold },
  caption: { fontSize: 10.5, fontFamily: fonts.sans },
  captionMono: { fontSize: 10, fontFamily: fonts.mono },
  body: { fontSize: 14.5, fontFamily: fonts.sans, lineHeight: 22 },
  bodySmall: { fontSize: 13, fontFamily: fonts.sans, lineHeight: 19.5 },
  label: { fontSize: 14.5, fontFamily: fonts.sansSemiBold },
  labelSmall: { fontSize: 13.5, fontFamily: fonts.sansSemiBold },
  subtitle: { fontSize: 17, fontFamily: fonts.sansBold },
  headline: { fontSize: 27, fontFamily: fonts.sansBold, letterSpacing: -0.6 },
  headlineLg: { fontSize: 30, fontFamily: fonts.sansBold, letterSpacing: -0.7 },
  numLg: { fontSize: 34, fontFamily: fonts.monoSemiBold, letterSpacing: -1 },
  numMd: { fontSize: 17, fontFamily: fonts.monoSemiBold, letterSpacing: -0.3 },
  numSm: { fontSize: 14, fontFamily: fonts.monoSemiBold },
  numXs: { fontSize: 12, fontFamily: fonts.mono },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 28,
} as const;

export const radius = {
  xs: 6,
  sm: 9,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  xxxl: 26,
  pill: 50,
  circle: 9999,
} as const;

export const shadows = {
  subtle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  medium: {
    shadowColor: '#0c3050',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 22,
    elevation: 8,
  },
  cta: {
    shadowColor: '#0c3050',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6,
    shadowRadius: 26,
    elevation: 10,
  },
  ring: {
    shadowColor: '#0c3050',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.55,
    shadowRadius: 26,
    elevation: 10,
  },
} as const;
