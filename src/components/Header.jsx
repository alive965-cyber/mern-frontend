import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <h2>Sunny Grove</h2>
        <small>Hotel & Retreat</small>
      </div>
      <nav className="nav">
        <a href="#rooms">Rooms</a>
        <a href="#food">Food</a>
        <a href="#activities">Activities</a>
        <Link to="/admin" style={{ fontSize: '0.9rem', fontWeight: '600' }}>Admin</Link>
        <a className="book" href="#book">Book Now</a>
      </nav>
    </header>
  );
}