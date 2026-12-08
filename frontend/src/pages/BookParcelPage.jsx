import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL, useAuth } from '../context/AuthContext';

const BookParcelPage = () => {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedParcel, setBookedParcel] = useState(null);

  useEffect(() => {
    const fetchHubs = async () => {
      try {
        setHubsLoading(true);
        const res = await fetch(`${API_BASE_URL}/hubs`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Failed to load origin hubs.');
        }
        setHubs(data.hubs || []);
        const firstOperational = (data.hubs || []).find((h) => h.isOperational);
        if (firstOperational) {
          setOriginHubId(firstOperational._id);
        } else if (data.hubs?.length > 0) {
          setOriginHubId(data.hubs[0]._id);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setHubsLoading(false);
      }
    };

    fetchHubs();
  }, []);

  // Calculate estimated charge LIVE during render
  const numericWeight = parseFloat(weightKg);
  const validWeight = !Number.isNaN(numericWeight) && numericWeight > 0 ? numericWeight : 0;
  const baseCharge = 50 + 20 * validWeight;
  const estimatedCharge = Math.round(
    serviceType === 'express' ? baseCharge * 1.5 : baseCharge
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedParcel(null);
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to book parcel.');
      }

      setBookedParcel(data.parcel);
      setDestinationCity('');
      setWeightKg('1');
      setServiceType('standard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Book a New Parcel</h1>
          <p>Select an origin hub, enter shipment details, and get instant pricing.</p>
        </div>
        <Link to="/my-parcels" className="btn btn-secondary">
          View My Parcels
        </Link>
      </div>

      <div className="booking-layout">
        <div className="card">
          {error && <div className="alert alert-error">{error}</div>}

          {bookedParcel && (
            <div className="alert alert-success">
              <div>
                <strong>Parcel Booked Successfully!</strong>
              </div>
              <div className="success-tracking">
                Generated Tracking ID: <span>{bookedParcel.trackingId}</span>
              </div>
              <div>
                Final Charge: ₹{bookedParcel.charge} | Status: {bookedParcel.status}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="originHub">Origin Hub</label>
              <select
                id="originHub"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                disabled={hubsLoading}
                required
              >
                {hubsLoading && <option value="">Loading hubs...</option>}
                {!hubsLoading &&
                  hubs.map((hub) => (
                    <option key={hub._id} value={hub._id}>
                      {hub.name} — {hub.city} ({hub.pincode}){' '}
                      {!hub.isOperational ? '[Non-Operational]' : ''}
                    </option>
                  ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="destinationCity">Destination City</label>
              <input
                id="destinationCity"
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                placeholder="e.g., Bengaluru"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="weightKg">Weight (kg) [0.1 - 30]</label>
                <input
                  id="weightKg"
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="30"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="serviceType">Service Type</label>
                <select
                  id="serviceType"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                >
                  <option value="standard">Standard (1x)</option>
                  <option value="express">Express (1.5x)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={submitting || hubsLoading || !originHubId}
            >
              {submitting ? 'Booking Parcel...' : 'Confirm & Book Parcel'}
            </button>
          </form>
        </div>

        <aside className="card summary-card">
          <h2>Live Fare Estimate</h2>
          <div className="fare-display">₹{estimatedCharge}</div>
          <p className="fare-formula">
            Formula: ₹50 base + ₹20 × weight ({validWeight} kg)
            {serviceType === 'express' ? ' × 1.5 (Express)' : ' (Standard)'}
          </p>
          <ul className="summary-list">
            <li>
              <span>Base Fee</span>
              <strong>₹50</strong>
            </li>
            <li>
              <span>Weight Charge</span>
              <strong>₹{Math.round(20 * validWeight)}</strong>
            </li>
            <li>
              <span>Service Multiplier</span>
              <strong>{serviceType === 'express' ? '1.5x' : '1.0x'}</strong>
            </li>
            <li className="summary-total">
              <span>Estimated Total</span>
              <strong>₹{estimatedCharge}</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default BookParcelPage;
