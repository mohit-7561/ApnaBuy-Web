import { Link } from 'react-router-dom';
import { mediaUrl } from '../api/client';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, count } = useCart();

  if (count === 0) {
    return (
      <div className="section container">
        <div className="empty-state">
          <h1>Your cart is empty</h1>
          <p>Add kitchen &amp; home essentials to get started.</p>
          <Link to="/shop" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container cart-layout">
        <div>
          <p className="eyebrow">Checkout ready</p>
          <h1>Your cart</h1>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.productId} className="cart-item">
                <div className="cart-thumb">
                  {item.image ? (
                    <img src={mediaUrl(item.image)} alt={item.title} />
                  ) : (
                    <div className="product-placeholder">AB</div>
                  )}
                </div>
                <div className="cart-info">
                  <Link to={`/product/${item.slug}`}>
                    <h3>{item.title}</h3>
                  </Link>
                  <p>₹{item.price.toLocaleString('en-IN')}</p>
                  <div className="qty-row">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) =>
                        updateQty(item.productId, Number(e.target.value) || 1)
                      }
                    />
                    <button
                      type="button"
                      className="link-btn danger"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </strong>
              </li>
            ))}
          </ul>
        </div>
        <aside className="cart-summary">
          <h2>Summary</h2>
          <p>
            Subtotal <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </p>
          <p className="muted">Pay via UPI (GPay / PhonePe) at checkout.</p>
          <Link to="/checkout" className="btn btn-primary btn-block">
            Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
