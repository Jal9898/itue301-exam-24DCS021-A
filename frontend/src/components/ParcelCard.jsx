const STATUS_CLASS_MAP = {
  booked: 'status-badge status-booked',
  'in-transit': 'status-badge status-in-transit',
  'out-for-delivery': 'status-badge status-out-for-delivery',
  delivered: 'status-badge status-delivered',
  cancelled: 'status-badge status-cancelled',
};

const ParcelCard = ({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) => {
  const badgeClass = STATUS_CLASS_MAP[status] || 'status-badge';

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <span className="tracking-label">Tracking ID</span>
          <h3 className="tracking-id">{trackingId}</h3>
        </div>
        <div className="badge-group">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className={badgeClass}>{status}</span>
        </div>
      </div>

      <div className="parcel-details-grid">
        <div className="detail-item">
          <span className="detail-label">Destination</span>
          <span className="detail-value">{destinationCity}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Weight</span>
          <span className="detail-value">{weightKg} kg</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Service</span>
          <span className="detail-value capitalize">{serviceType}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Charge</span>
          <span className="detail-value price">₹{charge}</span>
        </div>
      </div>

      {status === 'booked' && typeof onCancel === 'function' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel Parcel
          </button>
        </div>
      )}
    </article>
  );
};

export default ParcelCard;
