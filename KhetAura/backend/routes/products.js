const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all products (public)
router.get('/', async (req, res) => {
  try {
    const { category, search, farmer_id } = req.query;
    
    let query = `
      SELECT p.*, c.name as category_name, c.emoji, u.name as farmer_name, u.location as farmer_location
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN users u ON p.farmer_id = u.id
      WHERE p.is_available = true
    `;
    const params = [];
    let paramCount = 1;

    if (category) {
      query += ` AND c.name = $${paramCount++}`;
      params.push(category);
    }

    if (farmer_id) {
      query += ` AND p.farmer_id = $${paramCount++}`;
      params.push(farmer_id);
    }

    if (search) {
      query += ` AND (p.name ILIKE $${paramCount++} OR p.description ILIKE $${paramCount++})`;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY p.created_at DESC';

    const result = await pool.query(query, params);

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get farmer's products
router.get('/farmer/my-products', auth, authorize('farmer'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name 
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.farmer_id = $1 
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get farmer products error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name, c.emoji, u.name as farmer_name, u.location as farmer_location, u.phone as farmer_phone
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN users u ON p.farmer_id = u.id
       WHERE p.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Create product (farmer only)
router.post('/', auth, authorize('farmer'), [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
  body('unit').trim().notEmpty().withMessage('Unit is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be non-negative'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { name, description, price, unit, stock, category_id, image_url, location } = req.body;

    const result = await pool.query(
      `INSERT INTO products (farmer_id, category_id, name, description, price, unit, stock, image_url, location) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
       RETURNING *`,
      [req.user.id, category_id || null, name, description, price, unit, stock, image_url || null, location || req.user.location]
    );

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Update product (farmer only - own products)
router.put('/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    // Check ownership
    const productCheck = await pool.query(
      'SELECT farmer_id FROM products WHERE id = $1',
      [req.params.id]
    );

    if (productCheck.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    if (productCheck.rows[0].farmer_id !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to update this product' 
      });
    }

    const { name, description, price, unit, stock, category_id, image_url, is_available, location } = req.body;

    const result = await pool.query(
      `UPDATE products 
       SET name = $1, description = $2, price = $3, unit = $4, stock = $5, 
           category_id = $6, image_url = $7, is_available = $8, location = $9, updated_at = CURRENT_TIMESTAMP
       WHERE id = $10 
       RETURNING *`,
      [name, description, price, unit, stock, category_id, image_url, is_available, location, req.params.id]
    );

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Delete product (farmer only - own products)
router.delete('/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    // Check ownership
    const productCheck = await pool.query(
      'SELECT farmer_id FROM products WHERE id = $1',
      [req.params.id]
    );

    if (productCheck.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    if (productCheck.rows[0].farmer_id !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to delete this product' 
      });
    }

    await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

module.exports = router;
