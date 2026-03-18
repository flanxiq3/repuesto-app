import React from 'react';
import { ChevronDown, ShoppingCart, Menu, Sun, Moon } from 'lucide-react';

// Definir repuestos directamente aquí
const repuestosLocal = {
  "Filtros": ["Filtro de Aceite", "Filtro de Aire", "Filtro de Combustible", "Filtro AA", "Filtro Gasolina"],
  "Embrague": ["Disco", "Plato", "Collarín", "Cable", "Bomba", "Reten Palier"],
  "Motor": ["Reten Motor", "Templador", "Tapa Aceite", "Cigüeñal", "Válvulas", "Inyectores"],
  "Suspensión": ["Amortiguadores", "Trapecios", "Terminal"],
  "Frenos": ["Pastillas", "Zapatas", "Disco", "Bombínes", "Switch"],
  "Refrigeración": ["Faja Bomba", "Termostato", "Tapa Radiador", "Radiador", "Base", "Sensor"],
  "Encendido": ["Bobina", "Bujías"]
};

export default function Navbar({ 
  darkMode,
  darkModeStyles,
  toggleDarkMode, 
  scrollToTop, 
  scrollToBottom, // ✅ Recibe scrollToBottom (que es scrollToFooter desde Header)
  setPage, 
  setSearchTerm, 
  scrollToSearch,
  cart,
  setCartOpen,
  setMenuOpen,
  navigateToCategory
}) {
  // Intentar importar repuestos, si falla usar local
  let repuestos = repuestosLocal;
  try {
    const importedData = require('../../../utils/data');
    if (importedData.repuestos) {
      repuestos = importedData.repuestos;
    }
  } catch (error) {
    console.log('Usando repuestos locales');
  }

  // ✅ NUEVO: Handler unificado para navegación
  const handleNavigation = (searchTermOrCategory, useCategory = false, useBrand = false) => {
    if (useCategory && navigateToCategory) {
      // Usar filtro de categoría
      navigateToCategory(searchTermOrCategory);
    } else if (useBrand) {
      // Usar búsqueda por marca
      setPage('repuestos');
      setSearchTerm(searchTermOrCategory.toLowerCase());
      if (scrollToSearch) scrollToSearch();
    } else {
      // Usar búsqueda tradicional
      setPage('repuestos');
      setSearchTerm(searchTermOrCategory.toLowerCase());
      if (scrollToSearch) scrollToSearch();
    }
  };

  return (
    <nav style={{ 
      background: '#dc2626', 
      boxShadow: `0 2px 8px rgba(0,0,0,0.1)${darkModeStyles?.borderGlow ? ', ' + darkModeStyles.borderGlow : ''}`, 
      position: 'sticky', 
      top: 0, 
      zIndex: 100 
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        height: '70px' 
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => {
        setPage('home');
        scrollToTop();
        }}>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            borderRadius: '12px',
            overflow: 'hidden',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: darkMode ? `0 4px 12px rgba(0,0,0,0.2), 0 0 20px ${darkModeStyles?.accentColor || '#ff8200'}` : '0 4px 12px rgba(0,0,0,0.2)',
            border: darkMode ? `3px solid ${darkModeStyles?.accentColor || '#ff8200'}` : '3px solid white',
            transition: 'all 0.3s',
            marginRight: '15px'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = darkMode ? `0 6px 20px rgba(0,0,0,0.3), 0 0 30px ${darkModeStyles?.accentColor || '#ff8200'}` : '0 6px 20px rgba(0,0,0,0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = darkMode ? `0 4px 12px rgba(0,0,0,0.2), 0 0 20px ${darkModeStyles?.accentColor || '#ff8200'}` : '0 4px 12px rgba(0,0,0,0.2)';
          }}
          >
            <img 
              src="https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=200&h=200&fit=crop&crop=center" 
              alt="Logo" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
              }} 
            />
          </div>
        </div>

        {/* Menú central */}
        <ul style={{ 
          display: 'flex', 
          gap: '0px', 
          listStyle: 'none', 
          margin: '0 auto',
          padding: 0
        }} id="desktopMenu">
          
          {/* INICIO */}
         <li>
          <a onClick={() => {
            setPage('home');
            scrollToTop();
             }}  style={{ 
              color: 'white', 
              textDecoration: 'none', 
              padding: '25px 18px', 
              display: 'block', 
              cursor: 'pointer', 
              fontWeight: '600',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Inicio
            </a>
          </li>
          
          {/* KITS DE REPUESTOS - ✅ CORREGIDO */}
          <li style={{ position: 'relative', cursor: 'pointer' }} className="dropdown-parent">
            <a 
              onClick={() => handleNavigation('Kits de Repuestos', true)} // ✅ Ir a categoría padre
              style={{ 
                color: 'white', 
                padding: '25px 18px', 
                display: 'block', 
                cursor: 'pointer', 
                fontWeight: '600',
                transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
              onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Kits de Repuestos <ChevronDown size={14} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} />
            </a>
            <div style={{ 
              display: 'none', 
              position: 'absolute', 
              top: '100%', 
              left: 0, 
              background: darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'), 
              minWidth: '280px', 
              boxShadow: `0 4px 12px rgba(0,0,0,0.15)${darkModeStyles?.subtleShadow ? ', ' + darkModeStyles.subtleShadow : ''}`, 
              borderRadius: '0 0 8px 8px', 
              zIndex: 1000,
              border: darkMode ? `1px solid ${darkModeStyles?.cardBorder || '#333'}` : 'none'
            }} className="dropdown">
              {["Kits embrague", "Kits frenos", "Kits amortiguadores", "Kits aceite Hyundai", "Kits aceite Geely"].map((k, i) => (
                <div 
                  key={i} 
                  onClick={() => handleNavigation(k, true)} // ✅ USAR CATEGORÍA
                  style={{ 
                    color: darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'), 
                    padding: '12px 18px', 
                    display: 'block', 
                    borderBottom: darkMode ? '1px solid #444' : '1px solid #eee', 
                    textDecoration: 'none', 
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }} 
                  onMouseOver={(e) => { 
                    e.target.style.background = darkMode ? '#333333' : '#f7f7f7'; 
                    e.target.style.color = darkModeStyles?.accentColor || '#dc2626'; 
                  }} 
                  onMouseOut={(e) => { 
                    e.target.style.background = darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'); 
                    e.target.style.color = darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'); 
                  }}
                >
                  {k}
                </div>
              ))}
            </div>
          </li>

          {/* MARCAS */}
          <li style={{ position: 'relative', cursor: 'pointer' }} className="dropdown-parent">
            <a style={{ 
              color: 'white', 
              padding: '25px 18px', 
              display: 'block', 
              cursor: 'pointer', 
              fontWeight: '600',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Marcas <ChevronDown size={14} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} />
            </a>
            <div style={{ 
              display: 'none', 
              position: 'absolute', 
              top: '100%', 
              left: 0, 
              background: darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'), 
              minWidth: '240px', 
              boxShadow: `0 4px 12px rgba(0,0,0,0.15)${darkModeStyles?.subtleShadow ? ', ' + darkModeStyles.subtleShadow : ''}`, 
              borderRadius: '0 0 8px 8px', 
              zIndex: 1000,
              border: darkMode ? `1px solid ${darkModeStyles?.cardBorder || '#333'}` : 'none'
            }} className="dropdown">
              {["Hyundai", "Geely", "Toyota", "Nissan", "Chevrolet", "Kia"].map((marca, i) => (
                <div 
                  key={i} 
                  onClick={() => handleNavigation(marca, false, true)} // ✅ USAR useBrand=true
                  style={{ 
                    color: darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'), 
                    padding: '12px 18px', 
                    display: 'block', 
                    borderBottom: darkMode ? '1px solid #444' : '1px solid #eee', 
                    textDecoration: 'none', 
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }} 
                  onMouseOver={(e) => { 
                    e.target.style.background = darkMode ? '#333333' : '#f7f7f7'; 
                    e.target.style.color = darkModeStyles?.accentColor || '#dc2626'; 
                  }} 
                  onMouseOut={(e) => { 
                    e.target.style.background = darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'); 
                    e.target.style.color = darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'); 
                  }}
                >
                  {marca}
                </div>
              ))}
            </div>
          </li>

          {/* REPUESTOS */}
          <li style={{ position: 'relative', cursor: 'pointer' }} className="dropdown-parent">
            <a style={{ 
              color: 'white', 
              padding: '25px 18px', 
              display: 'block', 
              cursor: 'pointer', 
              fontWeight: '600',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Repuestos <ChevronDown size={14} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} />
            </a>
            <div style={{ 
              display: 'none', 
              position: 'absolute', 
              top: '100%', 
              left: 0, 
              background: darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'), 
              minWidth: '280px', 
              boxShadow: `0 4px 12px rgba(0,0,0,0.15)${darkModeStyles?.subtleShadow ? ', ' + darkModeStyles.subtleShadow : ''}`, 
              borderRadius: '0 0 8px 8px', 
              zIndex: 1000,
              border: darkMode ? `1px solid ${darkModeStyles?.cardBorder || '#333'}` : 'none'
            }} className="dropdown">
              {Object.entries(repuestos).map(([cat, items]) => (
                <div key={cat} style={{ position: 'relative' }} className="submenu-parent">
                  <div 
                    style={{ 
                      padding: '12px 18px', 
                      fontWeight: '600', 
                      background: darkMode ? '#2d2d2d' : '#f9f9f9', 
                      borderBottom: darkMode ? '1px solid #444' : '1px solid #eee', 
                      cursor: 'pointer', 
                      transition: 'all 0.3s',
                      fontSize: '14px',
                      color: darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333')
                    }} 
                    onMouseOver={(e) => { 
                      e.target.style.background = darkModeStyles?.accentColor || '#dc2626'; 
                      e.target.style.color = 'white'; 
                    }} 
                    onMouseOut={(e) => { 
                      e.target.style.background = darkMode ? '#2d2d2d' : '#f9f9f9'; 
                      e.target.style.color = darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'); 
                    }}
                  >
                    {cat} <span style={{ float: 'right' }}>›</span>
                  </div>
                  <div style={{ 
                    display: 'none', 
                    position: 'absolute', 
                    left: '100%', 
                    top: 0, 
                    background: darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'), 
                    minWidth: '280px', 
                    boxShadow: `4px 0 12px rgba(0,0,0,0.15)${darkModeStyles?.subtleShadow ? ', ' + darkModeStyles.subtleShadow : ''}`, 
                    zIndex: 1001,
                    border: darkMode ? `1px solid ${darkModeStyles?.cardBorder || '#333'}` : 'none'
                  }} className="submenu">
                    {items.map((it, j) => (
                      <div 
                        key={j}
                        onClick={() => handleNavigation(it, false)} // Usar búsqueda para items específicos
                        style={{ 
                          color: darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'), 
                          padding: '10px 18px', 
                          display: 'block', 
                          borderBottom: darkMode ? '1px solid #444' : '1px solid #eee', 
                          textDecoration: 'none', 
                          fontSize: '13px', 
                          transition: 'all 0.3s',
                          cursor: 'pointer'
                        }} 
                        onMouseOver={(e) => { 
                          e.target.style.background = darkMode ? '#333333' : '#f7f7f7'; 
                          e.target.style.color = darkModeStyles?.accentColor || '#dc2626'; 
                        }} 
                        onMouseOut={(e) => { 
                          e.target.style.background = darkModeStyles?.cardBg || (darkMode ? '#1e1e1e' : 'white'); 
                          e.target.style.color = darkModeStyles?.textColor || (darkMode ? '#ffffff' : '#333'); 
                        }}
                      >
                        {it}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </li>

          {/* CONTACTO */}
          <li>
            <a onClick={scrollToBottom} style={{ 
              color: 'white', 
              padding: '25px 18px', 
              display: 'block', 
              cursor: 'pointer', 
              fontWeight: '600',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Contacto
            </a>
          </li>
        </ul>

        {/* Botones derecho */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s',
              color: 'white'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Carrito */}
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setCartOpen(true)}>
            <ShoppingCart style={{ color: 'white' }} size={22} />
            {cart.length > 0 && (
              <span style={{ 
                position: 'absolute', 
                top: '-8px', 
                right: '-8px', 
                background: darkModeStyles?.accentColor || '#ff8200', 
                color: 'white', 
                borderRadius: '50%', 
                width: '20px', 
                height: '20px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold' 
              }}>
                {cart.length}
              </span>
            )}
          </div>
        </div>

        {/* Botón menú móvil */}
        <button 
          onClick={() => setMenuOpen(true)} 
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'white', 
            cursor: 'pointer', 
            display: 'none' 
          }} 
          id="mobileMenuBtn"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* CSS para los dropdowns */}
      <style>{`
        .dropdown-parent:hover .dropdown { 
          display: block !important; 
        }
        .submenu-parent:hover .submenu { 
          display: block !important; 
        }
        
        @media (max-width: 768px) {
          #desktopMenu { 
            display: none !important; 
          }
          #mobileMenuBtn { 
            display: block !important; 
          }
        }
      `}</style>
    </nav>
  );
}