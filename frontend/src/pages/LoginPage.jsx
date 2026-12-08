import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isRegisterMode ? '/auth/register' : '/auth/login';
    const payload = isRegisterMode
      ? { name, email, password, phone }
      : { email, password };

    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed.');
      }

      login(data.customer, data.token);

      if (data.customer.role === 'agent') {
        navigate('/agent');
      } else {
        navigate('/my-parcels');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev);
    setError('');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-kicker">Courier Management Portal</span>
          <h1>{isRegisterMode ? 'Create Customer Account' : 'Sign In to SwiftParcel'}</h1>
          <p>
            {isRegisterMode
              ? 'Register to book and track domestic courier shipments.'
              : 'Enter your credentials to access bookings, tracking, or agent tools.'}
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          {isRegisterMode && (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Patel"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="customer@swiftparcel.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isRegisterMode
                ? 'Register & Continue'
                : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          <span>
            {isRegisterMode ? 'Already have an account?' : 'New to SwiftParcel?'}
          </span>{' '}
          <button type="button" className="link-button" onClick={toggleMode}>
            {isRegisterMode ? 'Login here' : 'Register as a Customer'}
          </button>
        </div>

        {!isRegisterMode && (
          <div className="demo-box">
            <strong>Seeded Test Accounts:</strong>
            <div>Customer: customer@swiftparcel.com / password123</div>
            <div>Agent: agent@swiftparcel.com / agent123</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
