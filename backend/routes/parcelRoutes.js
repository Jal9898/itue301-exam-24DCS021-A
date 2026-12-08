const express = require('express');
const crypto = require('crypto');
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const parcelEvents = require('../events/parcelEvents');

const router = express.Router();

// Allowed forward-only status transitions
const NEXT_STATUS = {
  booked: 'in-transit',
  'in-transit': 'out-for-delivery',
  'out-for-delivery': 'delivered',
};

const generateTrackingId = () => {
  const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `SP${randomPart}`;
};

const findParcelByIdOrTracking = async (idOrTracking) => {
  if (typeof idOrTracking === 'string' && idOrTracking.startsWith('SP')) {
    return Parcel.findOne({ trackingId: idOrTracking });
  }
  return Parcel.findById(idOrTracking);
};

// POST /api/v1/parcels
router.post('/', authGuard, validateParcel, async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    const hub = await Hub.findById(originHubId);
    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Selected origin hub was not found.',
      });
    }

    if (!hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: `Origin hub "${hub.name}" is currently not operational.`,
      });
    }

    // Server-side charge calculation (ignores any client-supplied charge)
    const numericWeight = Number(weightKg);
    const baseCharge = 50 + 20 * numericWeight;
    const calculatedCharge = Math.round(
      serviceType === 'express' ? baseCharge * 1.5 : baseCharge
    );

    const customer = await Customer.findById(req.user.id).select('email');
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Authenticated customer record not found.',
      });
    }

    const trackingId = generateTrackingId();

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId: hub._id,
      destinationCity: destinationCity.trim(),
      weightKg: numericWeight,
      serviceType,
      charge: calculatedCharge,
      status: 'booked',
    });

    await parcel.populate('originHubId', 'name city');

    // Emit event asynchronously; HTTP response is sent immediately without waiting
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      email: customer.email,
    });

    console.log(
      `[API] ${new Date().toISOString()} | POST /api/v1/parcels -> 201 Created (${parcel.trackingId})`
    );

    return res.status(201).json({
      success: true,
      message: 'Parcel booked successfully.',
      parcel,
    });
  } catch (error) {
    return next(error);
  }
});

// GET /api/v1/parcels/my
router.get('/my', authGuard, async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({
      success: true,
      count: parcels.length,
      parcels,
    });
  } catch (error) {
    return next(error);
  }
});

// PATCH /api/v1/parcels/:id/cancel
router.patch('/:id/cancel', authGuard, async (req, res, next) => {
  try {
    const parcel = await findParcelByIdOrTracking(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not allowed to cancel another customer’s parcel.',
      });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel parcel with status "${parcel.status}". Only booked parcels can be cancelled.`,
      });
    }

    parcel.status = 'cancelled';
    await parcel.save();
    await parcel.populate('originHubId', 'name city');

    return res.status(200).json({
      success: true,
      message: 'Parcel cancelled successfully.',
      parcel,
    });
  } catch (error) {
    return next(error);
  }
});

// PATCH /api/v1/parcels/:id/status
router.patch(
  '/:id/status',
  authGuard,
  authorize('agent', 'admin'),
  async (req, res, next) => {
    try {
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Target status is required.',
        });
      }

      const parcel = await findParcelByIdOrTracking(req.params.id);
      if (!parcel) {
        return res.status(404).json({
          success: false,
          message: 'Parcel not found.',
        });
      }

      const expectedNext = NEXT_STATUS[parcel.status];
      if (!expectedNext || status !== expectedNext) {
        return res.status(400).json({
          success: false,
          message: `Invalid status transition from "${parcel.status}" to "${status}". ${
            expectedNext
              ? `Next valid status is "${expectedNext}".`
              : 'Parcel is already in a terminal state.'
          }`,
        });
      }

      parcel.status = status;
      await parcel.save();
      await parcel.populate('originHubId', 'name city');

      return res.status(200).json({
        success: true,
        message: `Parcel ${parcel.trackingId} status updated to "${parcel.status}".`,
        parcel,
      });
    } catch (error) {
      return next(error);
    }
  }
);

module.exports = router;
