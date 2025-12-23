// src/utils/darkModeStyles.js
export function getDarkModeStyles(darkMode) {
  if (darkMode) {
    return {
      topBarBg: '#cc7200',
      topBarText: '#ffffff',
      textColor: '#ffffff',
      textSecondary: '#b0b0b0',
      bg: '#121212',
      cardBg: '#1e1e1e',
      sectionBg: '#1a1a1a',
      cardBorder: '#333333',
      borderColor: '#444444',
      accentColor: '#ff8200',
      redAccent: '#ff4444',
      boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
      subtleShadow: '0 0 20px rgba(255,130,0,0.2)',
      borderGlow: '0 0 15px rgba(255,130,0,0.3)',
      hoverBg: '#333333',
      hoverAccent: '#ff9933'
    };
  } else {
    return {
      topBarBg: '#ff8200',
      topBarText: '#ffffff',
      textColor: '#333333',
      textSecondary: '#666666',
      bg: '#ffffff',
      cardBg: '#ffffff',
      sectionBg: '#f9f9f9',
      cardBorder: '#e5e5e5',
      borderColor: '#dddddd',
      accentColor: '#dc2626',
      redAccent: '#dc2626',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      subtleShadow: 'none',
      borderGlow: 'none',
      hoverBg: '#f7f7f7',
      hoverAccent: '#b91c1c'
    };
  }
}

export default getDarkModeStyles;