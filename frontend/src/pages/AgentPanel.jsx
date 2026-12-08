import { useEffect, useState } from 'react';
import { API_BASE_URL, useAuth } from '../context/AuthContext';

const STATUS_OPTIONS = ['in-transit', 'out-for-delivery', 'delivered'];

const AgentPanel = () => {
  const { token } = useAuth();

  const [parcelIdInput, setParcelIdInput] = useState('SP10000001');
  const [nextStatus, setNextStatus] = useState('in-transit');
  const [updatingParcel, setUpdatingParcel] = useState(false);
  const [parcelMessage, setParcelMessage] = useState('');
  const [parcelError, setParcelError] = useState('');
  const [updatedParcel, setUpdatedParcel] = useState(null);

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [hubMessage, setHubMessage] = useState('');
  const [hubError, setHubError] = useState('');

  const loadHubs = async () => {
    try {
      setHubsLoading(true);
      const res = await fetch(`${API_BASE_URL}/hubs`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to load hubs.');
      }
      setHubs(data.hubs || []);
    } catch (err) {
      setHubError(err.message);
    } finally {
      setHubsLoading(false);
    }
  };

  useEffect(() => {
    loadHubs();
  }, []);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setParcelError('');
    setParcelMessage('');
    setUpdatingParcel(true);

    try {
      const targetId = parcelIdInput.trim();
      const res = await fetch(`${API_BASE_URL}/parcels/${targetId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update parcel status.');
      }

      setUpdatedParcel(data.parcel);
      setParcelMessage(data.message);
    } catch (err) {
      setParcelError(err.message);
    } finally {
      setUpdatingParcel(false);
    }
  };

  const handleToggleHub = async (hub) => {
    setHubError('');
    setHubMessage('');

    try {
      const res = await fetch(`${API_BASE_URL}/hubs/${hub._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isOperational: !hub.isOperational }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update hub.');
      }

      setHubs((prev) =>
        prev.map((item) => (item._id === hub._id ? data.hub : item))
      );
      setHubMessage(
        `${data.hub.name} is now ${
          data.hub.isOperational ? 'Operational' : 'Non-Operational'
        } (cache invalidated).`
      );
    } catch (err) {
      setHubError(err.message);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Agent Operations Panel</h1>
          <p>
            Lazy-loaded agent workspace for forward-only parcel status updates and hub control.
          </p>
        </div>
        <span className="express-tag">AGENT ACCESS</span>
      </div>

      <div className="booking-layout">
        <div className="card">
          <h2>Update Parcel Status</h2>
          <p className="muted-text">
            Allowed progression: <strong>booked → in-transit → out-for-delivery → delivered</strong>
          </p>

          {parcelError && <div className="alert alert-error">{parcelError}</div>}
          {parcelMessage && <div className="alert alert-success">{parcelMessage}</div>}

          <form onSubmit={handleStatusUpdate} className="form-stack">
            <div className="form-group">
              <label htmlFor="parcelIdInput">Tracking ID or Parcel ObjectId</label>
              <input
                id="parcelIdInput"
                type="text"
                value={parcelIdInput}
                onChange={(e) => setParcelIdInput(e.target.value)}
                placeholder="e.g., SP10000001"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nextStatus">Next Status</label>
              <select
                id="nextStatus"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={updatingParcel}
            >
              {updatingParcel ? 'Updating...' : 'Update Parcel Status'}
            </button>
          </form>

          {updatedParcel && (
            <div className="agent-result-box">
              <div>
                <strong>Tracking ID:</strong> {updatedParcel.trackingId}
              </div>
              <div>
                <strong>Destination:</strong> {updatedParcel.destinationCity}
              </div>
              <div>
                <strong>Current Status:</strong> {updatedParcel.status}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2>Hub Operational Status</h2>
          <p className="muted-text">
            Toggling a hub updates MongoDB and invalidates the <code>hubs:all</code> cache.
          </p>

          {hubError && <div className="alert alert-error">{hubError}</div>}
          {hubMessage && <div className="alert alert-success">{hubMessage}</div>}

          {hubsLoading ? (
            <div className="state-box">Loading hubs...</div>
          ) : (
            <div className="hub-list">
              {hubs.map((hub) => (
                <div key={hub._id} className="hub-row">
                  <div>
                    <div className="hub-name">{hub.name}</div>
                    <div className="hub-meta">
                      {hub.city} — {hub.pincode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleHub(hub)}
                    className={
                      hub.isOperational ? 'btn btn-secondary' : 'btn btn-primary'
                    }
                  >
                    {hub.isOperational ? 'Operational (Disable)' : 'Offline (Enable)'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AgentPanel;
