import React from 'react';
import { Link } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard';

/**
 * Task 1 & 2: HomePage Component
 * 
 * Demonstrates:
 * - Parent-to-child component communication via props.
 * - Rendering a list of AppointmentCard components using .map().
 * - Differing statuses ('confirmed', 'pending', 'cancelled') rendering distinct styles.
 * 
 * Viva explanation:
 * - In React, data flows unidirectionally from parent to child via props (one-way data binding).
 * - The 'key' prop is required by React when rendering lists to optimize virtual DOM reconciliation.
 */
const HomePage = () => {
  // Sample appointment data passed down as props to AppointmentCard components
  const sampleAppointments = [
    {
      id: 'apt-101',
      patientName: 'John Doe',
      doctorName: 'Dr. Sarah Jenkins',
      date: '2026-08-25',
      timeSlot: '10:00 AM',
      status: 'confirmed'
    },
    {
      id: 'apt-102',
      patientName: 'Alice Smith',
      doctorName: 'Dr. Michael Chen',
      date: '2026-08-26',
      timeSlot: '02:30 PM',
      status: 'pending'
    },
    {
      id: 'apt-103',
      patientName: 'Robert Johnson',
      doctorName: 'Dr. James Wilson',
      date: '2026-08-27',
      timeSlot: '11:15 AM',
      status: 'cancelled'
    },
    {
      id: 'apt-104',
      patientName: 'Emma Watson',
      doctorName: 'Dr. Emily Rodriguez',
      date: '2026-08-28',
      timeSlot: '04:00 PM',
      status: 'confirmed'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <h1>Welcome to MedCare Plus</h1>
        <p>
          Your trusted digital healthcare appointment platform. Streamline doctor consultations,
          track appointment statuses in real-time, and manage patient care effortlessly.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <Link 
            to="/booking" 
            style={{
              backgroundColor: '#ffffff',
              color: 'var(--primary)',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: '700',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            Book New Appointment →
          </Link>
          <Link 
            to="/doctors" 
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: '600',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            View Available Doctors
          </Link>
        </div>
      </section>

      {/* Task 1: Component Architecture Showcase */}
      <section>
        <div className="page-header">
          <h2 className="page-title">Recent Appointments</h2>
          <p className="page-description">
            Task 1 Showcase: Reusable <code>&lt;AppointmentCard /&gt;</code> component receiving props with visual status indicators.
          </p>
        </div>

        {/* Grid rendering sample AppointmentCards */}
        <div className="appointment-grid">
          {sampleAppointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              patientName={appt.patientName}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              status={appt.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
