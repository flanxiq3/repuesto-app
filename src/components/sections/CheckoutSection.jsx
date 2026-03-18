import React, { useState } from 'react';
import { X, ArrowLeft, CreditCard, Smartphone } from 'lucide-react';
import { CheckoutForm, PaymentSummary, PaymentMethodSelector, OrderConfirmation } from '../../server/components/checkout';
import { useCheckout } from '../../server/hooks/useCheckout';

export default function CheckoutSection({ 
  darkMode, 
  cart, 
  isOpen, 
  onClose,
  clearCart 
}) {
  const [step, setStep] = useState(1); // 1: Datos, 2: Pago, 3: Confirmación
  const [paymentMethod, setPaymentMethod] = useState('yape');
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerAddress: '',
    customerCity: 'Lima',
    customerDistrict: ''
  });

  const {
    loading,
    error,
    order,
    paymentToken,
    calculateTotals,
    startCheckout,
    completeCheckout
  } = useCheckout();

  const totals = calculateTotals(cart);

  const styles = darkMode ? {
    bg: '#121212',
    cardBg: '#1e1e1e',
    textColor: '#ffffff',
    borderColor: '#333',
    overlayBg: 'rgba(0, 0, 0, 0.8)'
  } : {
    bg: '#ffffff',
    cardBg: '#f9f9f9',
    textColor: '#333333',
    borderColor: '#e5e5e5',
    overlayBg: 'rgba(0, 0, 0, 0.5)'
  };

  if (!isOpen) return null;

  const handleFormSubmit = () => {
    setStep(2);
  };

  const handlePaymentSubmit = async () => {
    try {
      // Crear orden en el backend
      const result = await startCheckout(cart, formData);
      
      if (!result.success) {
        alert('Error al crear la orden: ' + result.error);
        return;
      }

      if (paymentMethod === 'yape') {
        // Para Yape, simplemente mostramos confirmación
        // (en producción, aquí mostrarías el QR de Yape)
        setStep(3);
        clearCart();
      } else {
        // Para tarjeta, aquí integrarías Izipay
        // Por ahora simulamos pago exitoso
        setTimeout(() => {
          setStep(3);
          clearCart();
        }, 2000);
      }
    } catch (err) {
      console.error('Error en checkout:', err);
      alert('Error al procesar el pago');
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      customerAddress: '',
      customerCity: 'Lima',
      customerDistrict: ''
    });
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: styles.overlayBg,
          zIndex: 10000,
          animation: 'fadeIn 0.3s'
        }}
        onClick={step === 3 ? null : handleClose}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '95%',
          maxWidth: step === 3 ? '800px' : '1100px',
          maxHeight: '90vh',
          background: styles.bg,
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          zIndex: 10001,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.3s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {step !== 3 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 30px',
            borderBottom: `2px solid ${styles.borderColor}`,
            background: darkMode ? '#1e1e1e' : '#f9f9f9'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = darkMode ? '#2d2d2d' : '#e5e5e5';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <ArrowLeft size={24} color={styles.textColor} />
                </button>
              )}
              <h2 style={{
                fontSize: '24px',
                fontWeight: '800',
                color: styles.textColor,
                margin: 0
              }}>
                {step === 1 ? 'Datos de envío' : 'Método de pago'}
              </h2>
            </div>

            {/* Steps indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: step >= 1 ? '#dc2626' : styles.borderColor,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: '700'
              }}>
                1
              </div>
              <div style={{ width: '40px', height: '2px', background: step >= 2 ? '#dc2626' : styles.borderColor }}></div>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: step >= 2 ? '#dc2626' : styles.borderColor,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: '700'
              }}>
                2
              </div>
            </div>

            <button
              onClick={handleClose}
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
                e.currentTarget.style.background = '#dc2626';
                e.currentTarget.style.borderColor = '#dc2626';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = styles.borderColor;
              }}
            >
              <X size={20} color={styles.textColor} />
            </button>
          </div>
        )}

        {/* Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: step === 3 ? '0' : '30px'
        }}>
          {step === 1 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 400px',
              gap: '30px'
            }}>
              <CheckoutForm
                darkMode={darkMode}
                formData={formData}
                setFormData={setFormData}
                onNext={handleFormSubmit}
              />
              <PaymentSummary
                darkMode={darkMode}
                cart={cart}
                totals={totals}
              />
            </div>
          )}

          {step === 2 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 400px',
              gap: '30px'
            }}>
              <div>
                <PaymentMethodSelector
                  darkMode={darkMode}
                  selectedMethod={paymentMethod}
                  setSelectedMethod={setPaymentMethod}
                />

                {/* Botón confirmar pago */}
                <button
                  onClick={handlePaymentSubmit}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: loading ? '#999' : '#dc2626',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '18px',
                    fontWeight: '700',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    marginTop: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    if (!loading) {
                      e.currentTarget.style.background = '#b91c1c';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!loading) {
                      e.currentTarget.style.background = '#dc2626';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {loading ? (
                    'Procesando...'
                  ) : (
                    <>
                      {paymentMethod === 'yape' ? <Smartphone size={20} /> : <CreditCard size={20} />}
                      Confirmar compra - S/. {totals.total.toFixed(2)}
                    </>
                  )}
                </button>
              </div>

              <PaymentSummary
                darkMode={darkMode}
                cart={cart}
                totals={totals}
              />
            </div>
          )}

          {step === 3 && (
            <OrderConfirmation
              darkMode={darkMode}
              order={order}
              customerData={formData}
              totals={totals}
            />
          )}
        </div>
      </div>

      {/* Animaciones */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, -40%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
        @media (max-width: 768px) {
          [style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
