import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { isAuthenticated, customer, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => (location.pathname === path ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={isAuthenticated ? '/my-parcels' : '/'} className="brand">
          <span className="brand-badge">SP</span>
          <span>
            Swift<span className="brand-accent">Parcel</span>
          </span>
        </Link>

        {isAuthenticated && (
          <nav className="nav-links">
            <Link to="/book" className={isActive('/book')}>
              Book Parcel
            </Link>
            <Link to="/my-parcels" className={isActive('/my-parcels')}>
              My Parcels
            </Link>
            {role === 'agent' && (
              <Link to="/agent" className={isActive('/agent')}>
                Agent Panel
              </Link>
            )}
          </nav>
        )}

        <div className="nav-user">
          {isAuthenticated ? (
            <>
              <div className="user-pill">
                <span className="user-name">{customer?.name}</span>
                <span className="role-tag">{role}</span>
              </div>
              <button type="button" onClick={handleLogout} className="btn btn-outline-light">
                Logout
              </button>
            </>
          ) : (
            <Link to="/" className="nav-link active">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavBar;
