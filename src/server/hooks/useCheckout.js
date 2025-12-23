// src/hooks/useCheckout.js
import { useState } from 'react';
import { createOrder } from '../services/orderService';
import { initiatePayment, processPaymentResult } from '../services/paymentService';

export const useCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);
  const [paymentToken, setPaymentToken] = useState(null);

  // Calcular totales del carrito
  const calculateTotals = (cart) => {
    const subtotal = cart.reduce((sum, item) => {
      const quantity = item.quantity || 1;
      return sum + (item.price * quantity);
    }, 0);

    const shipping = subtotal >= 150 ? 0 : 15; // Envío gratis sobre S/. 150
    const total = subtotal + shipping;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      shipping: parseFloat(shipping.toFixed(2)),
      total: parseFloat(total.toFixed(2))
    };
  };

  // Validar datos del formulario
  const validateCheckoutForm = (formData) => {
    const errors = {};

    if (!formData.customerName || formData.customerName.trim().length < 3) {
      errors.customerName = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.customerEmail || !/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      errors.customerEmail = 'Email inválido';
    }

    if (!formData.customerPhone || formData.customerPhone.length < 9) {
      errors.customerPhone = 'Teléfono inválido';
    }

    if (!formData.customerAddress || formData.customerAddress.trim().length < 10) {
      errors.customerAddress = 'La dirección debe tener al menos 10 caracteres';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  };

  // Crear orden y preparar pago
  const startCheckout = async (cart, customerData) => {
    setLoading(true);
    setError(null);

    try {
      // Validar formulario
      const validation = validateCheckoutForm(customerData);
      if (!validation.isValid) {
        setError(validation.errors);
        setLoading(false);
        return { success: false, errors: validation.errors };
      }

      // Calcular totales
      const totals = calculateTotals(cart);

      // Agrupar items con cantidad
      const groupedCart = cart.reduce((acc, item) => {
        const existing = acc.find(i => i.id === item.id);
        if (existing) {
          existing.quantity = (existing.quantity || 1) + 1;
        } else {
          acc.push({ ...item, quantity: 1 });
        }
        return acc;
      }, []);

      // Crear orden en la base de datos
      const orderData = {
        customerName: customerData.customerName,
        customerEmail: customerData.customerEmail,
        customerPhone: customerData.customerPhone,
        customerAddress: customerData.customerAddress,
        customerCity: customerData.customerCity,
        customerDistrict: customerData.customerDistrict,
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        total: totals.total,
        paymentMethod: 'izipay',
        items: groupedCart
      };

      const orderResult = await createOrder(orderData);

      if (!orderResult.success) {
        throw new Error(orderResult.error || 'Error al crear la orden');
      }

      setOrder(orderResult.order);

      // Iniciar proceso de pago
      const paymentResult = await initiatePayment(
        orderResult.order.id,
        totals.total,
        orderResult.orderNumber
      );

      if (!paymentResult.success) {
        throw new Error(paymentResult.error || 'Error al iniciar el pago');
      }

      setPaymentToken(paymentResult.formToken);

      setLoading(false);
      return {
        success: true,
        order: orderResult.order,
        orderNumber: orderResult.orderNumber,
        paymentToken: paymentResult.formToken
      };
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err.message);
      setLoading(false);
      return {
        success: false,
        error: err.message
      };
    }
  };

  // Completar el checkout después del pago
  const completeCheckout = async (paymentResponse) => {
    setLoading(true);
    setError(null);

    try {
      if (!order) {
        throw new Error('No hay orden activa');
      }

      // Procesar resultado del pago
      const result = await processPaymentResult(order.id, paymentResponse);

      if (!result.success) {
        throw new Error(result.error || 'Error al procesar el pago');
      }

      setLoading(false);
      return {
        success: true,
        order: result.order,
        paymentStatus: result.paymentStatus
      };
    } catch (err) {
      console.error('Complete checkout error:', err);
      setError(err.message);
      setLoading(false);
      return {
        success: false,
        error: err.message
      };
    }
  };

  // Resetear el checkout
  const resetCheckout = () => {
    setOrder(null);
    setPaymentToken(null);
    setError(null);
    setLoading(false);
  };

  return {
    loading,
    error,
    order,
    paymentToken,
    calculateTotals,
    validateCheckoutForm,
    startCheckout,
    completeCheckout,
    resetCheckout
  };
};

export default useCheckout;