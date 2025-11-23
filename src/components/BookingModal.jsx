import { useState } from "react";

function BookingModal({ item, category, onClose, onOrder }) {
    const [quantity, setQuantity] = useState(1);
    const [customerName, setCustomerName] = useState('');
    const [roomNumber, setRoomNumber] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onOrder({
            itemId: item.id,
            category,
            quantity: Number(quantity),
            customerName,
            roomNumber
        });
    };

    const typeLabel = category === 'rooms' ? 'Room' : category === 'foods' ? 'Food' : 'Activity';

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
            <div style={{
                background: 'white', padding: '2rem', borderRadius: '15px', width: '400px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }}>
                <h2 style={{ marginBottom: '1rem', color: '#1e293b' }}>Book {item.name}</h2>
                <p style={{ marginBottom: '1rem', color: '#64748b' }}>Price: ${item.price} | Available: {item.stock}</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Your Name</label>
                        <input
                            required
                            value={customerName}
                            onChange={e => setCustomerName(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Room Number</label>
                        <input
                            required
                            value={roomNumber}
                            onChange={e => setRoomNumber(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                            {category === 'rooms' ? 'Number of Rooms' : category === 'foods' ? 'Quantity' : 'Number of People'}
                        </label>
                        <input
                            type="number"
                            min="1"
                            max={item.stock}
                            required
                            value={quantity}
                            onChange={e => setQuantity(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                        />
                    </div>

                    <div style={{ marginTop: '1rem', padding: '10px', background: '#f1f5f9', borderRadius: '6px', textAlign: 'center', fontWeight: 'bold' }}>
                        Total: ${item.price * quantity}
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                        <button type="button" onClick={onClose} style={{ flex: 1, padding: '10px', background: '#94a3b8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ flex: 1, padding: '10px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Confirm</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default BookingModal;
