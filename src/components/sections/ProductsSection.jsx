import React, { useState } from 'react';
import { ChevronLeft as ArrowLeft, ChevronRight as ArrowRight } from 'lucide-react';
import ProductCard from '../ui/ProductCard';

export default function ProductsSection({ darkMode, products, openProductModal, addToCart }) {
  const [productSlideIndex, setProductSlideIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const nextProductSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setProductSlideIndex((prev) => (prev + 1) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevProductSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setProductSlideIndex((prev) => (prev - 1 + products.length) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Productos para mostrar en el carrusel
  const displayedProducts = [
    ...products.slice(productSlideIndex, productSlideIndex + 4),
    ...products.slice(0, Math.max(0, 4 - (products.length - productSlideIndex)))
  ];

  const styles = darkMode ? {
    textColor: '#ffffff',
    cardBg: '#1e1e1e',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#333333',
    sectionBg: '#1a1a1a'
  } : {
    textColor: '#333333',
    cardBg: '#ffffff',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#e5e5e5',
    sectionBg: '#f9f9f9'
  };

  return (
    <div style={{ 
      padding: '60px 20px', 
      maxWidth: '1200px', 
      margin: '0 auto', 
      position: 'relative',
      background: styles.sectionBg 
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px', position: 'relative' }}>
        <h2 style={{ fontSize: '28px', color: styles.textColor, marginBottom: '10px' }}>NUESTROS PRODUCTOS</h2>
        <p style={{ fontSize: '18px', color: darkMode ? '#aaaaaa' : '#666' }}>Productos Destacados</p>
        
        {/* Flechas del carrusel */}
        <button 
          onClick={prevProductSlide}
          disabled={isAnimating}
          style={{
            position: 'absolute',
            left: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            background: styles.redAccent,
            border: 'none',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isAnimating ? 'not-allowed' : 'pointer',
            zIndex: 10,
            transition: 'all 0.3s',
            opacity: isAnimating ? 0.5 : 1
          }}
          onMouseOver={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.background = styles.buttonHover;
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            }
          }}
          onMouseOut={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.background = styles.redAccent;
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }
          }}
        >
          <ArrowLeft size={24} color="white" />
        </button>
        
        <button 
          onClick={nextProductSlide}
          disabled={isAnimating}
          style={{
            position: 'absolute',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            background: styles.redAccent,
            border: 'none',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isAnimating ? 'not-allowed' : 'pointer',
            zIndex: 10,
            transition: 'all 0.3s',
            opacity: isAnimating ? 0.5 : 1
          }}
          onMouseOver={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.background = styles.buttonHover;
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            }
          }}
          onMouseOut={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.background = styles.redAccent;
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }
          }}
        >
          <ArrowRight size={24} color="white" />
        </button>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '30px',
        marginTop: '40px'
      }}>
        {displayedProducts.slice(0, 4).map((product, index) => (
          <ProductCard
            key={`${product.id}-${index}`}
            product={product}
            darkMode={darkMode}
            openProductModal={openProductModal}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}