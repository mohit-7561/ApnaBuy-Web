import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders/mine')
      .then((res) => setOrders(res.data.orders || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading">Loading orders…</div>;

  return (
    <div className="section">
      <div className="container">
        <h1>My orders</h1>
        {orders.length === 0 ? (
          <div className="empty-state">
            No orders yet. <Link to="/shop">Start shopping</Link>
          </div>
        ) : (
          <ul className="order-list">
            {orders.map((order) => (
              <li key={order._id} className="order-card">
                <div>
                  <strong>#{order._id.slice(-8)}</strong>
                  <p className="muted">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                  <p>
                    ₹{order.total.toLocaleString('en-IN')} · {order.items.length}{' '}
                    item(s)
                  </p>
                </div>
                <div className="order-status">
                  <span className={`badge ${order.paymentStatus}`}>
                    Pay: {order.paymentStatus}
                  </span>
                  <span className={`badge ${order.orderStatus}`}>
                    {order.orderStatus}
                  </span>
                  {order.paymentStatus === 'pending' && (
                    <Link
                      to={`/orders/${order._id}/pay`}
                      className="btn btn-sm btn-primary"
                    >
                      Pay / QR
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
