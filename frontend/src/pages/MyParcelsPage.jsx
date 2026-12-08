import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard';
import { API_BASE_URL, useAuth } from '../context/AuthContext';

const STATUS_FILTERS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

const MyParcelsPage = () => {
  const { token } = useAuth();

  const [parcels, setParcels] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const fetchMyParcels = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${API_BASE_URL}/parcels/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Failed to fetch parcels.');
        }

        setParcels(data.parcels || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyParcels();
  }, [token]);

  const handleCancel = async (trackingId) => {
    setError('');
    setActionMessage('');

    try {
      const res = await fetch(`${API_BASE_URL}/parcels/${trackingId}/cancel`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to cancel parcel.');
      }

      // Update state directly from API response without refetching
      setParcels((prev) =>
        prev.map((parcel) =>
          parcel.trackingId === trackingId ? data.parcel : parcel
        )
      );
      setActionMessage(`Parcel ${trackingId} cancelled successfully.`);
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredParcels =
    selectedStatus === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === selectedStatus);

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>My Parcels</h1>
          <p>Track active deliveries, filter by status, or cancel booked shipments.</p>
        </div>
        <Link to="/book" className="btn btn-primary">
          + Book New Parcel
        </Link>
      </div>

      <div className="filter-bar">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setSelectedStatus(status)}
            className={
              selectedStatus === status ? 'filter-btn active' : 'filter-btn'
            }
          >
            {status}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {actionMessage && <div className="alert alert-success">{actionMessage}</div>}

      {loading ? (
        <div className="state-box">Loading your parcels...</div>
      ) : filteredParcels.length === 0 ? (
        <div className="state-box">
          <p>
            {parcels.length === 0
              ? 'You have not booked any parcels yet.'
              : `No parcels found with status "${selectedStatus}".`}
          </p>
          <Link to="/book" className="btn btn-primary">
            Book Your First Parcel
          </Link>
        </div>
      ) : (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default MyParcelsPage;
