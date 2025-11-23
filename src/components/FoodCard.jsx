import { useState } from "react";
import BookingModal from "./BookingModal";
import API_URL from "../config";

function FoodCard({ food }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrder = async (orderDetails) => {
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails)
      });

      if (res.ok) {
        alert('Order placed successfully!');
        setIsModalOpen(false);
        window.location.reload(); // Simple reload to update stock
      } else {
        const data = await res.json();
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
    }
  };

  return (
    <div className="card">
      <img src={food.img} alt={food.name} />
      <div className="card-body">
        <h3>{food.name}</h3>
        <p>{food.desc}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <span className="price">${food.price}</span>
          <span style={{ fontSize: '0.9rem', color: food.stock > 0 ? '#10b981' : '#ef4444' }}>
            {food.stock > 0 ? `In Stock: ${food.stock} ` : 'Out of Stock'}
          </span>
        </div>
        <button
          className="btn"
          disabled={food.stock === 0}
          onClick={() => setIsModalOpen(true)}
          style={{ marginTop: '15px', width: '100%', opacity: food.stock === 0 ? 0.5 : 1 }}
        >
          {food.stock > 0 ? 'Order Now' : 'Sold Out'}
        </button>
      </div>
      {isModalOpen && (
        <BookingModal
          item={food}
          category="foods"
          onClose={() => setIsModalOpen(false)}
          onOrder={handleOrder}
        />
      )}
    </div>
  );
}

export default FoodCard;
