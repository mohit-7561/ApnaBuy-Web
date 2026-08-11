import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mediaUrl } from '../api/client';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
    >
      <Link to={`/product/${product.slug}`} className="product-media">
        {product.images?.[0] ? (
          <img
            src={mediaUrl(product.images[0])}
            alt={product.title}
            loading="lazy"
          />
        ) : (
          <div className="product-placeholder">ApnaBuy</div>
        )}
        {product.category?.name && (
          <span className="product-badge">{product.category.name}</span>
        )}
      </Link>
      <div className="product-body">
        <Link to={`/product/${product.slug}`}>
          <h3>{product.title}</h3>
        </Link>
        <p className="product-snippet">
          {(product.description || '').slice(0, 64)}
          {(product.description || '').length > 64 ? '…' : ''}
        </p>
        <div className="product-meta">
          <span className="price-stack">
            <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.compareAtPrice > product.price && (
              <span className="price-mrp">
                ₹{product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
          >
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
