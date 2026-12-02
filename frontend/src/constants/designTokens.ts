/**
 * VYORA AI — Design System Tokens
 * Grounded in the existing white-and-royal-blue theme from tailwind.config.js and index.css.
 */
export const DESIGN_TOKENS = {
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    },
    secondary: {
      navy950: '#070D18',
      navy900: '#0B1528',
      navy800: '#0F1E36',
      navy700: '#172B4D',
      sky500: '#0ea5e9',
    },
    background: {
      canvas: '#F8FAFC',
      subtle: '#F1F5F9',
      surface: '#FFFFFF',
      glass: 'rgba(255, 255, 255, 0.90)',
      glassSubtle: 'rgba(255, 255, 255, 0.75)',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
      muted: '#64748B',
      brand: '#2563EB',
    },
    border: {
      subtle: 'rgba(226, 232, 240, 0.85)',
      glassBlue: 'rgba(219, 234, 254, 0.85)',
      focus: '#2563EB',
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
    scale: {
      display: 'clamp(1.75rem, 3vw, 2.75rem)',
      h1: '1.875rem',
      h2: '1.5rem',
      h3: '1.125rem',
      body: '0.875rem',
      caption: '0.75rem',
    },
  },
  spacing: {
    pageX: 'clamp(0.75rem, 2vw, 2rem)',
    cardPadding: '1.5rem',
    sectionGap: '1.5rem',
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    pill: '9999px',
  },
  shadows: {
    card: '0 20px 45px -12px rgba(37, 99, 235, 0.12), 0 8px 20px -8px rgba(15, 23, 42, 0.05)',
    glow: '0 0 50px -10px rgba(59, 130, 246, 0.35)',
    button: '0 8px 20px -4px rgba(37, 99, 235, 0.35)',
    subtle: '0 2px 12px rgba(37, 99, 235, 0.08)',
  },
  motion: {
    easeSmooth: [0.16, 1, 0.3, 1] as const,
    pageTransitionDuration: 0.3,
    microInteractionMs: 200,
  },
} as const;
