import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import api, { mediaUrl } from '../api/client';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setError('');
    setProduct(null);
    setActiveImage(0);
    api
      .get(`/products/${slug}`)
      .then((res) => setProduct(res.data.product))
      .catch(() => setError('Product not found'));
  }, [slug]);

  if (error) {
    return (
      <div className="section container">
        <div className="empty-state">
          <h2>{error}</h2>
          <Link to="/shop" className="btn btn-primary">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return <div className="page-loading">Loading…</div>;

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  const images = product.images?.length ? product.images : [];

  return (
    <div className="section">
      <div className="container">
        <p className="breadcrumb">
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{product.category?.name}</span>
        </p>
        <div className="product-detail">
          <motion.div
            className="product-detail-media"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="product-gallery-main">
              {images.length ? (
                <img
                  src={mediaUrl(images[activeImage] || images[0])}
                  alt={product.title}
                />
              ) : (
                <div className="product-placeholder large">ApnaBuy</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="product-gallery-thumbs">
                {images.map((img, i) => (
                  <button
                    type="button"
                    key={img + i}
                    className={`product-gallery-thumb ${
                      i === activeImage ? 'active' : ''
                    }`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show image ${i + 1}`}
                  >
                    <img src={mediaUrl(img)} alt="" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div
            className="product-detail-info"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="product-cat">{product.category?.name}</p>
            <h1>{product.title}</h1>
            <p className="price xl">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="muted product-desc">{product.description}</p>
            <p className={`stock ${product.stock < 1 ? 'out' : ''}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
            <div className="qty-row">
              <label htmlFor="qty">Qty</label>
              <div className="qty-controls">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  max={product.stock || 1}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value) || 1)}
                />
                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.min(product.stock || 1, q + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>
            <div className="detail-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                disabled={product.stock < 1}
                onClick={handleAdd}
              >
                {added ? 'Added ✓' : 'Add to cart'}
              </button>
              <Link to="/cart" className="btn btn-ghost-dark">
                Go to cart
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
