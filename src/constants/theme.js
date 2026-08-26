// src/constants/theme.js
// Paleta e tokens visuais centralizados, inspirados no mock (fundo em
// gradiente azul, cards translúcidos e tipografia branca).

export const gradients = {
  rainy: ['#050B33', '#0C1E6B', '#1B3FA0'], // dia chuvoso / nublado (mock 1)
  sunny: ['#0C6FB0', '#1C9AD6', '#63C7F2'], // dia de sol (mock 2)
  night: ['#020714', '#0A1642', '#132A73'],
};

export const colors = {
  white: '#FFFFFF',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.72)',
  textTertiary: 'rgba(255,255,255,0.5)',
  cardBackground: 'rgba(255,255,255,0.10)',
  cardBorder: 'rgba(255,255,255,0.16)',
  pillBackground: 'rgba(255,255,255,0.14)',
  highlightBackground: 'rgba(255,255,255,0.18)',
  danger: '#FF5B5B',
  sun: '#FFC93C',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
};

export const typography = {
  temperature: { fontSize: 64, fontWeight: '700', color: colors.textPrimary },
  city: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  label: { fontSize: 13, color: colors.textSecondary },
};
