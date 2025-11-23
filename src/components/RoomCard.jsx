import { useState } from 'react';
import BookingModal from './BookingModal';
import API_URL from '../config';

function RoomCard({ room }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrder = async (orderDetails) => {
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails)
      });

      if (res.ok) {
        alert('Room booked successfully!');
        setIsModalOpen(false);
        window.location.reload();
      } else {
        const data = await res.json();
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to book room');
    }
  };

  return (
    <div className="card">
      <img src={room.img} alt={room.name} />
      <div className="card-body">
        <h3>{room.name}</h3>
        <p>{room.guests} Guests • {room.beds} Beds</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <span className="price">${room.price}/night</span>
          <span style={{ fontSize: '0.9rem', color: room.stock > 0 ? '#10b981' : '#ef4444' }}>
            {room.stock > 0 ? `Available: ${room.stock}` : 'Fully Booked'}
          </span>
        </div>
        <button
          className="btn"
          disabled={room.stock === 0}
          onClick={() => setIsModalOpen(true)}
          style={{ marginTop: '15px', width: '100%', opacity: room.stock === 0 ? 0.5 : 1 }}
        >
          {room.stock > 0 ? 'Book Now' : 'Unavailable'}
        </button>
      </div>
      {isModalOpen && (
        <BookingModal
          item={room}
          category="rooms"
          onClose={() => setIsModalOpen(false)}
          onOrder={handleOrder}
        />
      )}
    </div>
  );
}

export default RoomCard;