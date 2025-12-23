import React, { useState } from 'react';
import { Search, X, ShoppingCart } from 'lucide-react';

export default function SearchBar({
  darkMode,
  searchTerm,
  setSearchTerm,
  filteredProducts,
  openProductModal,
  setPage,
  addToCart // ✅ NUEVO: para añadir al carrito
}) {
  const [showResults, setShowResults] = useState(false);

  const styles = darkMode ? {
    inputBg: '#2d2d2d',
    inputText: '#ffffff',
    dropdownBg: '#1e1e1e',
    dropdownBorder: '#444',
    hoverBg: '#333'
  } : {
    inputBg: '#ffffff',
    inputText: '#333',
    dropdownBg: '#ffffff',
    dropdownBorder: '#e5e5e5',
    hoverBg: '#f7f7f7'
  };

  const handleClose = () => {
    setShowResults(false);
    setSearchTerm('');
  };

  // ✅ Generar mensaje de WhatsApp optimizado
  const generateWhatsAppMessage = (product) => {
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

  const whatsappNumber = "51987654321";

  // Limitar a 5 resultados máximo
  const limitedResults = filteredProducts.slice(0, 5);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Input de búsqueda */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          placeholder="Buscar repuestos... Ej: Filtro de aceite Tucson"
          style={{
            width: '100%',
            padding: '16px 50px 16px 50px',
            border: 'none',
            borderRadius: '30px',
            fontSize: '16px',
            background: styles.inputBg,
            color: styles.inputText,
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            transition: 'all 0.3s',
            fontWeight: '500'
          }}
        />
        <Search 
          size={22} 
          style={{ 
            position: 'absolute', 
            left: '18px', 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: '#dc2626',
            pointerEvents: 'none'
          }} 
        />
        {searchTerm && (
          <button
            onClick={handleClose}
            style={{
              position: 'absolute',
              right: '15px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#dc2626',
              border: 'none',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s',
              color: 'white'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#b91c1c';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#dc2626';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Dropdown de resultados */}
      {showResults && searchTerm && (
        <div style={{
          position: 'absolute',
          top: '110%',
          left: 0,
          right: 0,
          background: styles.dropdownBg,
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          maxHeight: '500px',
          overflowY: 'auto',
          zIndex: 1000,
          border: `2px solid ${styles.dropdownBorder}`
        }}>
          {/* Header del dropdown */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 20px',
            borderBottom: `1px solid ${styles.dropdownBorder}`,
            position: 'sticky',
            top: 0,
            background: styles.dropdownBg,
            zIndex: 1
          }}>
            <span style={{ 
              fontSize: '14px', 
              fontWeight: '600', 
              color: styles.inputText,
              opacity: 0.7
            }}>
              {limitedResults.length > 0 
                ? `${limitedResults.length} resultado${limitedResults.length !== 1 ? 's' : ''} ${filteredProducts.length > 5 ? '(mostrando 5)' : ''}`
                : 'Sin resultados'}
            </span>
            <button
              onClick={handleClose}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = styles.hoverBg;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <X size={20} style={{ color: styles.inputText, opacity: 0.6 }} />
            </button>
          </div>

          {/* Lista de productos */}
          {limitedResults.length > 0 ? (
            <>
              {limitedResults.map((product) => (
                <div
                  key={product.id}
                  style={{
                    padding: '15px 20px',
                    borderBottom: `1px solid ${styles.dropdownBorder}`
                  }}
                >
                  <div
                    onClick={() => {
                      openProductModal(product);
                      setShowResults(false);
                    }}
                    style={{
                      display: 'flex',
                      gap: '15px',
                      cursor: 'pointer',
                      marginBottom: '12px'
                    }}
                  >
                    <img
                      src={product.img}
                      alt={product.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{
                        fontSize: '15px',
                        margin: '0 0 6px 0',
                        color: styles.inputText,
                        fontWeight: '600'
                      }}>
                        {product.name}
                      </h4>
                      <p style={{
                        fontSize: '13px',
                        color: styles.inputText,
                        opacity: 0.6,
                        margin: '0 0 6px 0'
                      }}>
                        {product.brand} • {product.model}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          fontSize: '16px',
                          fontWeight: '700',
                          color: '#dc2626'
                        }}>
                          S/. {product.price}
                        </span>
                        {product.old && (
                          <span style={{
                            fontSize: '13px',
                            textDecoration: 'line-through',
                            color: styles.inputText,
                            opacity: 0.5
                          }}>
                            S/. {product.old}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ✅ Botones de acción */}
                  <div style={{ 
                    display: 'flex', 
                    gap: '8px',
                    marginTop: '8px'
                  }}>
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage(product)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        background: '#25D366',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#1da851';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = '#25D366';
                      }}
                    >
                      💬 WhatsApp
                    </a>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        // Opcional: mostrar feedback
                      }}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        background: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#b91c1c';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = '#dc2626';
                      }}
                    >
                      <ShoppingCart size={14} />
                      Al carrito
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Botón ver todos */}
              {filteredProducts.length > 5 && (
                <div
                  onClick={() => {
                    setPage('repuestos');
                    setShowResults(false);
                  }}
                  style={{
                    padding: '15px 20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    color: '#dc2626',
                    transition: 'all 0.3s',
                    background: 'transparent'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = styles.hoverBg;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  Ver todos los {filteredProducts.length} resultados →
                </div>
              )}
            </>
          ) : (
            <div style={{
              padding: '40px 20px',
              textAlign: 'center',
              color: styles.inputText,
              opacity: 0.6
            }}>
              <Search size={40} style={{ marginBottom: '10px', opacity: 0.4 }} />
              <p style={{ fontSize: '15px', margin: 0 }}>
                No se encontraron productos
              </p>
            </div>
          )}
        </div>
      )}

      {/* Overlay */}
      {showResults && searchTerm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={handleClose}
        />
      )}
    </div>
  );
}