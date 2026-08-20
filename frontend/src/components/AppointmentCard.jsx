import React from 'react';

/**
 * Task 1: Reusable Appointment Card Component
 * 
 * Props:
 * @param {string} patientName - Name of the patient
 * @param {string} doctorName  - Name of the assigned doctor
 * @param {string} date        - Date of appointment (e.g. "2026-08-25")
 * @param {string} timeSlot    - Time slot (e.g. "10:00 AM")
 * @param {string} status      - Status ('confirmed' | 'pending' | 'cancelled')
 * 
 * Viva explanation:
 * - Props (properties) are read-only inputs passed from parent components to child components in React.
 * - Dynamic class assignment: `status-${status.toLowerCase()}` dynamically attaches different CSS classes
 *   based on the prop value to style confirmed (green), pending (yellow), and cancelled (red) states.
 */
const AppointmentCard = ({ patientName, doctorName, date, timeSlot, status }) => {
  // Normalize status for consistent CSS class matching
  const normalizedStatus = (status || 'pending').toLowerCase();

  return (
    <div className="appointment-card">
      <div className="appointment-card-header">
        <div>
          <h3 className="patient-title">{patientName}</h3>
          <p className="doctor-subtitle">👨‍⚕️ {doctorName}</p>
        </div>
        {/* Dynamic Status Badge displaying status visually via CSS classes */}
        <span className={`status-badge status-${normalizedStatus}`}>
          {status}
        </span>
      </div>

      <div className="appointment-details">
        <div className="detail-row">
          <span className="detail-label">📅 Date:</span>
          <span>{date}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">⏰ Time Slot:</span>
          <span>{timeSlot}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">🏷️ Status:</span>
          <strong style={{ textTransform: 'capitalize' }}>{status}</strong>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
