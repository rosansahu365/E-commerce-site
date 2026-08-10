import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SearchBar from './SearchBar.jsx';
import '../styles/Navbar.css';

export default function Navbar() {
  const { totals } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/home" className="navbar-brand">
          THREADLINE
        </NavLink>

        <nav className="navbar-links">
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>
            All
          </NavLink>
          <NavLink to="/category/men" className={({ isActive }) => (isActive ? 'active' : '')}>
            Men
          </NavLink>
          <NavLink to="/category/women" className={({ isActive }) => (isActive ? 'active' : '')}>
            Women
          </NavLink>
          <NavLink to="/category/kids" className={({ isActive }) => (isActive ? 'active' : '')}>
            Kids
          </NavLink>
        </nav>

        <SearchBar />

        <div className="navbar-actions">
          <NavLink to="/cart" className="navbar-cart">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 4h2l2.4 12.2A2 2 0 0 0 9.36 18H18a2 2 0 0 0 1.96-1.6L21.6 8H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="21" r="1.5" fill="currentColor" />
              <circle cx="18" cy="21" r="1.5" fill="currentColor" />
            </svg>
            {totals.totalItems > 0 && <span className="cart-badge">{totals.totalItems}</span>}
          </NavLink>
          <button className="navbar-user" onClick={handleLogout} title="Log out">
            <span className="navbar-user-name">{user?.username}</span>
            <span className="navbar-logout">Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
