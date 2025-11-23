import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";
import API_URL from "../config";

function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [stars, setStars] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Generate stars with random angles and delays
        const newStars = Array.from({ length: 100 }).map((_, i) => ({
            id: i,
            angle: Math.random() * 360 + 'deg',
            delay: Math.random() * 3 + 's',
            duration: (Math.random() * 2 + 1) + 's'
        }));
        setStars(newStars);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_URL}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();

            if (data.success) {
                localStorage.setItem('token', data.token);
                navigate('/dashboard');
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Login failed');
        }
    };

    return (
        <div className="admin-login-container">
            <div className="star-field">
                {stars.map(star => (
                    <div
                        key={star.id}
                        className="star"
                        style={{
                            '--angle': star.angle,
                            animationDelay: star.delay,
                            animationDuration: star.duration
                        }}
                    ></div>
                ))}
            </div>

            <div className="login-box">
                <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', fontWeight: '700', letterSpacing: '1px' }}>Admin Portal</h2>
                {error && <p style={{ color: '#ff6b6b', textAlign: 'center', marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>{error}</p>}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="login-input"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="login-input"
                        />
                    </div>
                    <button type="submit" className="login-btn">
                        Enter Universe
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminLogin;
