// backend/controllers/orderController.js
const supabase = require('../config/supabase');

// Generar número de orden único
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD-${year}${month}${day}-${random}`;
};

// Crear nueva orden
const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      customerDistrict,
      subtotal,
      shipping,
      total,
      paymentMethod,
      items
    } = req.body;

    // Validaciones básicas
    if (!customerName || !customerEmail || !customerPhone || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Faltan datos requeridos'
      });
    }

    const orderNumber = generateOrderNumber();

    // Crear orden
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([
        {
          order_number: orderNumber,
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          customer_address: customerAddress,
          customer_city: customerCity || 'Lima',
          customer_district: customerDistrict || 'San Isidro',
          subtotal: subtotal,
          shipping: shipping || 0,
          total: total,
          status: 'pending',
          payment_method: paymentMethod || 'izipay',
          payment_status: 'pending'
        }
      ])
      .select()
      .single();

    if (orderError) {
      console.error('Error creating order:', orderError);
      return res.status(500).json({
        success: false,
        error: 'Error al crear la orden',
        details: orderError.message
      });
    }

    // Crear items de la orden
    const orderItems = items.map(item => ({
      order_id: order.id,
      product_id: item.id,
      product_name: item.name,
      product_image: item.img,
      product_brand: item.brand,
      product_category: item.category,
      quantity: item.quantity || 1,
      unit_price: item.price,
      subtotal: item.price * (item.quantity || 1)
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) {
      console.error('Error creating order items:', itemsError);
      return res.status(500).json({
        success: false,
        error: 'Error al crear items de la orden',
        details: itemsError.message
      });
    }

    return res.status(201).json({
      success: true,
      order: order,
      orderNumber: orderNumber
    });
  } catch (error) {
    console.error('Error in createOrder:', error);
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      details: error.message
    });
  }
};

// Obtener orden por ID
const getOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const { data: order, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('id', orderId)
      .single();

    if (error) {
      return res.status(404).json({
        success: false,
        error: 'Orden no encontrada'
      });
    }

    return res.json({
      success: true,
      order: order
    });
  } catch (error) {
    console.error('Error in getOrder:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al obtener la orden'
    });
  }
};

// Obtener orden por número de orden
const getOrderByNumber = async (req, res) => {
  try {
    const { orderNumber } = req.params;

    const { data: order, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('order_number', orderNumber)
      .single();

    if (error) {
      return res.status(404).json({
        success: false,
        error: 'Orden no encontrada'
      });
    }

    return res.json({
      success: true,
      order: order
    });
  } catch (error) {
    console.error('Error in getOrderByNumber:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al obtener la orden'
    });
  }
};

// Actualizar estado de la orden
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Estado inválido'
      });
    }

    const { data, error } = await supabase
      .from('orders')
      .update({ 
        status: status,
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        success: false,
        error: 'Error al actualizar estado'
      });
    }

    return res.json({
      success: true,
      order: data
    });
  } catch (error) {
    console.error('Error in updateOrderStatus:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al actualizar estado'
    });
  }
};

// Actualizar información de pago
const updateOrderPayment = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { paymentStatus, transactionId, authorizationCode } = req.body;

    const validPaymentStatuses = ['pending', 'authorized', 'captured', 'failed', 'refunded', 'cancelled'];
    if (!validPaymentStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        error: 'Estado de pago inválido'
      });
    }

    const updateData = {
      payment_status: paymentStatus,
      updated_at: new Date().toISOString()
    };

    if (transactionId) updateData.izipay_transaction_id = transactionId;
    if (authorizationCode) updateData.izipay_authorization_code = authorizationCode;
    
    // Si el pago fue capturado, cambiar estado de orden a processing
    if (paymentStatus === 'captured') {
      updateData.status = 'processing';
    }

    const { data, error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', orderId)
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        success: false,
        error: 'Error al actualizar información de pago'
      });
    }

    return res.json({
      success: true,
      order: data
    });
  } catch (error) {
    console.error('Error in updateOrderPayment:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al actualizar información de pago'
    });
  }
};

// Obtener órdenes por email
const getOrdersByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('customer_email', email)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(500).json({
        success: false,
        error: 'Error al obtener órdenes'
      });
    }

    return res.json({
      success: true,
      orders: orders
    });
  } catch (error) {
    console.error('Error in getOrdersByEmail:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al obtener órdenes'
    });
  }
};

module.exports = {
  createOrder,
  getOrder,
  getOrderByNumber,
  updateOrderStatus,
  updateOrderPayment,
  getOrdersByEmail
};