import React, { useState, useEffect } from 'react';
import { 
  X, ShoppingCart, Star, Check, Package, Shield, Truck, Zap, 
  ChevronLeft as ArrowLeft, ChevronRight as ArrowRight, Plus, Minus 
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductModal({ 
  darkMode, 
  productModalOpen, 
  selectedProduct, 
  closeProductModal, 
  addToCart,
  products,
  openProductModal
}) {
  const [recommendedProductsIndex, setRecommendedProductsIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [currentProduct, setCurrentProduct] = useState(selectedProduct);
  
  useEffect(() => {
    if (selectedProduct) {
      setCurrentProduct(selectedProduct);
      setQuantity(1);
    }
  }, [selectedProduct]);

  if (!productModalOpen || !currentProduct) return null;

  const recommendedProducts = products.filter(p => p.id !== currentProduct?.id).slice(0, 10);
  
  const nextRecommended = () => {
    setRecommendedProductsIndex((prev) => (prev + 1) % recommendedProducts.length);
  };

  const prevRecommended = () => {
    setRecommendedProductsIndex((prev) => (prev - 1 + recommendedProducts.length) % recommendedProducts.length);
  };

  const increaseQuantity = () => {
    if (quantity < 200) setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleQuantityInput = (e) => {
    const value = parseInt(e.target.value) || 1;
    if (value >= 1 && value <= 200) {
      setQuantity(value);
    }
  };

  const addToCartWithQuantity = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(currentProduct);
    }
  };

  const changeProduct = (product) => {
    setCurrentProduct(product);
    setQuantity(1);
    const modalContent = document.getElementById('modal-content');
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const styles = darkMode ? {
    cardBg: '#1e1e1e',
    textColor: '#ffffff',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#333333',
    inputBg: '#2d2d2d',
    accentColor: '#ff8200'
  } : {
    cardBg: '#ffffff',
    textColor: '#333333',
    redAccent: '#dc2626',
    buttonHover: '#b91c1c',
    cardBorder: '#e5e5e5',
    inputBg: '#ffffff',
    accentColor: '#dc2626'
  };

  // ✅ Generar mensaje de WhatsApp con imagen y detalles
  const generateWhatsAppMessage = () => {
    const productUrl = `${window.location.origin}?product=${currentProduct.id}`;
    const total = (currentProduct.price * quantity).toFixed(2);
    
    const message = `¡Hola! 👋

Quiero ordenar este producto:

🔧 *${currentProduct.name}*
📦 Cantidad: ${quantity} ${quantity > 1 ? 'unidades' : 'unidad'}
💰 Precio unitario: S/. ${currentProduct.price}
💵 Total: S/. ${total}

📊 Detalles:
• Marca: ${currentProduct.brand || 'N/A'}
• Categoría: ${currentProduct.category || 'N/A'}
${currentProduct.model ? `• Modelo compatible: ${currentProduct.model}` : ''}

🔗 Ver producto: ${productUrl}
🖼️ Imagen: ${currentProduct.img}

¿Está disponible para entrega?`;

    return encodeURIComponent(message);
  };

  const whatsappNumber = "51960135357";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`;

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      background: 'rgba(0,0,0,0.8)', 
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }} onClick={closeProductModal}>
      <div style={{ 
        width: '100%',
        maxWidth: '1200px',
        maxHeight: '90vh',
        background: styles.cardBg,
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 10px 50px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column'
      }} onClick={(e) => e.stopPropagation()}>
        {/* Header del modal */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '20px',
          borderBottom: `1px solid ${styles.cardBorder}`,
          background: darkMode ? '#2d2d2d' : '#f9f9f9'
        }}>
          <h2 style={{ fontSize: '24px', color: styles.textColor, margin: 0, flex: 1 }}>
            {currentProduct.name}
          </h2>
          <button 
            onClick={closeProductModal}
            style={{
              background: 'transparent',
              border: `2px solid ${styles.cardBorder}`,
              color: styles.textColor,
              padding: '8px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Contenido del modal */}
        <div 
          id="modal-content"
          style={{ 
            overflowY: 'auto', 
            padding: '20px',
            flex: 1
          }}
        >
          <div className="product-modal-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            marginBottom: '30px'
          }}>
            {/* Columna izquierda */}
            <div>
              <div style={{ 
                marginBottom: '20px',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                <img 
                  src={currentProduct.img} 
                  alt={currentProduct.name}
                  style={{ 
                    width: '100%', 
                    height: '300px', 
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }} 
                />
              </div>
              
              <div style={{ 
                background: darkMode ? '#2d2d2d' : '#f9f9f9', 
                padding: '20px', 
                borderRadius: '8px',
                marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '18px', marginBottom: '15px', color: styles.textColor }}>
                  Características principales
                </h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {(currentProduct.features || [
                    'Calidad garantizada',
                    'Compatible con múltiples modelos',
                    'Fácil instalación',
                    'Durabilidad comprobada'
                  ]).map((feature, index) => (
                    <li key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '10px',
                      marginBottom: '10px',
                      color: styles.textColor
                    }}>
                      <Check size={16} color={styles.redAccent} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Columna derecha */}
            <div>
              {/* Precio y rating */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '20px',
                paddingBottom: '20px',
                borderBottom: `1px solid ${styles.cardBorder}`
              }}>
                <div>
                  <div style={{ fontSize: '32px', color: styles.redAccent, fontWeight: 'bold' }}>
                    S/. {currentProduct.price}
                  </div>
                  {currentProduct.old && (
                    <div style={{ fontSize: '16px', color: '#999', textDecoration: 'line-through' }}>
                      S/. {currentProduct.old}
                    </div>
                  )}
                  {currentProduct.discount && (
                    <div style={{ 
                      display: 'inline-block',
                      background: '#22c55e',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      marginTop: '5px'
                    }}>
                      {currentProduct.discount} DESCUENTO
                    </div>
                  )}
                  {/* ✅ NUEVO: Mostrar SKU */}
                  {currentProduct.sku && (
                    <div style={{
                      marginTop: '12px',
                      padding: '8px 12px',
                      background: darkMode ? '#2d2d2d' : '#f0f9ff',
                      borderRadius: '6px',
                      display: 'inline-block'
                    }}>
                      <span style={{ 
                        fontSize: '12px', 
                        color: darkMode ? '#aaa' : '#666',
                        fontWeight: '600'
                      }}>
                        SKU:
                      </span>
                      <span style={{ 
                        fontSize: '13px', 
                        color: styles.textColor,
                        fontWeight: '700',
                        marginLeft: '6px',
                        fontFamily: 'monospace'
                      }}>
                        {currentProduct.sku}
                      </span>
                    </div>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={18} 
                        color={i < Math.floor(currentProduct.rating || 4.5) ? '#fbbf24' : '#d1d5db'} 
                        fill={i < Math.floor(currentProduct.rating || 4.5) ? '#fbbf24' : 'none'}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: '14px', color: '#22c55e' }}>
                    ✅ En stock
                  </div>
                </div>
              </div>

              {/* Selector de cantidad */}
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '12px', color: styles.textColor }}>
                  Cantidad
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    border: `2px solid ${styles.cardBorder}`,
                    borderRadius: '8px',
                    overflow: 'hidden'
                  }}>
                    <button
                      onClick={decreaseQuantity}
                      disabled={quantity <= 1}
                      style={{
                        padding: '12px 16px',
                        background: darkMode ? '#2d2d2d' : '#f9f9f9',
                        border: 'none',
                        cursor: quantity <= 1 ? 'not-allowed' : 'pointer',
                        color: styles.textColor,
                        opacity: quantity <= 1 ? 0.5 : 1,
                        transition: 'all 0.3s'
                      }}
                    >
                      <Minus size={18} />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={handleQuantityInput}
                      min="1"
                      max="200"
                      style={{
                        width: '80px',
                        textAlign: 'center',
                        border: 'none',
                        background: styles.inputBg,
                        color: styles.textColor,
                        fontSize: '18px',
                        fontWeight: 'bold',
                        padding: '12px 8px',
                        outline: 'none'
                      }}
                    />
                    <button
                      onClick={increaseQuantity}
                      disabled={quantity >= 200}
                      style={{
                        padding: '12px 16px',
                        background: darkMode ? '#2d2d2d' : '#f9f9f9',
                        border: 'none',
                        cursor: quantity >= 200 ? 'not-allowed' : 'pointer',
                        color: styles.textColor,
                        opacity: quantity >= 200 ? 0.5 : 1,
                        transition: 'all 0.3s'
                      }}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div style={{ 
                    fontSize: '14px', 
                    color: darkMode ? '#aaa' : '#666',
                    fontStyle: 'italic'
                  }}>
                    Máximo: 200 unidades
                  </div>
                </div>
                <div style={{ 
                  marginTop: '10px',
                  padding: '12px',
                  background: darkMode ? '#2d2d2d' : '#f0f9ff',
                  borderRadius: '6px',
                  fontSize: '14px',
                  color: styles.textColor
                }}>
                  <strong>Total:</strong> S/. {(currentProduct.price * quantity).toFixed(2)}
                </div>
              </div>
              
              {/* Descripción */}
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '10px', color: styles.textColor }}>
                  Descripción del producto
                </h3>
                <p style={{ lineHeight: '1.6', color: darkMode ? '#cccccc' : '#555' }}>
                  {currentProduct.description || 'Producto de alta calidad para tu vehículo.'}
                </p>
              </div>
              
              {/* Información adicional */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '15px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px',
                  padding: '12px',
                  background: darkMode ? '#2d2d2d' : '#f9f9f9',
                  borderRadius: '6px'
                }}>
                  <Package size={20} color={styles.redAccent} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#999' }}>Categoría</div>
                    <div style={{ fontSize: '14px', color: styles.textColor }}>
                      {currentProduct.category || 'General'}
                    </div>
                  </div>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px',
                  padding: '12px',
                  background: darkMode ? '#2d2d2d' : '#f9f9f9',
                  borderRadius: '6px'
                }}>
                  <Shield size={20} color={styles.redAccent} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#999' }}>Marca</div>
                    <div style={{ fontSize: '14px', color: styles.textColor }}>
                      {currentProduct.brand || 'Genérica'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Productos recomendados */}
          <div style={{ 
            marginTop: '40px',
            borderTop: `1px solid ${styles.cardBorder}`,
            paddingTop: '30px'
          }}>
            <h3 style={{ fontSize: '20px', marginBottom: '20px', color: styles.textColor }}>
              Productos recomendados para ti
            </h3>
            
            <div style={{ position: 'relative' }}>
              <button 
                onClick={prevRecommended}
                style={{
                  position: 'absolute',
                  left: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: styles.redAccent,
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = styles.buttonHover;
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = styles.redAccent;
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                <ArrowLeft size={20} color="white" />
              </button>
              
              <button 
                onClick={nextRecommended}
                style={{
                  position: 'absolute',
                  right: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: styles.redAccent,
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = styles.buttonHover;
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = styles.redAccent;
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                <ArrowRight size={20} color="white" />
              </button>
              
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                padding: '0 10px'
              }}>
                {recommendedProducts
                  .slice(recommendedProductsIndex, recommendedProductsIndex + 4)
                  .map((product) => (
                    <div
                      key={product.id}
                      onClick={() => changeProduct(product)}
                      style={{ cursor: 'pointer' }}
                    >
                      <ProductCard
                        product={product}
                        darkMode={darkMode}
                        openProductModal={() => {}}
                        addToCart={addToCart}
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer del modal */}
        <div style={{ 
          padding: '20px',
          borderTop: `1px solid ${styles.cardBorder}`,
          background: darkMode ? '#2d2d2d' : '#f9f9f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            {/* ✅ Botón WhatsApp */}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#25D366',
                color: 'white',
                border: 'none',
                padding: '12px 25px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s',
                textDecoration: 'none'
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
              💬 Ordenar por WhatsApp
            </a>

            {/* ✅ Botón añadir al carrito */}
            <button 
              onClick={addToCartWithQuantity}
              style={{
                background: styles.redAccent,
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = styles.buttonHover;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = styles.redAccent;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <ShoppingCart size={20} />
              Añadir {quantity > 1 ? `(${quantity})` : ''} al carrito
            </button>
          </div>
          <div style={{ 
            fontSize: '16px', 
            color: styles.textColor,
            fontWeight: 'bold'
          }}>
            Total: S/. {(currentProduct.price * quantity).toFixed(2)}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}