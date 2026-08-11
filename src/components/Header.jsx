import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/logo.jpg" alt="ApnaBuy" className="brand-logo" />
          <span className="brand-text">
            <span className="brand-name">
              Apna<span>Buy</span>
            </span>
            <span className="brand-tag">Har Cheez, Apne Liye.</span>
          </span>
        </Link>

        <button
          type="button"
          className={`nav-toggle ${open ? 'open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${open ? 'open' : ''}`}>
          <NavLink to="/shop" onClick={() => setOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/cart" className="nav-cart" onClick={() => setOpen(false)}>
            Cart
            {count > 0 && <em className="cart-count">{count}</em>}
          </NavLink>
          {user ? (
            <>
              <NavLink to="/orders" onClick={() => setOpen(false)}>
                Orders
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin" onClick={() => setOpen(false)}>
                  Admin
                </NavLink>
              )}
              <button type="button" className="link-btn nav-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="btn btn-sm btn-primary"
                onClick={() => setOpen(false)}
              >
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
