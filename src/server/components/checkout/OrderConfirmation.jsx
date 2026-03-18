import React from 'react';
import { CheckCircle, Package, Smartphone, Mail, MapPin, Calendar, Download, Share2 } from 'lucide-react';

export default function OrderConfirmation({ darkMode, order, customerData, totals }) {
  const styles = darkMode ? {
    bg: '#1e1e1e',
    cardBg: '#2d2d2d',
    textColor: '#ffffff',
    mutedText: '#aaaaaa',
    borderColor: '#444',
    successColor: '#22c55e'
  } : {
    bg: '#f9f9f9',
    cardBg: '#ffffff',
    textColor: '#333333',
    mutedText: '#666666',
    borderColor: '#e5e5e5',
    successColor: '#22c55e'
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const whatsappNumber = "51987654321";
  const whatsappMessage = `Hola! Acabo de realizar la orden ${order?.order_number}. Me gustaría confirmar mi pedido.`;
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      textAlign: 'center',
      maxWidth: '700px',
      margin: '0 auto'
    }}>
      {/* Icono de éxito */}
      <div style={{
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        background: 'rgba(34, 197, 94, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
        animation: 'scaleIn 0.5s ease-out'
      }}>
        <CheckCircle size={60} color={styles.successColor} />
      </div>

      {/* Título */}
      <h2 style={{
        fontSize: '28px',
        fontWeight: '800',
        color: styles.textColor,
        marginBottom: '12px'
      }}>
        ¡Pedido realizado con éxito! 🎉
      </h2>

      <p style={{
        fontSize: '16px',
        color: styles.mutedText,
        marginBottom: '32px',
        lineHeight: '1.6'
      }}>
        Hemos recibido tu orden y te contactaremos pronto por WhatsApp para confirmar los detalles.
      </p>

      {/* Mini Ticket */}
      <div style={{
        width: '100%',
        background: styles.cardBg,
        borderRadius: '16px',
        border: `2px solid ${styles.borderColor}`,
        padding: '30px',
        marginBottom: '24px',
        textAlign: 'left',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        {/* Header del ticket */}
        <div style={{
          borderBottom: `2px dashed ${styles.borderColor}`,
          paddingBottom: '20px',
          marginBottom: '20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{
              fontSize: '14px',
              color: styles.mutedText,
              fontWeight: '600'
            }}>
              ORDEN DE COMPRA
            </span>
            <span style={{
              background: '#22c55e',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '700'
            }}>
              CONFIRMADA
            </span>
          </div>
          <div style={{
            fontSize: '24px',
            fontWeight: '800',
            color: styles.textColor,
            fontFamily: 'monospace',
            letterSpacing: '1px'
          }}>
            {order?.order_number || 'ORD-XXXXXX'}
          </div>
        </div>

        {/* Detalles del cliente */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '700',
            color: styles.textColor,
            marginBottom: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Datos del cliente
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Package size={16} color={styles.mutedText} />
              <span style={{ fontSize: '14px', color: styles.textColor }}>
                {customerData.customerName}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={16} color={styles.mutedText} />
              <span style={{ fontSize: '14px', color: styles.textColor }}>
                {customerData.customerEmail}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Smartphone size={16} color={styles.mutedText} />
              <span style={{ fontSize: '14px', color: styles.textColor }}>
                +51 {customerData.customerPhone}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <MapPin size={16} color={styles.mutedText} style={{ marginTop: '2px' }} />
              <span style={{ fontSize: '14px', color: styles.textColor, lineHeight: '1.5' }}>
                {customerData.customerAddress}, {customerData.customerDistrict}, Lima
              </span>
            </div>
          </div>
        </div>

        {/* Resumen de compra */}
        <div style={{
          borderTop: `2px dashed ${styles.borderColor}`,
          paddingTop: '20px'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '700',
            color: styles.textColor,
            marginBottom: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Resumen de compra
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: styles.mutedText }}>Subtotal</span>
              <span style={{ color: styles.textColor, fontWeight: '600' }}>
                S/. {totals.subtotal.toFixed(2)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: styles.mutedText }}>Envío</span>
              <span style={{ 
                color: totals.shipping === 0 ? '#22c55e' : styles.textColor, 
                fontWeight: '600' 
              }}>
                {totals.shipping === 0 ? 'GRATIS' : `S/. ${totals.shipping.toFixed(2)}`}
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '18px',
              marginTop: '8px',
              paddingTop: '12px',
              borderTop: `1px solid ${styles.borderColor}`
            }}>
              <span style={{ color: styles.textColor, fontWeight: '700' }}>Total</span>
              <span style={{ color: '#dc2626', fontWeight: '800' }}>
                S/. {totals.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Fecha */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '16px',
          padding: '12px',
          background: darkMode ? '#1e1e1e' : '#f9f9f9',
          borderRadius: '8px',
          fontSize: '13px',
          color: styles.mutedText
        }}>
          <Calendar size={16} />
          <span>
            {formatDate(order?.created_at || new Date())}
          </span>
        </div>
      </div>

      {/* Mensaje importante */}
      <div style={{
        width: '100%',
        background: '#fef3c7',
        border: '2px solid #fbbf24',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
        textAlign: 'left'
      }}>
        <div style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '24px', flexShrink: 0 }}>📸</span>
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#92400e',
              marginBottom: '8px'
            }}>
              ¡Importante! Guarda tu comprobante
            </h4>
            <p style={{
              fontSize: '14px',
              color: '#78350f',
              lineHeight: '1.6',
              margin: 0
            }}>
              Toma captura de pantalla de esta confirmación. Te contactaremos por WhatsApp en las próximas horas para coordinar la entrega de tu pedido.
            </p>
          </div>
        </div>
      </div>

      {/* Botones de acción */}
      <div style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {/* Botón WhatsApp */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: '100%',
            padding: '16px',
            background: '#25D366',
            color: 'white',
            borderRadius: '12px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontSize: '16px',
            fontWeight: '700',
            transition: 'all 0.3s',
            border: 'none',
            cursor: 'pointer'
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
          <Smartphone size={20} />
          Confirmar pedido por WhatsApp
        </a>

        {/* Botón descargar */}
        <button
          onClick={() => window.print()}
          style={{
            width: '100%',
            padding: '14px',
            background: 'transparent',
            color: styles.textColor,
            border: `2px solid ${styles.borderColor}`,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = darkMode ? '#2d2d2d' : '#f9f9f9';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <Download size={18} />
          Descargar comprobante
        </button>
      </div>

      {/* Animación CSS */}
      <style>{`
        @keyframes scaleIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}