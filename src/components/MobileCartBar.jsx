import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function MobileCartBar() {
  const { count, subtotal } = useCart();
  const location = useLocation();

  if (count === 0) return null;
  if (location.pathname.startsWith('/admin')) return null;
  if (location.pathname === '/cart' || location.pathname === '/checkout') {
    return null;
  }

  return (
    <div className="mobile-cart-bar">
      <div>
        <strong>{count} item{count > 1 ? 's' : ''}</strong>
        <span>₹{subtotal.toLocaleString('en-IN')}</span>
      </div>
      <Link to="/cart" className="btn btn-primary btn-sm">
        View cart
      </Link>
    </div>
  );
}
