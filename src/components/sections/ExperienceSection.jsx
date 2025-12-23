import React, { useState, useEffect } from 'react';
import { Info } from 'lucide-react';

export default function ExperienceSection({ darkMode, experienceBlockImages }) {
  const [experienceBlockState, setExperienceBlockState] = useState({
    currentIndex: 0,
    side: 'right',
    lastManualChange: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setExperienceBlockState(prev => {
        if (Date.now() - prev.lastManualChange < 3000) {
          return prev;
        }
        
        const newIndex = (prev.currentIndex + 1) % experienceBlockImages.length;
        
        return {
          ...prev,
          currentIndex: newIndex,
          side: prev.side === 'right' ? 'left' : 'right'
        };
      });
    }, 5000);
    
    return () => clearInterval(interval);
  }, [experienceBlockImages.length]);

  const toggleExperienceBlockSide = () => {
    setExperienceBlockState(prev => ({
      ...prev,
      side: prev.side === 'right' ? 'left' : 'right',
      lastManualChange: Date.now()
    }));
  };

  const styles = darkMode ? {
    textColor: '#ffffff',
    sectionBg: '#1a1a1a',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#444444'
  } : {
    textColor: '#333333',
    sectionBg: '#f9f9f9',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#e5e5e5'
  };

  const currentImage = experienceBlockImages[experienceBlockState.currentIndex];

  return (
    <div style={{ 
      background: styles.sectionBg, 
      padding: '80px 20px', 
      marginTop: '60px',
      borderTop: `1px solid ${styles.cardBorder}`,
      borderBottom: `1px solid ${styles.cardBorder}`
    }}>
      <div className="experience-container" style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '60px', 
        flexWrap: 'wrap',
        flexDirection: experienceBlockState.side === 'right' ? 'row' : 'row-reverse'
      }}>
        {/* Texto */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2 style={{ fontSize: '36px', color: styles.textColor, marginBottom: '20px', fontWeight: '800' }}>
            <span style={{ color: styles.redAccent }}>30 Años</span> de {currentImage.title}
          </h2>
          <p style={{ fontSize: '18px', lineHeight: '1.8', color: darkMode ? '#cccccc' : '#555', marginBottom: '25px' }}>
            {currentImage.content}
          </p>
          {/* ... lista de características */}
        </div>
        
        {/* Imagen */}
        <div 
          style={{ 
            flex: 1, 
            minWidth: '300px',
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            cursor: 'pointer'
          }}
          onClick={toggleExperienceBlockSide}
        >
          <img 
            src={currentImage.img} 
            alt="30 Años de Garantía de Calidad"
            style={{ 
              width: '100%', 
              height: '400px', 
              objectFit: 'cover'
            }} 
          />
        </div>
      </div>
    </div>
  );
}