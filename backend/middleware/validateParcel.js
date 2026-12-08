const mongoose = require('mongoose');

const validateParcel = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  if (!originHubId || !mongoose.isValidObjectId(originHubId)) {
    return res.status(400).json({
      success: false,
      message: 'Valid originHubId is required.',
    });
  }

  if (!destinationCity || typeof destinationCity !== 'string' || !destinationCity.trim()) {
    return res.status(400).json({
      success: false,
      message: 'destinationCity is required.',
    });
  }

  const parsedWeight = Number(weightKg);
  if (Number.isNaN(parsedWeight) || parsedWeight < 0.1 || parsedWeight > 30) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a number between 0.1 and 30.',
    });
  }

  if (!['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'serviceType must be either "standard" or "express".',
    });
  }

  return next();
};

module.exports = validateParcel;
