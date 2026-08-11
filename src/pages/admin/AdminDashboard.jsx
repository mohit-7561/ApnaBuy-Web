import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, pending: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/products', { params: { includeArchived: true, limit: 1 } }),
      api.get('/orders/admin/all'),
    ]).then(([productsRes, ordersRes]) => {
      const orders = ordersRes.data.orders || [];
      setStats({
        products: productsRes.data.total || 0,
        orders: orders.length,
        pending: orders.filter((o) => o.paymentStatus === 'pending').length,
      });
    });
  }, []);

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>
      <p className="muted">Manage catalog, UPI payments, and fulfillment.</p>
      <div className="stat-grid">
        <div className="stat-card">
          <span>Products</span>
          <strong>{stats.products}</strong>
        </div>
        <div className="stat-card">
          <span>Orders</span>
          <strong>{stats.orders}</strong>
        </div>
        <div className="stat-card warn">
          <span>Pending UPI</span>
          <strong>{stats.pending}</strong>
        </div>
      </div>
      <div className="admin-actions">
        <Link to="/admin/products/new" className="btn btn-primary">
          Add product
        </Link>
        <Link to="/admin/orders" className="btn btn-ghost">
          Review payments
        </Link>
      </div>
    </div>
  );
}
