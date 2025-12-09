// 위니브 디자인 시스템
export const colors = {
  // Primary
  primary: '#2E6FF2',
  primaryDark: '#3075FF',
  
  // Background
  background: '#FFFFFF',
  surface: '#F3F5FA',
  
  // Border
  border: '#E8EAED',
  borderLight: '#D9DBE0',
  
  // Text
  textPrimary: '#121314',
  textSecondary: '#47494D',
  textTertiary: '#8D9299',
  
  // Accent
  red: '#FF3440',
  yellow: '#FFC533',
};

export const typography = {
  fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  
  // Font sizes
  hero: '36px',
  h1: '28px',
  h2: '24px',
  h3: '20px',
  body: '16px',
  small: '14px',
  caption: '13px',
};

export const spacing = {
  sectionPadding: '120px',
  containerMaxWidth: '900px',
  containerNarrow: '700px',
  gap: '24px',
};

// 공통 스타일 객체
export const commonStyles = {
  section: {
    padding: `${spacing.sectionPadding} 24px`,
    maxWidth: spacing.containerMaxWidth,
    margin: '0 auto',
  },
  sectionBorder: {
    borderTop: `1px solid ${colors.border}`,
  },
  badge: {
    fontSize: '15px',
    color: colors.primary,
    fontWeight: '600',
    marginBottom: '12px',
  },
  headline: {
    fontSize: typography.h1,
    fontWeight: 'bold',
    marginBottom: '16px',
    lineHeight: 1.4,
    color: colors.textPrimary,
  },
  card: {
    border: `1px solid ${colors.border}`,
    borderRadius: '16px',
    overflow: 'hidden',
  },
  button: {
    padding: '20px 56px',
    backgroundColor: colors.primary,
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};
