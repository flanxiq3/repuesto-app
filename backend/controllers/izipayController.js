// backend/controllers/izipayController.js
const axios = require('axios');
const { izipayConfig, getAuthHeader } = require('../config/izipay');

// Crear token de pago (formToken)
const createPaymentToken = async (req, res) => {
  try {
    const { amount, orderId, currency = 'PEN' } = req.body;

    if (!amount || !orderId) {
      return res.status(400).json({
        success: false,
        error: 'Faltan parámetros: amount y orderId son requeridos'
      });
    }

    // Convertir a centavos (Izipay trabaja en centavos)
    const amountInCents = Math.round(amount * 100);

    // Crear payload para Izipay
    const payload = {
      amount: amountInCents,
      currency: currency,
      orderId: orderId,
      customer: {
        email: req.body.customerEmail || 'cliente@ejemplo.com'
      }
    };

    // Llamar a la API de Izipay para crear el formToken
    const response = await axios.post(
      `${izipayConfig.apiEndpoint}/api-payment/V4/Charge/CreatePayment`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': getAuthHeader()
        }
      }
    );

    if (response.data && response.data.answer) {
      return res.json({
        success: true,
        formToken: response.data.answer.formToken,
        orderId: orderId
      });
    } else {
      throw new Error('Respuesta inválida de Izipay');
    }
  } catch (error) {
    console.error('Error creating payment token:', error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      error: 'Error al crear token de pago',
      details: error.response?.data || error.message
    });
  }
};

// Verificar estado del pago
const verifyPayment = async (req, res) => {
  try {
    const { transactionId } = req.body;

    if (!transactionId) {
      return res.status(400).json({
        success: false,
        error: 'transactionId es requerido'
      });
    }

    const response = await axios.post(
      `${izipayConfig.apiEndpoint}/api-payment/V4/Transaction/Get`,
      { uuid: transactionId },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': getAuthHeader()
        }
      }
    );

    if (response.data && response.data.answer) {
      return res.json({
        success: true,
        status: response.data.answer.orderStatus,
        details: response.data.answer
      });
    } else {
      throw new Error('Respuesta inválida de Izipay');
    }
  } catch (error) {
    console.error('Error verifying payment:', error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      error: 'Error al verificar el pago',
      details: error.response?.data || error.message
    });
  }
};

// Webhook/IPN para notificaciones de Izipay
const handleIPN = async (req, res) => {
  try {
    console.log('IPN recibido:', req.body);

    // Aquí procesas la notificación de Izipay
    // y actualizas el estado de la orden en Supabase

    const { kr_answer } = req.body;
    
    if (kr_answer) {
      const answer = JSON.parse(Buffer.from(kr_answer, 'base64').toString('utf-8'));
      
      // Actualizar orden en Supabase según el estado del pago
      // (implementar según tu lógica de negocio)
      
      return res.status(200).send('OK');
    }

    return res.status(400).send('Invalid IPN');
  } catch (error) {
    console.error('Error processing IPN:', error);
    return res.status(500).send('Error');
  }
};

// Procesar reembolso
const refundPayment = async (req, res) => {
  try {
    const { transactionId, amount, reason } = req.body;

    if (!transactionId || !amount) {
      return res.status(400).json({
        success: false,
        error: 'transactionId y amount son requeridos'
      });
    }

    const amountInCents = Math.round(amount * 100);

    const response = await axios.post(
      `${izipayConfig.apiEndpoint}/api-payment/V4/Transaction/CancelOrRefund`,
      {
        uuid: transactionId,
        amount: amountInCents,
        comment: reason || 'Reembolso solicitado por el cliente'
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': getAuthHeader()
        }
      }
    );

    if (response.data && response.data.answer) {
      return res.json({
        success: true,
        refundId: response.data.answer.transactionUuid,
        status: response.data.answer.detailedStatus
      });
    } else {
      throw new Error('Respuesta inválida de Izipay');
    }
  } catch (error) {
    console.error('Error refunding payment:', error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      error: 'Error al procesar el reembolso',
      details: error.response?.data || error.message
    });
  }
};

module.exports = {
  createPaymentToken,
  verifyPayment,
  handleIPN,
  refundPayment
};