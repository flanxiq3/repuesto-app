import React from 'react';
import { X, Moon, Sun } from 'lucide-react';
import { repuestos } from '../../utils/data';

const MobileMenu = ({ 
  menuOpen, 
  setMenuOpen, 
  darkMode, 
  darkModeStyles, 
  toggleDarkMode, 
  scrollToTop, 
  scrollToBottom, 
  setPage, 
  setSearchTerm, 
  scrollToSearch 
}) => {
  if (!menuOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 999 }} onClick={() => setMenuOpen(false)}>
      <div style={{ 
        position: 'fixed', 
        left: 0, 
        top: 0, 
        width: '280px', 
        height: '100%', 
        background: darkModeStyles.cardBg, 
        padding: '20px', 
        overflowY: 'auto',
        boxShadow: darkModeStyles.borderGlow
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={scrollToTop}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '10px',
              overflow: 'hidden',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              border: '2px solid #dc2626',
              marginRight: '10px'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=200&h=200&fit=crop&crop=center" 
                alt="Logo Escudo" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                }} 
              />
            </div>
          </div>
          <X style={{ cursor: 'pointer', color: darkModeStyles.textColor }} onClick={() => setMenuOpen(false)} />
        </div>
        
        {/* Botón modo oscuro/claro */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <button 
            onClick={toggleDarkMode}
            style={{
              background: darkMode ? darkModeStyles.goldAccent : '#333333',
              color: darkMode ? '#333333' : '#ffffff',
              border: 'none',
              borderRadius: '25px',
              padding: '10px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontWeight: 'bold',
              width: '100%',
              maxWidth: '200px',
              boxShadow: darkMode ? `0 0 15px ${darkModeStyles.goldAccent}` : 'none'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = darkMode ? `0 0 20px ${darkModeStyles.goldAccent}` : '0 2px 10px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = darkMode ? `0 0 15px ${darkModeStyles.goldAccent}` : 'none';
            }}
          >
            {darkMode ? (
              <>
                <Sun size={16} />
                Modo Claro
              </>
            ) : (
              <>
                <Moon size={16} />
                Modo Oscuro
              </>
            )}
          </button>
        </div>

        <p style={{ fontSize: '12px', color: '#999', marginBottom: '20px', textAlign: 'center', padding: '8px', background: darkMode ? '#2d2d2d' : '#f9f9f9', borderRadius: '6px' }}>👆 Toca aquí para cerrar</p>
        
        {["Inicio", "Kits de Repuestos", "Repuestos", "Contacto"].map((m, i) => (
          <div 
            key={i} 
            style={{ 
              borderBottom: darkMode ? '1px solid #444' : '1px solid #eee', 
              padding: '15px 0', 
              fontSize: '16px', 
              color: darkModeStyles.textColor, 
              cursor: 'pointer' 
            }} 
            onClick={() => { 
              if (m === 'Inicio') {
                scrollToTop();
              } else if (m === 'Contacto') {
                scrollToBottom();
                setMenuOpen(false);
              } else {
                setPage('repuestos');
                setSearchTerm(m.toLowerCase());
                scrollToSearch();
              }
              setMenuOpen(false); 
            }}
          >
            {m}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileMenu;