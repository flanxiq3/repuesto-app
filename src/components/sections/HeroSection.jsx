import React, { useState } from 'react';
import { ChevronLeft as ArrowLeft, ChevronRight as ArrowRight } from 'lucide-react';
import useCarousel from '../../hooks/useCarousel';
import SearchBar from '../ui/SearchBar';

export default function HeroSection({ 
  darkMode, 
  slides, 
  topSearchTerm, 
  setTopSearchTerm, 
  setPage, 
  setSearchTerm,
  filteredTopProducts, 
  openProductModal,
  promoImages 
}) {
  const [promoImageIndex, setPromoImageIndex] = useState(0);
  const { currentIndex: slideIndex, next: nextSlide, prev: prevSlide } = useCarousel(slides, 5000);

  const styles = darkMode ? {
    heroBg: 'linear-gradient(135deg, rgba(100, 30, 30, 0.88), rgba(70, 0, 0, 0.82))',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c'
  } : {
    heroBg: 'linear-gradient(135deg, rgba(220,38,38,0.88), rgba(139,0,0,0.82))',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c'
  };

  return (
    <div style={{ position: 'relative', height: '550px', overflow: 'visible', marginBottom: '150px' }}>
      
  {/* Barra de búsqueda */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '0',
        width: '100%',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 20px'
      }}> 
  <div 
    className="search-bar-glow"
    style={{ 
      width: '100%', 
      maxWidth: '850px' // ESTE ES EL CAMBIO CLAVE (antes era ~600px por defecto)
    }}
  >
        <SearchBar
          darkMode={darkMode}
          searchTerm={topSearchTerm}
          setSearchTerm={setTopSearchTerm}
          filteredProducts={filteredTopProducts}
          openProductModal={openProductModal}
          setPage={setPage}
        />
      </div>
     </div>
      {/* Flechas del carrusel */}
      <button 
        onClick={prevSlide}
        style={{
          position: 'absolute',
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.2)',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 20
        }}
      >
        <ArrowLeft size={30} color="white" />
      </button>
      
      <button 
        onClick={nextSlide}
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.2)',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 20
        }}
      >
        <ArrowRight size={30} color="white" />
      </button>

      {/* Slides */}
      {slides.map((s, i) => (
        <div key={i} style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          opacity: slideIndex === i ? 1 : 0, 
          transition: 'opacity 1s', 
          backgroundImage: `${styles.heroBg}, url(https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1600&h=800&fit=crop)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            height: '100%', 
            maxWidth: '1200px', 
            margin: '0 auto', 
            padding: '0 20px', 
            justifyContent: 'center',
            flexDirection: 'column',
            textAlign: 'center'
          }}>
            <div style={{ 
              color: 'white', 
              maxWidth: '800px',
              marginTop: '80px'
            }}>
              <span style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '8px 20px', 
                borderRadius: '30px', 
                fontSize: '14px', 
                fontWeight: '600', 
                display: 'inline-block', 
                marginBottom: '20px'
              }}>
                {s.badge}
              </span>
              <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '15px' }}>
                {s.title}
              </h1>
              <p style={{ fontSize: '20px', marginBottom: '30px' }}>{s.desc}</p>
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                <button 
                  onClick={() => {
                    setPage('repuestos');
                  }} 
                  style={{ 
                    background: 'white', 
                    color: styles.redAccent, 
                    padding: '14px 35px', 
                    border: 'none', 
                    borderRadius: '50px', 
                    fontWeight: 'bold', 
                    cursor: 'pointer', 
                    fontSize: '16px' 
                  }} 
                >
                  Ver Catálogo Completo
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

       {/* Imagen promocional */}
      <div 
        onClick={() => setPromoImageIndex((prev) => (prev + 1) % promoImages.length)}
        style={{ 
          width: 'clamp(200px, 25vw, 280px)', 
          height: 'clamp(200px, 25vw, 280px)',
          position: 'absolute',
          right: 'clamp(20px, 4vw, 50px)',
          bottom: 'clamp(-80px, -10vw, -100px)',
          borderRadius: '12px', 
          overflow: 'hidden', 
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)', 
          cursor: 'pointer',
          zIndex: 10,
          transition: 'all 0.3s ease',
        }}
      >
        <img 
          src={promoImages[promoImageIndex]} 
          alt="Promo" 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }} 
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        
      </div>
    </div>
  );
}