const express = require('express');
const Order = require('../models/Order');
const Tracking = require('../models/Tracking');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/tracking/:trackingNumber
// @desc    Get tracking information
// @access  Private
router.get('/:trackingNumber', auth, async (req, res) => {
  try {
    const order = await Order.findOne({ trackingNumber: req.params.trackingNumber })
      .populate('user', 'name email')
      .populate('items.product');

    if (!order) {
      return res.status(404).json({ message: 'Tracking number not found' });
    }

    // Check access
    if (req.user.role === 'customer' && order.user._id.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    let tracking = await Tracking.findOne({ trackingNumber: req.params.trackingNumber });

    if (!tracking) {
      tracking = await Tracking.create({
        order: order._id,
        trackingNumber: req.params.trackingNumber,
        status: order.orderStatus === 'shipped' ? 'shipped' : 'pending',
        history: [
          {
            status: order.orderStatus,
            timestamp: order.createdAt,
            note: 'Order created',
          },
        ],
      });
    }

    res.json({
      order,
      tracking,
    });
  } catch (error) {
    console.error('Get tracking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/tracking/:trackingNumber
// @desc    Update tracking status
// @access  Private (Admin, Manager)
router.put('/:trackingNumber', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'manager') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { status, location, note } = req.body;

    let tracking = await Tracking.findOne({ trackingNumber: req.params.trackingNumber });

    if (!tracking) {
      const order = await Order.findOne({ trackingNumber: req.params.trackingNumber });
      if (!order) {
        return res.status(404).json({ message: 'Tracking number not found' });
      }

      tracking = await Tracking.create({
        order: order._id,
        trackingNumber: req.params.trackingNumber,
        status: status || order.orderStatus,
        location,
        history: [
          {
            status: order.orderStatus,
            timestamp: order.createdAt,
            note: 'Order created',
          },
        ],
      });
    }

    if (status) {
      tracking.status = status;
      tracking.history.push({
        status,
        location,
        timestamp: new Date(),
        note: note || '',
      });
    }

    if (location) {
      tracking.location = location;
    }

    await tracking.save();

    res.json(tracking);
  } catch (error) {
    console.error('Update tracking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


