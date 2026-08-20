import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';

/**
 * Task 2: React Router Application Setup
 * 
 * Routes:
 * - /         -> HomePage (Task 1 & Task 2)
 * - /doctors  -> DoctorsPage (Task 4)
 * - /booking  -> BookingPage (Task 2)
 * 
 * Viva explanation:
 * - <Router> (BrowserRouter): Synchronizes UI with the URL using HTML5 history API (pushState/replaceState).
 * - <Routes>: Looks through all its child <Route> elements to find the best match for the current URL.
 * - <Route path="..." element={...} />: Renders the specified component when the path matches.
 */
function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation bar with SPA React Router <Link>s */}
        <Navbar />

        {/* Main Routed Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 MedCare Plus Hospital Appointment System | ITUE301 Examination</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
