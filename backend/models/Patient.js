const mongoose = require('mongoose');

/**
 * Task 5: Patient Schema & Model
 * 
 * Fields:
 * - name: String, required
 * - email: String, required, unique
 * - phone: String
 * - bloodGroup: String, enum ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
 * - age: Number
 * 
 * Viva explanation:
 * - Schema defines the structure, data types, default values, and validation rules for documents in a MongoDB collection.
 * - 'enum' enforces that bloodGroup must strictly match one of the defined blood type values.
 * - 'unique: true' ensures an index is created so duplicate emails are prevented.
 */
const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Patient email is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true
    },
    bloodGroup: {
      type: String,
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: 'Invalid blood group: {VALUE}. Allowed values: A+, A-, B+, B-, AB+, AB-, O+, O-'
      }
    },
    age: {
      type: Number,
      min: [0, 'Age cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;
