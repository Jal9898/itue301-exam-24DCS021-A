const mongoose = require('mongoose');

/**
 * Task 5: Doctor Schema & Model
 * 
 * Fields:
 * - name: String, required
 * - email: String
 * - specialisation: String, required
 * - available: Boolean, default true
 * 
 * Viva explanation:
 * - 'default: true' automatically sets availability to true when a doctor document is created without specifying the field.
 * - 'trim: true' removes accidental leading and trailing whitespace from string inputs.
 */
const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    specialisation: {
      type: String,
      required: [true, 'Specialisation is required'],
      trim: true
    },
    available: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Doctor = mongoose.model('Doctor', doctorSchema);

module.exports = Doctor;
