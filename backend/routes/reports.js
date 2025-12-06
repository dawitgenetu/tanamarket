const express = require('express');
const Order = require('../models/Order');
const DailyReport = require('../models/DailyReport');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/reports/daily
// @desc    Get daily reports
// @access  Private (Admin)
router.get('/daily', auth, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const start = startDate ? new Date(startDate) : new Date();
    start.setHours(0, 0, 0, 0);

    const end = endDate ? new Date(endDate) : new Date();
    end.setHours(23, 59, 59, 999);

    const reports = await DailyReport.find({
      date: { $gte: start, $lte: end },
    }).sort({ date: -1 });

    res.json(reports);
  } catch (error) {
    console.error('Get daily reports error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/reports/sales
// @desc    Get sales statistics
// @access  Private (Admin)
router.get('/sales', auth, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const start = startDate ? new Date(startDate) : new Date();
    start.setHours(0, 0, 0, 0);

    const end = endDate ? new Date(endDate) : new Date();
    end.setHours(23, 59, 59, 999);

    const orders = await Order.find({
      createdAt: { $gte: start, $lte: end },
      paymentStatus: 'paid',
    });

    const totalSales = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const pendingOrders = await Order.countDocuments({
      createdAt: { $gte: start, $lte: end },
      orderStatus: 'pending',
    });
    const shippedOrders = await Order.countDocuments({
      createdAt: { $gte: start, $lte: end },
      orderStatus: 'shipped',
    });
    const deliveredOrders = await Order.countDocuments({
      createdAt: { $gte: start, $lte: end },
      orderStatus: 'delivered',
    });

    res.json({
      totalSales,
      totalRevenue,
      pendingOrders,
      shippedOrders,
      deliveredOrders,
    });
  } catch (error) {
    console.error('Get sales stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/reports/top-products
// @desc    Get top selling products
// @access  Private (Admin)
router.get('/top-products', auth, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate, limit = 10 } = req.query;

    const start = startDate ? new Date(startDate) : new Date();
    start.setHours(0, 0, 0, 0);

    const end = endDate ? new Date(endDate) : new Date();
    end.setHours(23, 59, 59, 999);

    const orders = await Order.find({
      createdAt: { $gte: start, $lte: end },
      paymentStatus: 'paid',
    }).populate('items.product');

    const productStats = {};

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const productId = item.product._id.toString();
        if (!productStats[productId]) {
          productStats[productId] = {
            product: item.product,
            quantity: 0,
            revenue: 0,
          };
        }
        productStats[productId].quantity += item.quantity;
        productStats[productId].revenue += item.price * item.quantity;
      });
    });

    const topProducts = Object.values(productStats)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, parseInt(limit));

    res.json(topProducts);
  } catch (error) {
    console.error('Get top products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/reports/generate-daily
// @desc    Generate daily report
// @access  Private (Admin)
router.post('/generate-daily', auth, authorize('admin'), async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const orders = await Order.find({
      createdAt: { $gte: today, $lt: tomorrow },
    });

    const totalSales = orders.filter((o) => o.paymentStatus === 'paid').length;
    const totalRevenue = orders
      .filter((o) => o.paymentStatus === 'paid')
      .reduce((sum, order) => sum + order.totalAmount, 0);
    const pendingOrders = orders.filter((o) => o.orderStatus === 'pending').length;
    const shippedOrders = orders.filter((o) => o.orderStatus === 'shipped').length;
    const deliveredOrders = orders.filter((o) => o.orderStatus === 'delivered').length;
    const cancelledOrders = orders.filter((o) => o.orderStatus === 'cancelled').length;

    // Get top products
    const productStats = {};
    orders.forEach((order) => {
      order.items.forEach((item) => {
        const productId = item.product.toString();
        if (!productStats[productId]) {
          productStats[productId] = {
            product: item.product,
            quantity: 0,
            revenue: 0,
          };
        }
        productStats[productId].quantity += item.quantity;
        productStats[productId].revenue += item.price * item.quantity;
      });
    });

    const topProducts = Object.values(productStats)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)
      .map((stat) => ({
        product: stat.product,
        quantity: stat.quantity,
        revenue: stat.revenue,
      }));

    let report = await DailyReport.findOne({ date: today });

    if (report) {
      Object.assign(report, {
        totalSales,
        totalOrders: orders.length,
        pendingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue,
        topProducts,
      });
      await report.save();
    } else {
      report = await DailyReport.create({
        date: today,
        totalSales,
        totalOrders: orders.length,
        pendingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue,
        topProducts,
      });
    }

    res.json(report);
  } catch (error) {
    console.error('Generate daily report error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


