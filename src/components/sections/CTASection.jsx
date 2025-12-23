import React from 'react';

export default function CTASection({ darkMode }) {
  const styles = darkMode ? {
    textColor: '#ffffff',
    redAccent: '#dc2626'
  } : {
    textColor: '#333333',
    redAccent: '#dc2626'
  };

  return (
    <div style={{ 
      background: darkMode ? '#1a1a1a' : '#f5f5f5', 
      padding: '60px 20px', 
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h3 style={{ fontSize: '28px', marginBottom: '20px', color: styles.textColor }}>
          ¿Necesitas ayuda para encontrar el repuesto correcto?
        </h3>
        {/* ... contenido CTA */}
      </div>
    </div>
  );
}