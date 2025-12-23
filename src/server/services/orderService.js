// src/services/orderService.js
import { supabase, handleSupabaseError } from '../config/supabase';

// Generar número de orden único
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD-${year}${month}${day}-${random}`;
};

// Crear una nueva orden
export const createOrder = async (orderData) => {
  try {
    const orderNumber = generateOrderNumber();
    
    // Crear la orden
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([
        {
          order_number: orderNumber,
          customer_name: orderData.customerName,
          customer_email: orderData.customerEmail,
          customer_phone: orderData.customerPhone,
          customer_address: orderData.customerAddress,
          customer_city: orderData.customerCity || 'Lima',
          customer_district: orderData.customerDistrict || 'San Isidro',
          subtotal: orderData.subtotal,
          shipping: orderData.shipping || 0,
          total: orderData.total,
          status: 'pending',
          payment_method: orderData.paymentMethod || 'izipay',
          payment_status: 'pending'
        }
      ])
      .select()
      .single();

    if (orderError) throw orderError;

    // Crear los items de la orden
    const orderItems = orderData.items.map(item => ({
      order_id: order.id,
      product_id: item.id,
      product_name: item.name,
      product_image: item.img,
      quantity: item.quantity || 1,
      unit_price: item.price,
      subtotal: item.price * (item.quantity || 1)
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    return {
      success: true,
      order: order,
      orderNumber: orderNumber
    };
  } catch (error) {
    console.error('Error creating order:', error);
    return handleSupabaseError(error);
  }
};

// Obtener una orden por ID
export const getOrder = async (orderId) => {
  try {
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('id', orderId)
      .single();

    if (orderError) throw orderError;

    return {
      success: true,
      order: order
    };
  } catch (error) {
    console.error('Error fetching order:', error);
    return handleSupabaseError(error);
  }
};

// Obtener una orden por número de orden
export const getOrderByNumber = async (orderNumber) => {
  try {
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('order_number', orderNumber)
      .single();

    if (orderError) throw orderError;

    return {
      success: true,
      order: order
    };
  } catch (error) {
    console.error('Error fetching order:', error);
    return handleSupabaseError(error);
  }
};

// Actualizar estado de la orden
export const updateOrderStatus = async (orderId, status) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .update({ 
        status: status,
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      order: data
    };
  } catch (error) {
    console.error('Error updating order status:', error);
    return handleSupabaseError(error);
  }
};

// Actualizar información de pago
export const updateOrderPayment = async (orderId, paymentData) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .update({
        payment_status: paymentData.status,
        izipay_transaction_id: paymentData.transactionId,
        izipay_authorization_code: paymentData.authorizationCode,
        status: paymentData.status === 'captured' ? 'processing' : 'pending',
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      order: data
    };
  } catch (error) {
    console.error('Error updating payment:', error);
    return handleSupabaseError(error);
  }
};

// Obtener órdenes del cliente por email
export const getOrdersByEmail = async (email) => {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('customer_email', email)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      success: true,
      orders: orders
    };
  } catch (error) {
    console.error('Error fetching orders:', error);
    return handleSupabaseError(error);
  }
};

// Cancelar orden
export const cancelOrder = async (orderId) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      order: data
    };
  } catch (error) {
    console.error('Error cancelling order:', error);
    return handleSupabaseError(error);
  }
};

export default {
  createOrder,
  getOrder,
  getOrderByNumber,
  updateOrderStatus,
  updateOrderPayment,
  getOrdersByEmail,
  cancelOrder
};