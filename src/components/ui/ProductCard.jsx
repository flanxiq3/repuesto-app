import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product, darkMode, openProductModal, addToCart }) {
  const styles = darkMode ? {
    cardBg: '#1e1e1e',
    textColor: '#ffffff',
    borderColor: '#ff8200',
    redAccent: '#dc2626',
    mutedText: '#aaaaaa'
  } : {
    cardBg: '#ffffff',
    textColor: '#333333',
    borderColor: '#e5e5e5',
    redAccent: '#dc2626',
    mutedText: '#666666'
  };

  // ✅ Generar mensaje de WhatsApp con detalles del producto
  const generateWhatsAppMessage = () => {
    const productUrl = `${window.location.origin}?product=${product.id}`;
    const message = `¡Hola! 👋

Estoy interesado en este producto:

🔧 *${product.name}*
💰 Precio: S/. ${product.price}
📦 Marca: ${product.brand || 'N/A'}
📂 Categoría: ${product.category || 'N/A'}

🔗 Ver producto: ${productUrl}

¿Está disponible?`;

    return encodeURIComponent(message);
  };

  const whatsappNumber = "51960135357";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`;

  return (
    <div 
  style={{ 
    background: styles.cardBg,
    border: `5px solid ${darkMode ? '#ff8200' : styles.borderColor}`,
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'all 0.3s',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    // ✅ Agrega esto para modo oscuro:
  boxShadow: 'none',  }}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = 'translateY(-8px)';
    e.currentTarget.style.boxShadow = darkMode 
      ? '0 12px 24px rgba(255, 130, 0, 0.45)'  // ✅ naranja en hover modo oscuro
      : '0 12px 24px rgba(0,0,0,0.15)';
  }}
   onMouseOut={(e) => {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'none'; // sin glow al soltar
}}
>
      {/* Imagen del producto */}
      <div 
        style={{ 
          position: 'relative',
          paddingTop: '75%',
          overflow: 'hidden',
          background: darkMode ? '#2d2d2d' : '#f5f5f5'
        }}
        onClick={() => openProductModal(product)}
      >
        <img 
          src={product.img} 
          alt={product.name}
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        
        {/* Badge de descuento */}
        {product.discount && (
          <div style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: '#22c55e',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
          }}>
            {product.discount}
          </div>
        )}

        {/* Botón de vista rápida */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            openProductModal(product);
          }}
          style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: 'rgba(0,0,0,0.7)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            opacity: 0,
            transition: 'opacity 0.3s',
            color: 'white'
          }}
          className="quick-view-btn"
        >
          <Eye size={18} />
        </button>
      </div>

      {/* Contenido */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Marca y categoría */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '8px',
          flexWrap: 'wrap'
        }}>
          {product.brand && (
            <span style={{
              fontSize: '11px',
              color: styles.mutedText,
              background: darkMode ? '#2d2d2d' : '#f5f5f5',
              padding: '4px 8px',
              borderRadius: '4px',
              fontWeight: '600'
            }}>
              {product.brand}
            </span>
          )}
          {product.category && (
            <span style={{
              fontSize: '11px',
              color: styles.mutedText,
              background: darkMode ? '#2d2d2d' : '#f5f5f5',
              padding: '4px 8px',
              borderRadius: '4px'
            }}>
              {product.category}
            </span>
          )}
        </div>

        {/* Nombre del producto */}
        <h3 
          style={{ 
            fontSize: '15px',
            color: styles.textColor,
            marginBottom: '12px',
            fontWeight: '600',
            lineHeight: '1.4',
            flex: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
          onClick={() => openProductModal(product)}
        >
          {product.name}
        </h3>

        {/* Precios */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ 
            fontSize: '24px', 
            color: styles.redAccent, 
            fontWeight: 'bold',
            marginBottom: '4px'
          }}>
            S/. {product.price}
          </div>
          {product.old && (
            <div style={{ 
              fontSize: '14px', 
              color: styles.mutedText,
              textDecoration: 'line-through'
            }}>
              S/. {product.old}
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          gap: '8px'
        }}>
          {/* ✅ Botón de WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: '100%',
              padding: '12px',
              background: '#25D366',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              textAlign: 'center'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#1da851';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#25D366';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontSize: '18px' }}>💬</span>
            Ordenar por WhatsApp
          </a>

          {/* ✅ Botón añadir al carrito */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            style={{
              width: '100%',
              padding: '12px',
              background: styles.redAccent,
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#b91c1c';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = styles.redAccent;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <ShoppingCart size={16} />
            Añadir al carrito
          </button>
        </div>
      </div>

      {/* CSS para el botón de vista rápida */}
      <style>{`
        div:hover .quick-view-btn {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}