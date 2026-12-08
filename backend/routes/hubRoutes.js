const express = require('express');
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Cache hubs for 60 seconds
const hubCache = new NodeCache({ stdTTL: 60 });
const HUBS_CACHE_KEY = 'hubs:all';

// GET /api/v1/hubs
router.get('/', async (req, res, next) => {
  try {
    const cachedHubs = hubCache.get(HUBS_CACHE_KEY);
    if (cachedHubs) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        count: cachedHubs.length,
        hubs: cachedHubs,
      });
    }

    const hubs = await Hub.find().sort({ name: 1 }).lean();
    hubCache.set(HUBS_CACHE_KEY, hubs);

    res.set('X-Cache', 'MISS');
    return res.status(200).json({
      success: true,
      count: hubs.length,
      hubs,
    });
  } catch (error) {
    return next(error);
  }
});

// PATCH /api/v1/hubs/:id
router.patch('/:id', authGuard, authorize('agent', 'admin'), async (req, res, next) => {
  try {
    const { isOperational } = req.body;

    if (typeof isOperational !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isOperational must be a boolean value.',
      });
    }

    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { isOperational },
      { new: true, runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Hub not found.',
      });
    }

    // Invalidate cached hubs so the next GET fetches fresh status from MongoDB
    hubCache.del(HUBS_CACHE_KEY);

    return res.status(200).json({
      success: true,
      message: `Hub "${hub.name}" operational status updated to ${hub.isOperational}.`,
      hub,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
