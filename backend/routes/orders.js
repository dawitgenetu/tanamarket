const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ActivityLog = require('../models/ActivityLog');
const { auth, authorize } = require('../middleware/auth');
const axios = require('axios');

const router = express.Router();

// @route   POST /api/orders
// @desc    Create order
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Check stock and calculate total
    const items = [];
    let totalAmount = 0;

    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.product.name}`,
        });
      }

      const itemTotal = item.product.price * item.quantity;
      totalAmount += itemTotal;

      items.push({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      });
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
      shippingAddress: shippingAddress || req.user.address,
      paymentStatus: 'pending',
      orderStatus: 'pending',
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'create_order',
      entityType: 'order',
      entityId: order._id,
      details: { orderId: order._id, totalAmount },
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/orders/:id/payment
// @desc    Initialize Chapa payment
// @access  Private
router.post('/:id/payment', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user._id.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (order.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'Order already paid' });
    }

    // Initialize Chapa payment
    const chapaResponse = await axios.post(
      'https://api.chapa.co/v1/transaction/initialize',
      {
        amount: order.totalAmount,
        currency: 'ETB',
        email: order.user.email,
        first_name: order.user.name.split(' ')[0],
        last_name: order.user.name.split(' ').slice(1).join(' ') || '',
        phone_number: order.user.phone || '0912345678',
        tx_ref: `TANA-${order._id}-${Date.now()}`,
        callback_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/callback`,
        return_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/return`,
        meta: {
      order_id: order._id.toString(),
    },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    order.paymentReference = chapaResponse.data.data.reference;
    await order.save();

    res.json({
      checkout_url: chapaResponse.data.data.checkout_url,
      reference: chapaResponse.data.data.reference,
    });
  } catch (error) {
    console.error('Payment initialization error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Payment initialization failed' });
  }
});

// @route   POST /api/orders/:id/verify
// @desc    Verify Chapa payment
// @access  Private
router.post('/:id/verify', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (!order.paymentReference) {
      return res.status(400).json({ message: 'No payment reference found' });
    }

    // Verify payment with Chapa
    const verifyResponse = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${order.paymentReference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        },
      }
    );

    if (verifyResponse.data.status === 'success') {
      order.paymentStatus = 'paid';
      order.orderStatus = 'pending'; // Awaiting approval
      await order.save();

      // Update product stock
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity },
        });
      }

      // Log activity
      await ActivityLog.create({
        user: req.user.id,
        action: 'payment_verified',
        entityType: 'order',
        entityId: order._id,
        details: { paymentReference: order.paymentReference },
        ipAddress: req.ip,
        userAgent: req.get('user-agent'),
      });

      res.json({ message: 'Payment verified', order });
    } else {
      res.status(400).json({ message: 'Payment verification failed' });
    }
  } catch (error) {
    console.error('Payment verification error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Payment verification failed' });
  }
});

// @route   GET /api/orders
// @desc    Get orders
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'customer') {
      query.user = req.user.id;
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .populate('items.product')
      .populate('approvedBy', 'name')
      .populate('shippedBy', 'name')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone address')
      .populate('items.product')
      .populate('approvedBy', 'name')
      .populate('shippedBy', 'name');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (req.user.role === 'customer' && order.user._id.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/orders/:id/approve
// @desc    Approve order
// @access  Private (Admin, Manager)
router.put('/:id/approve', auth, authorize('admin', 'manager'), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.paymentStatus !== 'paid') {
      return res.status(400).json({ message: 'Order payment not completed' });
    }

    order.orderStatus = 'approved';
    order.approvedBy = req.user.id;
    await order.save();

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'approve_order',
      entityType: 'order',
      entityId: order._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json(order);
  } catch (error) {
    console.error('Approve order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/orders/:id/ship
// @desc    Ship order
// @access  Private (Admin, Manager)
router.put('/:id/ship', auth, authorize('admin', 'manager'), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.orderStatus !== 'approved') {
      return res.status(400).json({ message: 'Order must be approved before shipping' });
    }

    order.orderStatus = 'shipped';
    order.shippedBy = req.user.id;

    // Generate tracking number
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    order.trackingNumber = `TANA-${dateStr}-${randomNum}`;

    await order.save();

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'ship_order',
      entityType: 'order',
      entityId: order._id,
      details: { trackingNumber: order.trackingNumber },
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json(order);
  } catch (error) {
    console.error('Ship order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/orders/:id/cancel
// @desc    Cancel order
// @access  Private
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (req.user.role === 'customer' && order.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (['delivered', 'cancelled'].includes(order.orderStatus)) {
      return res.status(400).json({ message: `Cannot cancel order with status: ${order.orderStatus}` });
    }

    order.orderStatus = 'cancelled';

    // Restore stock if payment was made
    if (order.paymentStatus === 'paid') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
      order.paymentStatus = 'refunded';
    }

    await order.save();

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'cancel_order',
      entityType: 'order',
      entityId: order._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json(order);
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


