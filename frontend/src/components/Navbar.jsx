import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Task 2: Navigation Component
 * 
 * Purpose:
 * Provides client-side SPA navigation using React Router's <Link> component.
 * 
 * Viva explanation:
 * - Traditional HTML <a> tags cause full browser page reloads, losing React component state.
 * - React Router's <Link> intercepts click events and updates the browser history API without refreshing the page.
 */
const Navbar = () => {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🏥</span>
          <span>MedCare<span style={{ color: 'var(--primary)' }}>Plus</span></span>
        </Link>

        <nav>
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/doctors" 
                className={`nav-link ${location.pathname === '/doctors' ? 'active' : ''}`}
              >
                Doctors
              </Link>
            </li>
            <li>
              <Link 
                to="/booking" 
                className={`nav-link ${location.pathname === '/booking' ? 'active' : ''}`}
              >
                Book Appointment
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
