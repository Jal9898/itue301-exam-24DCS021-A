import React, { useState, useEffect } from 'react';

/**
 * Task 4: REST API Consumption in React
 * 
 * Requirements:
 * 1. Fetch doctor data from Express API endpoint: GET /api/v1/doctors
 * 2. Trigger fetch on component mount using useEffect().
 * 3. Maintain three distinct state variables: data, loading, error.
 * 4. Display:
 *    - Loading indicator while fetching
 *    - User-friendly error message if API fails
 *    - Dynamic list of doctors (Name, Specialisation, Availability) from backend response
 * 
 * Viva explanation:
 * - useEffect with an empty dependency array `[]` runs once immediately after the initial DOM render (componentDidMount lifecycle).
 * - Asynchronous data fetching updates state asynchronously, triggering re-render with fresh API data.
 */
const DoctorsPage = () => {
  // 1. Maintain three distinct states as required by Task 4
  const [data, setData] = useState([]);         // Stores the array of doctors from API
  const [loading, setLoading] = useState(true); // Tracks active network request
  const [error, setError] = useState(null);     // Stores error messages if fetch fails

  // Function to fetch doctors from Express backend
  const fetchDoctors = async () => {
    setLoading(true);
    setError(null);

    try {
      // Consume the Task 3 Express REST API endpoint
      const response = await fetch('http://localhost:5000/api/v1/doctors');

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success && Array.isArray(result.data)) {
        setData(result.data);
      } else {
        throw new Error('Invalid response structure received from server');
      }
    } catch (err) {
      console.error('API Fetch failed:', err);
      setError(
        'Unable to connect to the backend server. Please ensure the Express server is running on http://localhost:5000.'
      );
    } finally {
      setLoading(false);
    }
  };

  // 2. useEffect triggers API request on component mount
  useEffect(() => {
    fetchDoctors();
  }, []); // Empty dependency array ensures it runs once on mount

  return (
    <div className="doctors-page">
      <div className="page-header">
        <h1 className="page-title">Medical Specialists</h1>
        <p className="page-description">
          Task 4: Dynamic REST API consumption from Express backend (<code>GET /api/v1/doctors</code>) with <code>data</code>, <code>loading</code>, and <code>error</code> states.
        </p>
      </div>

      {/* 1. Loading State Display */}
      {loading && (
        <div className="loading-box card">
          <div className="spinner"></div>
          <h3>Fetching Medical Specialists...</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Communicating with Express backend API...
          </p>
        </div>
      )}

      {/* 2. Error State Display */}
      {error && !loading && (
        <div className="error-box">
          <h3>⚠️ Failed to Load Doctors</h3>
          <p style={{ marginTop: '0.5rem' }}>{error}</p>
          <button className="error-btn" onClick={fetchDoctors}>
            🔄 Retry Fetch
          </button>
        </div>
      )}

      {/* 3. Successful Data State Display (Rendered dynamically from API) */}
      {!loading && !error && (
        <div className="doctor-grid">
          {data.length === 0 ? (
            <p>No doctors currently registered in the system.</p>
          ) : (
            data.map((doctor) => (
              <div key={doctor.id || doctor._id || doctor.name} className="doctor-card">
                <div className="doctor-avatar">
                  {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="doctor-name">{doctor.name}</h3>
                <p className="doctor-specialisation">{doctor.specialisation}</p>
                
                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`avail-badge ${doctor.available ? 'avail-true' : 'avail-false'}`}>
                    <span style={{ 
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%', 
                      backgroundColor: doctor.available ? '#16a34a' : '#94a3b8' 
                    }}></span>
                    {doctor.available ? 'Available Today' : 'Unavailable'}
                  </span>
                  <small style={{ color: 'var(--text-muted)' }}>{doctor.email}</small>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorsPage;
