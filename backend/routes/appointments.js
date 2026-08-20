const express = require('express');
const router = express.Router();

/**
 * Task 3: In-Memory Data Storage for Express REST API
 * (As specified in Task 3 requirements, MongoDB implementation is separate in Task 5)
 */

// In-memory doctors list
let doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.j@medcareplus.com',
    specialisation: 'Cardiology',
    available: true
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    email: 'm.chen@medcareplus.com',
    specialisation: 'Neurology',
    available: true
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    email: 'e.rodriguez@medcareplus.com',
    specialisation: 'Pediatrics',
    available: false
  },
  {
    id: 4,
    name: 'Dr. James Wilson',
    email: 'j.wilson@medcareplus.com',
    specialisation: 'Orthopedics',
    available: true
  }
];

// In-memory appointments list
let appointments = [
  {
    id: 1,
    patientName: 'John Doe',
    doctorName: 'Dr. Sarah Jenkins',
    date: '2026-08-25',
    timeSlot: '10:00 AM',
    status: 'confirmed',
    reason: 'Routine cardiac checkup'
  },
  {
    id: 2,
    patientName: 'Alice Smith',
    doctorName: 'Dr. Michael Chen',
    date: '2026-08-26',
    timeSlot: '02:30 PM',
    status: 'pending',
    reason: 'Migraine and neurological consultation'
  },
  {
    id: 3,
    patientName: 'Robert Johnson',
    doctorName: 'Dr. James Wilson',
    date: '2026-08-27',
    timeSlot: '11:15 AM',
    status: 'cancelled',
    reason: 'Knee joint follow-up'
  }
];

/**
 * @route   GET /api/v1/appointments
 * @desc    Return all appointments (in-memory)
 * @access  Public
 * Status:  200 OK
 */
router.get('/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments
  });
});

/**
 * @route   POST /api/v1/appointments
 * @desc    Create a new appointment in in-memory array
 * @access  Public
 * Status:  201 Created
 */
router.post('/appointments', (req, res) => {
  const { patientName, doctorName, date, timeSlot, status = 'pending', reason = '' } = req.body;

  // Basic validation for required fields
  if (!patientName || !doctorName || !date || !timeSlot) {
    return res.status(400).json({
      success: false,
      message: 'Please provide patientName, doctorName, date, and timeSlot'
    });
  }

  const newAppointment = {
    id: appointments.length + 1,
    patientName,
    doctorName,
    date,
    timeSlot,
    status,
    reason
  };

  // Push to in-memory array
  appointments.push(newAppointment);

  // Return HTTP 201 Created
  res.status(201).json({
    success: true,
    message: 'Appointment booked successfully',
    data: newAppointment
  });
});

/**
 * @route   GET /api/v1/doctors
 * @desc    Return all doctors (in-memory array consumed by React Task 4)
 * @access  Public
 * Status:  200 OK
 */
router.get('/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    count: doctors.length,
    data: doctors
  });
});

/**
 * @route   GET /api/v1/error-test
 * @desc    Demonstrates Task 3 global error-handling middleware triggering status 500
 * @access  Public
 */
router.get('/error-test', (req, res, next) => {
  const customError = new Error('Simulated unhandled server error for Task 3 testing');
  customError.statusCode = 500;
  next(customError);
});

module.exports = router;
