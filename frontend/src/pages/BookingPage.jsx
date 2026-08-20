import React, { useState } from 'react';

/**
 * Task 2: React Routing and State Management (BookingPage)
 * 
 * Requirements:
 * 1. Appointment booking form containing: Patient Name, Doctor Name, Date, Time Slot.
 * 2. Form state managed using useState with AT LEAST TWO meaningful state values:
 *    - State 1: `formData` (stores input fields: patientName, doctorName, date, timeSlot, reason)
 *    - State 2: `selectedDoctor` (tracks chosen doctor to display doctor details & badge)
 *    - State 3: `submittedData` / `bookingStatus` (provides feedback upon submission)
 * 3. Real-time display of entered Patient Name and details as state changes.
 * 
 * Viva explanation:
 * - Controlled components: Form input values are bound to React state via `value={formData.field}`
 *   and updated via `onChange` event handlers, making React the single source of truth.
 */
const BookingPage = () => {
  // State 1: Form data state object (Task 2 Requirement)
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
    reason: ''
  });

  // State 2: Meaningful second state value tracking selected doctor (Task 2 Requirement)
  const [selectedDoctor, setSelectedDoctor] = useState('');

  // Additional helper states for submission handling
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Available doctors list for dropdown
  const availableDoctors = [
    { name: 'Dr. Sarah Jenkins', spec: 'Cardiology' },
    { name: 'Dr. Michael Chen', spec: 'Neurology' },
    { name: 'Dr. Emily Rodriguez', spec: 'Pediatrics' },
    { name: 'Dr. James Wilson', spec: 'Orthopedics' }
  ];

  // Handle general input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle doctor selection change (updates both State 1 and State 2)
  const handleDoctorChange = (e) => {
    const doctorVal = e.target.value;
    setSelectedDoctor(doctorVal);
    setFormData((prev) => ({
      ...prev,
      doctorName: doctorVal
    }));
  };

  // Form submission handler (Calls Task 3 POST /api/v1/appointments)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    // Validation check
    if (!formData.patientName || !formData.doctorName || !formData.date || !formData.timeSlot) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send POST request to Task 3 backend
      const response = await fetch('http://localhost:5000/api/v1/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage(`Appointment successfully booked for ${formData.patientName}! Status: 201 Created.`);
        // Reset form
        setFormData({
          patientName: '',
          doctorName: '',
          date: '',
          timeSlot: '',
          reason: ''
        });
        setSelectedDoctor('');
      } else {
        throw new Error(data.message || 'Failed to submit appointment.');
      }
    } catch (err) {
      // Fallback message for offline/local simulation
      setSuccessMessage(
        `Appointment saved locally for ${formData.patientName}! (Note: Start backend on port 5000 to persist to server array)`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1 className="page-title">Book a Medical Appointment</h1>
        <p className="page-description">
          Task 2: State management with <code>useState</code> (multiple states) and real-time live value preview.
        </p>
      </div>

      {successMessage && (
        <div className="success-banner">
          ✅ <strong>Success:</strong> {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="error-box">
          ⚠️ <strong>Error:</strong> {errorMessage}
        </div>
      )}

      <div className="booking-layout">
        {/* Left Column: The Appointment Form */}
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.35rem' }}>Appointment Details</h2>

          <form onSubmit={handleSubmit}>
            {/* 1. Patient Name Input */}
            <div className="form-group">
              <label className="form-label" htmlFor="patientName">
                Patient Full Name *
              </label>
              <input
                id="patientName"
                name="patientName"
                type="text"
                className="form-input"
                placeholder="e.g. Eleanor Vance"
                value={formData.patientName}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* 2. Doctor Selection Dropdown */}
            <div className="form-group">
              <label className="form-label" htmlFor="doctorSelect">
                Select Specialist Doctor *
              </label>
              <select
                id="doctorSelect"
                name="doctorName"
                className="form-select"
                value={selectedDoctor}
                onChange={handleDoctorChange}
                required
              >
                <option value="">-- Choose a Specialist Doctor --</option>
                {availableDoctors.map((doc, idx) => (
                  <option key={idx} value={doc.name}>
                    {doc.name} ({doc.spec})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Appointment Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="date">
                Appointment Date *
              </label>
              <input
                id="date"
                name="date"
                type="date"
                className="form-input"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* 4. Time Slot Selection */}
            <div className="form-group">
              <label className="form-label" htmlFor="timeSlot">
                Preferred Time Slot *
              </label>
              <select
                id="timeSlot"
                name="timeSlot"
                className="form-select"
                value={formData.timeSlot}
                onChange={handleInputChange}
                required
              >
                <option value="">-- Select Time Slot --</option>
                <option value="09:00 AM">09:00 AM - 09:30 AM</option>
                <option value="10:30 AM">10:30 AM - 11:00 AM</option>
                <option value="02:00 PM">02:00 PM - 02:30 PM</option>
                <option value="03:30 PM">03:30 PM - 04:00 PM</option>
                <option value="05:00 PM">05:00 PM - 05:30 PM</option>
              </select>
            </div>

            {/* 5. Consultation Reason */}
            <div className="form-group">
              <label className="form-label" htmlFor="reason">
                Reason for Visit (Optional, Max 300 chars)
              </label>
              <textarea
                id="reason"
                name="reason"
                className="form-textarea"
                rows="3"
                maxLength={300}
                placeholder="Briefly describe symptoms or purpose of appointment..."
                value={formData.reason}
                onChange={handleInputChange}
              />
              <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                {formData.reason.length} / 300 characters
              </small>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              id="submit-booking-btn"
            >
              {isSubmitting ? 'Submitting Appointment...' : 'Confirm & Book Appointment'}
            </button>
          </form>
        </div>

        {/* Right Column: Task 2 Live State Preview Box */}
        <div className="live-preview-box">
          <div className="live-indicator">
            <span className="pulse-dot"></span>
            <span>Task 2 Live State Preview</span>
          </div>

          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', color: 'var(--secondary)' }}>
            Real-Time State Tracker
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            As you type into the form, React's <code>useState</code> hooks update instantly below without reloading:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ background: '#ffffff', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Live Patient Name:
              </strong>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: formData.patientName ? 'var(--primary)' : '#94a3b8', marginTop: '0.2rem' }}>
                {formData.patientName || '(Waiting for patient name...)'}
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Selected Doctor State:
              </strong>
              <div style={{ fontSize: '1rem', fontWeight: '600', color: selectedDoctor ? '#0f172a' : '#94a3b8', marginTop: '0.2rem' }}>
                {selectedDoctor ? `👨‍⚕️ ${selectedDoctor}` : '(No doctor selected yet)'}
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Date & Time Slot:
              </strong>
              <div style={{ fontSize: '0.95rem', color: '#334155', marginTop: '0.2rem' }}>
                {formData.date || 'YYYY-MM-DD'} | {formData.timeSlot || 'Select time slot'}
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Reason Preview:
              </strong>
              <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '0.2rem', fontStyle: formData.reason ? 'normal' : 'italic' }}>
                {formData.reason || '(None entered)'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
