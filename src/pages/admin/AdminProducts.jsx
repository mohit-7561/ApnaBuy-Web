import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { mediaUrl } from '../../api/client';

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function ArchiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
      <path d="M10 12h4" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/products', {
        params: { includeArchived: true, limit: 50 },
      });
      setProducts(data.products || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function archive(id) {
    await api.patch(`/products/${id}/archive`);
    load();
  }

  async function remove(id) {
    if (!window.confirm('Delete this product permanently?')) return;
    await api.delete(`/products/${id}`);
    load();
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1>Products</h1>
        <Link to="/admin/products/new" className="btn btn-primary">
          Add product
        </Link>
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td data-label="Product">
                    <div className="table-product">
                      {p.images?.[0] ? (
                        <img src={mediaUrl(p.images[0])} alt="" />
                      ) : (
                        <div className="product-placeholder tiny">AB</div>
                      )}
                      <span>{p.title}</span>
                    </div>
                  </td>
                  <td data-label="Category">{p.category?.name}</td>
                  <td data-label="Price">₹{p.price}</td>
                  <td data-label="Stock">{p.stock}</td>
                  <td data-label="Status">
                    <span className={`badge ${p.status}`}>{p.status}</span>
                  </td>
                  <td data-label="Actions">
                    <div className="table-actions">
                      <Link
                        to={`/admin/products/${p._id}`}
                        className="table-icon-btn"
                        title="Edit"
                        aria-label="Edit product"
                      >
                        <EditIcon />
                      </Link>
                      {p.status === 'active' && (
                        <button
                          type="button"
                          className="table-icon-btn"
                          title="Archive"
                          aria-label="Archive product"
                          onClick={() => archive(p._id)}
                        >
                          <ArchiveIcon />
                        </button>
                      )}
                      <button
                        type="button"
                        className="table-icon-btn danger"
                        title="Delete"
                        aria-label="Delete product"
                        onClick={() => remove(p._id)}
                      >
                        <DeleteIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
