import express from 'express';
import { validationResult } from 'express-validator';
import Bike from '../models/Bike.js';
import { requireAuth } from '../middleware/auth.js';
import { bikeCreateValidator, bikeUpdateValidator } from '../validators/bike.js';

const router = express.Router();

// GET /bikes?q=
router.get('/', async (req, res) => {
  const q = (req.query.q || '').trim();
  const filter = q
    ? { $or: [
        { brand: { $regex: q, $options: 'i' }},
        { model: { $regex: q, $options: 'i' }}
      ] }
    : {};
  try {
    const bikes = await Bike.find(filter).sort({ createdAt: -1 });
    res.json(bikes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /bikes/:id
router.get('/:id', async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ error: 'Bike not found' });
    res.json(bike);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /bikes (auth)
router.post('/', requireAuth, bikeCreateValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const payload = { ...req.body, sellerId: req.user.id };
    const bike = await Bike.create(payload);
    res.status(201).json(bike);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /bikes/:id (auth, owner only)
router.put('/:id', requireAuth, bikeUpdateValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ error: 'Bike not found' });
    if (bike.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not allowed' });
    }
    Object.assign(bike, req.body);
    await bike.save();
    res.json(bike);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /bikes/:id (auth, owner only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ error: 'Bike not found' });
    if (bike.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not allowed' });
    }
    await bike.deleteOne();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;