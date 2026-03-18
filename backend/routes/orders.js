// backend/routes/orders.js
const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrder,
  getOrderByNumber,
  updateOrderStatus,
  updateOrderPayment,
  getOrdersByEmail
} = require('../controllers/orderController');

// Crear nueva orden
router.post('/', createOrder);

// Obtener orden por ID
router.get('/:orderId', getOrder);

// Obtener orden por número de orden
router.get('/number/:orderNumber', getOrderByNumber);

// Obtener órdenes por email
router.get('/email/:email', getOrdersByEmail);

// Actualizar estado de orden
router.patch('/:orderId/status', updateOrderStatus);

// Actualizar información de pago
router.patch('/:orderId/payment', updateOrderPayment);

module.exports = router;