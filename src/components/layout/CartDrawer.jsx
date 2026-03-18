import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';

export default function CartDrawer({ darkMode, cart, cartOpen, setCartOpen, removeFromCart, openCheckout }) {
  const styles = darkMode ? {
    bg: '#1e1e1e',
    textColor: '#ffffff',
    borderColor: '#333333',
    cardBg: '#2d2d2d',
    redAccent: '#dc2626'
  } : {
    bg: '#ffffff',
    textColor: '#333333',
    borderColor: '#e5e5e5',
    cardBg: '#f9f9f9',
    redAccent: '#dc2626'
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // ✅ Si no está abierto, no renderizar nada
  if (!cartOpen) return null;
  
  return (
    <>
      {/* ✅ Overlay con z-index alto */}
      <div 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0,
          width: '100vw', 
          height: '100vh', 
          background: 'rgba(0,0,0,0.6)',
          zIndex: 10000, // ✅ MUY ALTO
          animation: 'fadeIn 0.3s'
        }} 
        onClick={() => setCartOpen(false)}
      />
      
      {/* ✅ Drawer del carrito con z-index aún más alto */}
      <div 
        style={{ 
          position: 'fixed', 
          right: 0,
          top: 0, 
          width: '420px', 
          maxWidth: '90vw', 
          height: '100vh',
          background: styles.bg,
          boxShadow: '-4px 0 20px rgba(0,0,0,0.3)',
          zIndex: 10001, // ✅ POR ENCIMA DEL OVERLAY
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.3s ease-out'
        }} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header del carrito */}
        <div style={{ 
          padding: '25px 20px',
          borderBottom: `2px solid ${styles.borderColor}`,
          background: styles.cardBg,
          flexShrink: 0
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShoppingBag size={24} color={styles.redAccent} />
              <h3 style={{ 
                color: styles.textColor, 
                margin: 0,
                fontSize: '20px',
                fontWeight: '700'
              }}>
                Mi Carrito ({cart.length})
              </h3>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              style={{
                background: 'transparent',
                border: `2px solid ${styles.borderColor}`,
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = styles.redAccent;
                e.currentTarget.style.borderColor = styles.redAccent;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = styles.borderColor;
              }}
            >
              <X size={20} color={styles.textColor} />
            </button>
          </div>
        </div>

        {/* Contenido del carrito */}
        <div style={{ 
          flex: 1,
          overflowY: 'auto',
          padding: '20px'
        }}>
          {cart.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: styles.textColor
            }}>
              <ShoppingBag size={64} color={styles.borderColor} style={{ marginBottom: '20px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Tu carrito está vacío</h3>
              <p style={{ color: darkMode ? '#999' : '#666', fontSize: '14px' }}>
                Agrega productos para comenzar tu compra
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {cart.map((item, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '15px',
                    padding: '15px',
                    background: styles.cardBg,
                    borderRadius: '8px',
                    border: `1px solid ${styles.borderColor}`,
                    transition: 'all 0.3s'
                  }}
                >
                  {/* Imagen del producto */}
                  <img 
                    src={item.img} 
                    alt={item.name}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '6px'
                    }}
                  />
                  
                  {/* Información del producto */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h4 style={{ 
                      fontSize: '14px', 
                      color: styles.textColor,
                      margin: 0,
                      fontWeight: '600',
                      lineHeight: '1.3'
                    }}>
                      {item.name}
                    </h4>
                    <div style={{ 
                      fontSize: '16px', 
                      color: styles.redAccent,
                      fontWeight: 'bold'
                    }}>
                      S/. {item.price.toFixed(2)}
                    </div>
                    <button
                      onClick={() => removeFromCart(index)}
                      style={{
                        alignSelf: 'flex-start',
                        background: 'transparent',
                        border: 'none',
                        color: styles.redAccent,
                        cursor: 'pointer',
                        fontSize: '13px',
                        padding: '4px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontWeight: '600',
                        transition: 'opacity 0.3s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
                      onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      <Trash2 size={14} />
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer del carrito */}
        {cart.length > 0 && (
          <div style={{ 
            padding: '20px',
            borderTop: `2px solid ${styles.borderColor}`,
            background: styles.cardBg,
            flexShrink: 0
          }}>
            {/* Subtotal */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '15px',
              fontSize: '16px',
              color: styles.textColor
            }}>
              <span>Subtotal:</span>
              <span style={{ fontWeight: '600' }}>S/. {total.toFixed(2)}</span>
            </div>
            
            {/* Total */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '20px',
              fontSize: '20px',
              color: styles.textColor,
              fontWeight: 'bold',
              paddingTop: '15px',
              borderTop: `1px solid ${styles.borderColor}`
            }}>
              <span>Total:</span>
              <span style={{ color: styles.redAccent }}>S/. {total.toFixed(2)}</span>
            </div>
            
            {/* Botones de acción */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => {
                  setCartOpen(false);
                  openCheckout();
                }}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: styles.redAccent,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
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
                Proceder al Pago
              </button>
              <button
                onClick={() => setCartOpen(false)}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'transparent',
                  color: styles.textColor,
                  border: `2px solid ${styles.borderColor}`,
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = styles.cardBg;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                Seguir Comprando
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ✅ Animaciones CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}