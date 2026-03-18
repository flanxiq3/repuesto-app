// backend/routes/payment.js
const express = require('express');
const router = express.Router();
const {
  createPaymentToken,
  verifyPayment,
  handleIPN,
  refundPayment
} = require('../controllers/izipayController');

// Crear token de pago
router.post('/create-token', createPaymentToken);

// Verificar estado del pago
router.post('/verify', verifyPayment);

// Webhook de Izipay (IPN)
router.post('/notify', handleIPN);

// Procesar reembolso
router.post('/refund', refundPayment);

module.exports = router;