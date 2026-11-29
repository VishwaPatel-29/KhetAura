const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Create order (buyer only)
router.post('/', auth, authorize('buyer'), [
  body('items').isArray().withMessage('Items must be an array'),
  body('delivery_address').trim().notEmpty().withMessage('Delivery address is required'),
  body('delivery_city').trim().notEmpty().withMessage('Delivery city is required'),
  body('delivery_phone').isLength({ min: 10 }).withMessage('Valid phone is required'),
], async (req, res) => {
  const client = await pool.connect();
  
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { items, delivery_address, delivery_city, delivery_phone } = req.body;

    await client.query('BEGIN');

    // Calculate total and validate products
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const productResult = await client.query(
        'SELECT * FROM products WHERE id = $1 AND is_available = true',
        [item.product_id]
      );

      if (productResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ 
          success: false, 
          message: `Product ${item.product_id} not available` 
        });
      }

      const product = productResult.rows[0];
      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      orderItems.push({
        product_id: item.product_id,
        farmer_id: product.farmer_id,
        quantity: item.quantity,
        price_at_order: product.price,
        subtotal
      });
    }

    // Create order
    const orderResult = await client.query(
      `INSERT INTO orders (buyer_id, total_amount, delivery_address, delivery_city, delivery_phone) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [req.user.id, totalAmount, delivery_address, delivery_city, delivery_phone]
    );

    const order = orderResult.rows[0];

    // Create order items
    for (const item of orderItems) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, farmer_id, quantity, price_at_order, subtotal) 
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [order.id, item.product_id, item.farmer_id, item.quantity, item.price_at_order, item.subtotal]
      );

      // Update product stock
      await client.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    await client.query('COMMIT');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { order, items: orderItems }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Create order error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  } finally {
    client.release();
  }
});

// Get buyer's orders
router.get('/my-orders', auth, authorize('buyer'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*, 
              (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) as item_count
       FROM orders o 
       WHERE o.buyer_id = $1 
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get buyer orders error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get farmer's orders (orders containing farmer's products)
router.get('/farmer/orders', auth, authorize('farmer'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT DISTINCT o.*, u.name as buyer_name, u.phone as buyer_phone
       FROM orders o
       INNER JOIN order_items oi ON o.id = oi.order_id
       INNER JOIN users u ON o.buyer_id = u.id
       WHERE oi.farmer_id = $1
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get farmer orders error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get all orders (admin only)
router.get('/admin/all-orders', auth, authorize('admin'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*, u.name as buyer_name 
       FROM orders o
       LEFT JOIN users u ON o.buyer_id = u.id
       ORDER BY o.created_at DESC`
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get single order with items
router.get('/:id', auth, async (req, res) => {
  try {
    // Get order
    const orderResult = await pool.query(
      'SELECT * FROM orders WHERE id = $1',
      [req.params.id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    const order = orderResult.rows[0];

    // Check authorization
    if (req.user.role === 'buyer' && order.buyer_id !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to view this order' 
      });
    }

    // Get order items
    const itemsResult = await pool.query(
      `SELECT oi.*, p.name as product_name, p.image_url, u.name as farmer_name
       FROM order_items oi
       LEFT JOIN products p ON oi.product_id = p.id
       LEFT JOIN users u ON oi.farmer_id = u.id
       WHERE oi.order_id = $1`,
      [req.params.id]
    );

    res.json({
      success: true,
      data: {
        order,
        items: itemsResult.rows
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Update order status (farmer or admin)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status' 
      });
    }

    // Check if user has items in this order (for farmers)
    if (req.user.role === 'farmer') {
      const checkResult = await pool.query(
        `SELECT COUNT(*) FROM order_items WHERE order_id = $1 AND farmer_id = $2`,
        [req.params.id, req.user.id]
      );

      if (parseInt(checkResult.rows[0].count) === 0) {
        return res.status(403).json({ 
          success: false, 
          message: 'Not authorized to update this order' 
        });
      }
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    res.json({
      success: true,
      message: 'Order status updated',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

module.exports = router;
