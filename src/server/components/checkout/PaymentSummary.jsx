import React from 'react';
import { ShoppingBag, Truck, DollarSign } from 'lucide-react';

export default function PaymentSummary({ darkMode, cart, totals }) {
  const styles = darkMode ? {
    cardBg: '#2d2d2d',
    textColor: '#ffffff',
    mutedText: '#aaaaaa',
    borderColor: '#444',
    redAccent: '#dc2626'
  } : {
    cardBg: '#f9f9f9',
    textColor: '#333333',
    mutedText: '#666666',
    borderColor: '#e5e5e5',
    redAccent: '#dc2626'
  };

  // Agrupar productos iguales
  const groupedCart = cart.reduce((acc, item) => {
    const existing = acc.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  return (
    <div style={{
      background: styles.cardBg,
      borderRadius: '12px',
      padding: '20px',
      border: `1px solid ${styles.borderColor}`,
      position: 'sticky',
      top: '20px'
    }}>
      <h3 style={{ 
        fontSize: '18px', 
        fontWeight: '700', 
        marginBottom: '20px',
        color: styles.textColor,
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <ShoppingBag size={20} />
        Resumen del pedido
      </h3>

      {/* Lista de productos */}
      <div style={{ 
        marginBottom: '20px',
        maxHeight: '300px',
        overflowY: 'auto'
      }}>
        {groupedCart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '15px',
              paddingBottom: '15px',
              borderBottom: `1px solid ${styles.borderColor}`
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{
                width: '60px',
                height: '60px',
                objectFit: 'cover',
                borderRadius: '6px'
              }}
            />
            <div style={{ flex: 1 }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '600',
                color: styles.textColor,
                marginBottom: '4px',
                lineHeight: '1.3'
              }}>
                {item.name}
              </h4>
              <div style={{
                fontSize: '12px',
                color: styles.mutedText,
                marginBottom: '4px'
              }}>
                Cantidad: {item.quantity}
              </div>
              <div style={{
                fontSize: '14px',
                fontWeight: '700',
                color: styles.redAccent
              }}>
                S/. {(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totales */}
      <div style={{ 
        borderTop: `2px solid ${styles.borderColor}`,
        paddingTop: '15px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '10px',
          fontSize: '14px',
          color: styles.textColor
        }}>
          <span>Subtotal ({cart.length} {cart.length === 1 ? 'producto' : 'productos'})</span>
          <span style={{ fontWeight: '600' }}>S/. {totals.subtotal.toFixed(2)}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
          fontSize: '14px',
          color: styles.textColor
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Truck size={16} />
            Envío
          </span>
          <span style={{ 
            fontWeight: '600',
            color: totals.shipping === 0 ? '#22c55e' : styles.textColor
          }}>
            {totals.shipping === 0 ? 'GRATIS' : `S/. ${totals.shipping.toFixed(2)}`}
          </span>
        </div>

        {totals.shipping === 0 && (
          <div style={{
            background: '#dcfce7',
            color: '#166534',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            marginBottom: '15px',
            fontWeight: '600',
            textAlign: 'center'
          }}>
            🎉 ¡Envío gratis por compra mayor a S/. 150!
          </div>
        )}

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: '15px',
          borderTop: `2px solid ${styles.borderColor}`,
          fontSize: '18px',
          fontWeight: '700',
          color: styles.textColor
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <DollarSign size={20} />
            Total
          </span>
          <span style={{ color: styles.redAccent }}>
            S/. {totals.total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Info adicional */}
      <div style={{
        marginTop: '20px',
        padding: '12px',
        background: darkMode ? '#1e1e1e' : '#f0f9ff',
        borderRadius: '6px',
        fontSize: '12px',
        color: styles.mutedText,
        lineHeight: '1.6'
      }}>
        <strong style={{ display: 'block', marginBottom: '6px', color: styles.textColor }}>
          📦 Información importante:
        </strong>
        • Tiempo de entrega: 24-48 horas hábiles<br/>
        • Te contactaremos por WhatsApp para confirmar<br/>
        • Todos nuestros productos tienen garantía
      </div>
    </div>
  );
}