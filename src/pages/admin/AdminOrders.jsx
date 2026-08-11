import { useEffect, useState } from 'react';
import api, { mediaUrl } from '../../api/client';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/orders/admin/all');
      setOrders(data.orders || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateOrder(id, patch) {
    await api.patch(`/orders/admin/${id}`, patch);
    load();
  }

  return (
    <div className="admin-page">
      <h1>Orders</h1>
      <p className="muted">Confirm UPI payments and update fulfillment.</p>
      {loading ? (
        <p>Loading…</p>
      ) : orders.length === 0 ? (
        <div className="empty-state">No orders yet.</div>
      ) : (
        <ul className="admin-order-list">
          {orders.map((order) => (
            <li key={order._id} className="admin-order-card">
              <div className="admin-order-top">
                <div>
                  <strong>#{order._id.slice(-8)}</strong>
                  <p>
                    {order.user?.name} · {order.user?.email}
                  </p>
                  <p className="muted">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="price">₹{order.total.toLocaleString('en-IN')}</p>
                  <span className={`badge ${order.paymentStatus}`}>
                    {order.paymentStatus}
                  </span>{' '}
                  <span className={`badge ${order.orderStatus}`}>
                    {order.orderStatus}
                  </span>
                </div>
              </div>
              <ul className="mini-list">
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    {item.title} × {item.quantity}
                  </li>
                ))}
              </ul>
              <p>
                Ship to: {order.shippingAddress.fullName},{' '}
                {order.shippingAddress.line1}, {order.shippingAddress.city}{' '}
                {order.shippingAddress.pincode}
              </p>
              {(order.upiRef || order.paymentNote || order.paymentProofUrl) && (
                <div className="payment-meta">
                  {order.upiRef && <p>UTR: {order.upiRef}</p>}
                  {order.paymentNote && <p>Note: {order.paymentNote}</p>}
                  {order.paymentProofUrl && (
                    <a
                      href={mediaUrl(order.paymentProofUrl)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View proof
                    </a>
                  )}
                  {order.customerMarkedPaid && (
                    <p className="form-success">Customer marked as paid</p>
                  )}
                </div>
              )}
              <div className="admin-order-actions">
                {order.paymentStatus !== 'confirmed' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() =>
                      updateOrder(order._id, { paymentStatus: 'confirmed' })
                    }
                  >
                    Confirm payment
                  </button>
                )}
                {order.paymentStatus !== 'failed' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() =>
                      updateOrder(order._id, { paymentStatus: 'failed' })
                    }
                  >
                    Mark failed
                  </button>
                )}
                <select
                  value={order.orderStatus}
                  onChange={(e) =>
                    updateOrder(order._id, { orderStatus: e.target.value })
                  }
                >
                  <option value="placed">Placed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
