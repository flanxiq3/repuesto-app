// src/config/izipay.js

// ✅ Configuración de Izipay (Reemplaza con tus datos reales)
export const IZIPAY_CONFIG = {
  // Merchant ID proporcionado por Izipay
  merchantId: 'TU_MERCHANT_ID',
  
  // Public Key para el frontend
  publicKey: 'TU_PUBLIC_KEY',
  
  // API endpoint de Izipay
  apiEndpoint: 'https://api.micuentaweb.pe', // Producción
  // apiEndpoint: 'https://api.micuentaweb.pe/sandbox', // Sandbox para pruebas
  
  // Versión de la API
  apiVersion: 'V4.0',
  
  // Moneda (PEN = Soles peruanos)
  currency: 'PEN',
  
  // Configuración del formulario de pago
  formConfig: {
    // Modo del formulario
    formMode: 'EMBEDDED', // o 'REDIRECT'
    
    // Idioma
    language: 'es',
    
    // Tema visual
    theme: {
      primaryColor: '#dc2626',
      backgroundColor: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }
  }
};

// URLs de retorno después del pago
export const IZIPAY_URLS = {
  success: window.location.origin + '/checkout/success',
  error: window.location.origin + '/checkout/error',
  cancel: window.location.origin + '/checkout/cancel',
  notify: window.location.origin + '/api/izipay/notify' // IPN endpoint
};

// Función para generar firma HMAC-SHA256
export const generateIzipaySignature = (data, secretKey) => {
  // Esta función debe ejecutarse en el backend por seguridad
  // Aquí solo como referencia
  console.warn('generateIzipaySignature debe ejecutarse en el servidor');
  return null;
};

// Función para crear token de pago
export const createPaymentToken = async (amount, orderId) => {
  try {
    // En producción, esto debe hacerse desde tu backend
    // para proteger tu clave privada
    
    const response = await fetch('/api/izipay/create-token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convertir a centavos
        orderId: orderId,
        currency: IZIPAY_CONFIG.currency
      })
    });
    
    if (!response.ok) {
      throw new Error('Error al crear token de pago');
    }
    
    const data = await response.json();
    return {
      success: true,
      token: data.token,
      formToken: data.formToken
    };
  } catch (error) {
    console.error('Error creating payment token:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Función para inicializar el formulario de pago de Izipay
export const initializeIzipayForm = (formToken, containerId) => {
  return new Promise((resolve, reject) => {
    try {
      // Cargar el script de Izipay si no está cargado
      if (!window.KRGlue) {
        const script = document.createElement('script');
        script.src = `${IZIPAY_CONFIG.apiEndpoint}/static/js/krypton-client/V4.0/stable/kr-payment-form.min.js`;
        script.setAttribute('kr-public-key', IZIPAY_CONFIG.publicKey);
        script.onload = () => {
          initForm();
        };
        script.onerror = () => {
          reject(new Error('Error al cargar el script de Izipay'));
        };
        document.head.appendChild(script);
      } else {
        initForm();
      }
      
      function initForm() {
        window.KRGlue.loadLibrary(
          IZIPAY_CONFIG.apiEndpoint,
          IZIPAY_CONFIG.publicKey
        )
          .then(({ KR }) =>
            KR.setFormConfig({
              formToken: formToken,
              'kr-language': IZIPAY_CONFIG.formConfig.language,
            })
          )
          .then(({ KR }) =>
            KR.addForm(`#${containerId}`)
          )
          .then(({ KR, result }) => {
            // Manejar el resultado del pago
            KR.onSubmit((paymentResponse) => {
              if (paymentResponse.clientAnswer.orderStatus === 'PAID') {
                resolve({
                  success: true,
                  transactionId: paymentResponse.clientAnswer.transactions[0].uuid,
                  authorizationCode: paymentResponse.clientAnswer.transactions[0].transactionDetails.cardDetails.authorizationResponse,
                  orderDetails: paymentResponse.clientAnswer.orderDetails
                });
              } else {
                reject({
                  success: false,
                  status: paymentResponse.clientAnswer.orderStatus,
                  message: 'Pago no completado'
                });
              }
            });
            
            resolve({ KR, formInitialized: true });
          })
          .catch((error) => {
            reject(error);
          });
      }
    } catch (error) {
      reject(error);
    }
  });
};

export default IZIPAY_CONFIG;