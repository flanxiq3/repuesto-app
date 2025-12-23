// src/services/paymentService.js
import { createPaymentToken, initializeIzipayForm } from '../config/izipay';
import { updateOrderPayment } from './orderService';

// Iniciar proceso de pago con Izipay
export const initiatePayment = async (orderId, amount, orderNumber) => {
  try {
    // 1. Crear token de pago
    const tokenResponse = await createPaymentToken(amount, orderNumber);
    
    if (!tokenResponse.success) {
      throw new Error(tokenResponse.error || 'Error al crear token de pago');
    }

    return {
      success: true,
      formToken: tokenResponse.formToken,
      token: tokenResponse.token
    };
  } catch (error) {
    console.error('Error initiating payment:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Procesar resultado del pago
export const processPaymentResult = async (orderId, paymentResponse) => {
  try {
    let paymentStatus = 'pending';
    
    // Mapear estados de Izipay a nuestros estados
    switch (paymentResponse.orderStatus) {
      case 'PAID':
        paymentStatus = 'captured';
        break;
      case 'AUTHORIZED':
        paymentStatus = 'authorized';
        break;
      case 'REFUSED':
      case 'ERROR':
        paymentStatus = 'failed';
        break;
      case 'CANCELLED':
        paymentStatus = 'cancelled';
        break;
      default:
        paymentStatus = 'pending';
    }

    // Actualizar información de pago en la base de datos
    const updateResult = await updateOrderPayment(orderId, {
      status: paymentStatus,
      transactionId: paymentResponse.transactionId,
      authorizationCode: paymentResponse.authorizationCode
    });

    if (!updateResult.success) {
      throw new Error('Error al actualizar información de pago');
    }

    return {
      success: true,
      paymentStatus: paymentStatus,
      order: updateResult.order
    };
  } catch (error) {
    console.error('Error processing payment result:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Verificar estado del pago con Izipay
export const verifyPaymentStatus = async (transactionId) => {
  try {
    // Llamar al backend para verificar el estado del pago
    const response = await fetch('/api/izipay/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ transactionId })
    });

    if (!response.ok) {
      throw new Error('Error al verificar estado del pago');
    }

    const data = await response.json();
    
    return {
      success: true,
      status: data.status,
      details: data.details
    };
  } catch (error) {
    console.error('Error verifying payment:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Reembolsar pago
export const refundPayment = async (transactionId, amount, reason) => {
  try {
    // Llamar al backend para procesar el reembolso
    const response = await fetch('/api/izipay/refund', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        transactionId,
        amount: Math.round(amount * 100), // Convertir a centavos
        reason
      })
    });

    if (!response.ok) {
      throw new Error('Error al procesar reembolso');
    }

    const data = await response.json();
    
    return {
      success: true,
      refundId: data.refundId,
      status: data.status
    };
  } catch (error) {
    console.error('Error refunding payment:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

export default {
  initiatePayment,
  processPaymentResult,
  verifyPaymentStatus,
  refundPayment
};