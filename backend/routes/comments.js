const express = require('express');
const Comment = require('../models/Comment');
const Product = require('../models/Product');
const ActivityLog = require('../models/ActivityLog');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/comments/product/:productId
// @desc    Get comments for a product
// @access  Public
router.get('/product/:productId', async (req, res) => {
  try {
    const comments = await Comment.find({
      product: req.params.productId,
      isApproved: true,
    })
      .populate('user', 'name')
      .populate('replies.user', 'name')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/comments
// @desc    Create comment
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { productId, comment, rating } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const newComment = await Comment.create({
      product: productId,
      user: req.user.id,
      comment,
      rating,
      isApproved: req.user.role === 'admin' || req.user.role === 'manager',
    });

    // Update product rating if rating provided
    if (rating) {
      const comments = await Comment.find({ product: productId, isApproved: true });
      const avgRating = comments.reduce((sum, c) => sum + (c.rating || 0), 0) / comments.length;
      product.rating = avgRating;
      product.numReviews = comments.length;
      await product.save();
    }

    await newComment.populate('user', 'name');

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'create_comment',
      entityType: 'comment',
      entityId: newComment._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.status(201).json(newComment);
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/comments/:id/reply
// @desc    Reply to comment
// @access  Private (Admin, Manager)
router.post('/:id/reply', auth, authorize('admin', 'manager'), async (req, res) => {
  try {
    const { reply } = req.body;

    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    comment.replies.push({
      user: req.user.id,
      reply,
    });

    await comment.save();
    await comment.populate('replies.user', 'name');
    await comment.populate('user', 'name');

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'reply_comment',
      entityType: 'comment',
      entityId: comment._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json(comment);
  } catch (error) {
    console.error('Reply comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/comments/:id/approve
// @desc    Approve comment
// @access  Private (Admin, Manager)
router.put('/:id/approve', auth, authorize('admin', 'manager'), async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    comment.isApproved = true;
    await comment.save();

    // Update product rating
    if (comment.rating) {
      const product = await Product.findById(comment.product);
      const comments = await Comment.find({ product: product._id, isApproved: true });
      const avgRating = comments.reduce((sum, c) => sum + (c.rating || 0), 0) / comments.length;
      product.rating = avgRating;
      product.numReviews = comments.length;
      await product.save();
    }

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'approve_comment',
      entityType: 'comment',
      entityId: comment._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json(comment);
  } catch (error) {
    console.error('Approve comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/comments/:id
// @desc    Delete comment
// @access  Private (Admin, Manager)
router.delete('/:id', auth, authorize('admin', 'manager'), async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    await comment.deleteOne();

    // Log activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'delete_comment',
      entityType: 'comment',
      entityId: comment._id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json({ message: 'Comment deleted' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


