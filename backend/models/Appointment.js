const mongoose = require('mongoose');

/**
 * Task 5: Appointment Schema & Model
 * 
 * Fields:
 * - patientId: Reference to Patient (ObjectId with ref: 'Patient')
 * - doctorId: Reference to Doctor (ObjectId with ref: 'Doctor')
 * - date: Required (Date/String)
 * - timeSlot: Required (String)
 * - status: Enum ['pending', 'confirmed', 'cancelled'], default 'pending'
 * - reason: Maximum 300 characters (maxlength: 300)
 * 
 * Viva explanation:
 * - 'mongoose.Schema.Types.ObjectId' with 'ref' establishes a relationship/reference between collections,
 *   enabling MongoDB population (`.populate('patientId').populate('doctorId')`).
 * - 'maxlength: 300' enforces a maximum character constraint directly at the schema layer.
 * - 'enum' strictly restricts allowed statuses to 'pending', 'confirmed', and 'cancelled'.
 */
const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Patient ID reference is required']
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID reference is required']
    },
    date: {
      type: String,
      required: [true, 'Appointment date is required']
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
      trim: true
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'confirmed', 'cancelled'],
        message: 'Status must be pending, confirmed, or cancelled. Received: {VALUE}'
      },
      default: 'pending'
    },
    reason: {
      type: String,
      maxlength: [300, 'Reason cannot exceed 300 characters'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;
