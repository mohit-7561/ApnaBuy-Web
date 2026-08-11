import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../context/CartContext';

const emptyAddress = {
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState(emptyAddress);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (items.length === 0) {
    return (
      <div className="section container">
        <div className="empty-state">Cart is empty.</div>
      </div>
    );
  }

  function updateField(key, value) {
    setAddress((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        shippingFee: 0,
      });
      clearCart();
      navigate(`/orders/${data.order._id}/pay`, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="section">
      <div className="container checkout-layout">
        <form className="form auth-card" onSubmit={onSubmit}>
          <h1>Checkout</h1>
          <p className="muted">Delivery details — pay with UPI QR next.</p>
          <label>
            Full name
            <input
              required
              value={address.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
            />
          </label>
          <label>
            Phone
            <input
              required
              value={address.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </label>
          <label>
            Address line 1
            <input
              required
              value={address.line1}
              onChange={(e) => updateField('line1', e.target.value)}
            />
          </label>
          <label>
            Address line 2
            <input
              value={address.line2}
              onChange={(e) => updateField('line2', e.target.value)}
            />
          </label>
          <div className="form-row">
            <label>
              City
              <input
                required
                value={address.city}
                onChange={(e) => updateField('city', e.target.value)}
              />
            </label>
            <label>
              State
              <input
                required
                value={address.state}
                onChange={(e) => updateField('state', e.target.value)}
              />
            </label>
          </div>
          <label>
            Pincode
            <input
              required
              value={address.pincode}
              onChange={(e) => updateField('pincode', e.target.value)}
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Placing order…' : `Place order · ₹${subtotal.toLocaleString('en-IN')}`}
          </button>
        </form>
        <aside className="cart-summary">
          <h2>Order</h2>
          <ul className="mini-list">
            {items.map((i) => (
              <li key={i.productId}>
                {i.title} × {i.quantity}
              </li>
            ))}
          </ul>
          <p>
            Total <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </p>
        </aside>
      </div>
    </div>
  );
}
