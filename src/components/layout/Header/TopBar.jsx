import React from 'react';

const TopBar = ({ darkModeStyles }) => {
  return (
    <div style={{ 
      background: darkModeStyles.topBarBg, 
      color: darkModeStyles.topBarText, 
      padding: '12px 0',
      transition: 'all 0.3s ease',
      position: 'relative',
      zIndex: 2,
      boxShadow: darkModeStyles.borderGlow,
      overflow: 'hidden' // ✅ IMPORTANTE: oculta el overflow
    }}>
      <div className="marquee-container" style={{ 
        display: 'flex',
        alignItems: 'center',
        whiteSpace: 'nowrap'
      }}>
        {/* Contenido duplicado para efecto infinito */}
        <div className="marquee-content" style={{
          display: 'inline-flex',
          alignItems: 'center',
          animation: 'marquee 20s linear infinite',
          paddingRight: '100%' // Espacio entre repeticiones
        }}>
          <div style={{ 
            fontSize: '16px', 
            fontWeight: '700',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            🚚 Envíos GRATIS a partir de S/. 150 en compras al por mayor
          </div>
        </div>
        
        {/* Segunda copia para transición suave */}
        <div className="marquee-content" style={{
          display: 'inline-flex',
          alignItems: 'center',
          animation: 'marquee 20s linear infinite',
          paddingRight: '100%'
        }}>
          <div style={{ 
            fontSize: '16px', 
            fontWeight: '700',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            🚚 Envíos GRATIS a partir de S/. 150 en compras al por mayor
          </div>
        </div>
      </div>
      
      {/* CSS para la animación */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default TopBar;