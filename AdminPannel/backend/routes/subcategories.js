const express = require('express');
const router = express.Router();
const Subcategory = require('../models/Subcategory');

// GET all subcategories
router.get('/', async (req, res) => {
  try {
    const subcategories = await Subcategory.find()
      .populate('category', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: subcategories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET by category
router.get('/by-category/:categoryId', async (req, res) => {
  try {
    const subcategories = await Subcategory.find({ category: req.params.categoryId }).populate('category', 'name');
    res.json({ success: true, data: subcategories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create subcategory
router.post('/', async (req, res) => {
  try {
    const subcategory = new Subcategory(req.body);
    const saved = await subcategory.save();
    await saved.populate('category', 'name');
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update subcategory
router.put('/:id', async (req, res) => {
  try {
    const updated = await Subcategory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('category', 'name');
    if (!updated) return res.status(404).json({ success: false, message: 'Subcategory not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE subcategory
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Subcategory.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Subcategory not found' });
    res.json({ success: true, message: 'Subcategory deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;