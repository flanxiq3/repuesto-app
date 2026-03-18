import React from 'react';
import { CreditCard, Smartphone } from 'lucide-react';

export default function PaymentMethodSelector({ darkMode, selectedMethod, setSelectedMethod }) {
  const styles = darkMode ? {
    cardBg: '#2d2d2d',
    textColor: '#ffffff',
    borderColor: '#444',
    selectedBg: '#dc2626',
    selectedBorder: '#dc2626'
  } : {
    cardBg: '#ffffff',
    textColor: '#333333',
    borderColor: '#e5e5e5',
    selectedBg: '#dc2626',
    selectedBorder: '#dc2626'
  };

  const methods = [
    {
      id: 'yape',
      name: 'Yape',
      icon: <Smartphone size={24} />,
      description: 'Pago instantáneo con código QR',
      badge: 'Popular',
      badgeColor: '#9333ea'
    },
    {
      id: 'card',
      name: 'Tarjeta de Crédito/Débito',
      icon: <CreditCard size={24} />,
      description: 'Visa, Mastercard, American Express',
      badge: 'Seguro',
      badgeColor: '#22c55e'
    }
  ];

  return (
    <div>
      <h3 style={{ 
        fontSize: '18px', 
        fontWeight: '700', 
        marginBottom: '16px',
        color: styles.textColor
      }}>
        Método de pago
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {methods.map((method) => (
          <div
            key={method.id}
            onClick={() => setSelectedMethod(method.id)}
            style={{
              padding: '20px',
              borderRadius: '12px',
              border: `2px solid ${selectedMethod === method.id ? styles.selectedBorder : styles.borderColor}`,
              background: selectedMethod === method.id ? 'rgba(220, 38, 38, 0.05)' : styles.cardBg,
              cursor: 'pointer',
              transition: 'all 0.3s',
              position: 'relative'
            }}
            onMouseOver={(e) => {
              if (selectedMethod !== method.id) {
                e.currentTarget.style.borderColor = styles.selectedBorder;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseOut={(e) => {
              if (selectedMethod !== method.id) {
                e.currentTarget.style.borderColor = styles.borderColor;
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            {/* Badge */}
            {method.badge && (
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: method.badgeColor,
                color: 'white',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: '700'
              }}>
                {method.badge}
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Radio button */}
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: `2px solid ${selectedMethod === method.id ? styles.selectedBg : styles.borderColor}`,
                background: selectedMethod === method.id ? styles.selectedBg : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.3s'
              }}>
                {selectedMethod === method.id && (
                  <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: 'white'
                  }}></div>
                )}
              </div>

              {/* Icon */}
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '10px',
                background: darkMode ? '#1e1e1e' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: selectedMethod === method.id ? styles.selectedBg : styles.textColor,
                flexShrink: 0
              }}>
                {method.icon}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <h4 style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: styles.textColor,
                  marginBottom: '4px'
                }}>
                  {method.name}
                </h4>
                <p style={{
                  fontSize: '13px',
                  color: darkMode ? '#aaa' : '#666',
                  margin: 0,
                  lineHeight: '1.4'
                }}>
                  {method.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info de seguridad */}
      <div style={{
        marginTop: '16px',
        padding: '12px 16px',
        background: darkMode ? '#1e1e1e' : '#f0fdf4',
        borderRadius: '8px',
        border: `1px solid ${darkMode ? '#333' : '#86efac'}`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '13px',
        color: darkMode ? '#aaa' : '#166534'
      }}>
        <span style={{ fontSize: '18px' }}>🔒</span>
        <span>
          <strong>Pago 100% seguro.</strong> Tus datos están protegidos con encriptación SSL.
        </span>
      </div>
    </div>
  );
}