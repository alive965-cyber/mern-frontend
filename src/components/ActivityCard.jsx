import { useState } from 'react';
import BookingModal from './BookingModal';
import API_URL from '../config';

function ActivityCard({ activity }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrder = async (orderDetails) => {
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails)
      });

      if (res.ok) {
        alert('Activity booked successfully!');
        setIsModalOpen(false);
        window.location.reload();
      } else {
        const data = await res.json();
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to book activity');
    }
  };

  return (
    <div className="card">
      <img src={activity.img} alt={activity.name} />
      <div className="card-body">
        <h3>{activity.name}</h3>
        <p>{activity.desc}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <span className="price">${activity.price}</span>
          <span style={{ fontSize: '0.9rem', color: activity.stock > 0 ? '#10b981' : '#ef4444' }}>
            {activity.stock > 0 ? `Slots: ${activity.stock}` : 'Full'}
          </span>
        </div>
        <button
          className="btn"
          disabled={activity.stock === 0}
          onClick={() => setIsModalOpen(true)}
          style={{ marginTop: '15px', width: '100%', opacity: activity.stock === 0 ? 0.5 : 1 }}
        >
          {activity.stock > 0 ? 'Book Slot' : 'Full'}
        </button>
      </div>
      {isModalOpen && (
        <BookingModal
          item={activity}
          category="activities"
          onClose={() => setIsModalOpen(false)}
          onOrder={handleOrder}
        />
      )}
    </div>
  );
}

export default ActivityCard;