import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function AdminDashboard() {
    const [rooms, setRooms] = useState([]);
    const [foods, setFoods] = useState([]);
    const [activities, setActivities] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('rooms');
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/admin');
        } else {
            fetchData();
        }
    }, [navigate]);

    const fetchData = () => {
        fetch(`${API_URL}/api/rooms`).then(res => res.json()).then(setRooms);
        fetch(`${API_URL}/api/foods`).then(res => res.json()).then(setFoods);
        fetch(`${API_URL}/api/activities`).then(res => res.json()).then(setActivities);
        fetch(`${API_URL}/api/orders`).then(res => res.json()).then(setOrders);
    };

    const handleDelete = async (type, id) => {
        if (!confirm('Are you sure?')) return;
        await fetch(`${API_URL}/api/${type}/${id}`, { method: 'DELETE' });
        fetchData();
    };

    const handleAdd = async (type) => {
        const name = prompt('Enter Name:');
        if (!name) return;
        const price = prompt('Enter Price:');
        const img = prompt('Enter Image URL:', 'https://source.unsplash.com/random');

        let newItem = { id: Date.now().toString(), name, price: Number(price), img };

        // Ask for stock for all types
        const stock = prompt('Enter Stock/Availability:', '10');
        newItem.stock = Number(stock);

        await fetch(`${API_URL}/api/${type}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newItem)
        });
        fetchData();
    };

    const handleUpdateStock = async (type, id, currentStock) => {
        const newStock = prompt('Enter new stock quantity:', currentStock);
        if (newStock === null) return;

        await fetch(`${API_URL}/api/${type}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stock: Number(newStock) })
        });
        fetchData();
    };

    const handleUpdateOrder = async (id, status, note) => {
        await fetch(`${API_URL}/api/orders/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status, note })
        });
        fetchData();
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin');
    };

    const renderList = (items, type) => (
        <div className="grid" style={{ marginTop: '20px' }}>
            {items.map(item => (
                <div key={item.id} className="card">
                    <img src={item.img} alt={item.name} style={{ height: '150px' }} />
                    <div className="card-body">
                        <h3>{item.name}</h3>
                        <p className="price">${item.price}</p>
                        <div style={{ marginBottom: '10px' }}>
                            <strong>Stock: {item.stock}</strong>
                            <button
                                onClick={() => handleUpdateStock(type, item.id, item.stock)}
                                style={{ marginLeft: '10px', padding: '4px 8px', fontSize: '0.8rem', cursor: 'pointer' }}
                            >
                                Edit
                            </button>
                        </div>
                        <button
                            onClick={() => handleDelete(type, item.id)}
                            style={{ background: '#ef4444', color: 'white', padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '10px' }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderOrders = () => (
        <div style={{ marginTop: '20px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden' }}>
                <thead style={{ background: '#f1f5f9' }}>
                    <tr>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Customer</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Item (Qty)</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Total</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Note</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <OrderRow key={order._id} order={order} onUpdate={handleUpdateOrder} />
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="content">
            <div className="header" style={{ marginBottom: '2rem' }}>
                <h2>Admin Dashboard</h2>
                <button onClick={handleLogout} className="btn" style={{ width: 'auto' }}>Logout</button>
            </div>

            <div className="tabs">
                <button className={activeTab === 'rooms' ? 'active' : ''} onClick={() => setActiveTab('rooms')}>Rooms</button>
                <button className={activeTab === 'foods' ? 'active' : ''} onClick={() => setActiveTab('foods')}>Foods</button>
                <button className={activeTab === 'activities' ? 'active' : ''} onClick={() => setActiveTab('activities')}>Activities</button>
                <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>Orders</button>
            </div>

            {activeTab !== 'orders' && (
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <button onClick={() => handleAdd(activeTab)} className="btn" style={{ width: 'auto', background: '#10b981' }}>+ Add New {activeTab.slice(0, -1)}</button>
                </div>
            )}

            {activeTab === 'rooms' && renderList(rooms, 'rooms')}
            {activeTab === 'foods' && renderList(foods, 'foods')}
            {activeTab === 'activities' && renderList(activities, 'activities')}
            {activeTab === 'orders' && renderOrders()}
        </div>
    );
}

function OrderRow({ order, onUpdate }) {
    const [status, setStatus] = useState(order.status);
    const [note, setNote] = useState(order.note || '');

    return (
        <tr style={{ borderBottom: '1px solid #eee' }}>
            <td style={{ padding: '12px' }}>{new Date(order.date).toLocaleString()}</td>
            <td style={{ padding: '12px', textTransform: 'capitalize' }}>{order.category || 'foods'}</td>
            <td style={{ padding: '12px' }}>
                <div>{order.customerName}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Room: {order.roomNumber}</div>
            </td>
            <td style={{ padding: '12px' }}>{order.itemName || order.foodName} ({order.quantity})</td>
            <td style={{ padding: '12px' }}>${order.totalPrice}</td>
            <td style={{ padding: '12px' }}>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    style={{ padding: '4px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                >
                    <option value="Pending">Pending</option>
                    <option value="Success">Success</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </td>
            <td style={{ padding: '12px' }}>
                <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add note..."
                    style={{ padding: '4px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '100%' }}
                />
            </td>
            <td style={{ padding: '12px' }}>
                <button
                    onClick={() => onUpdate(order._id, status, note)}
                    style={{ padding: '6px 12px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Update
                </button>
            </td>
        </tr>
    );
}

export default AdminDashboard;
