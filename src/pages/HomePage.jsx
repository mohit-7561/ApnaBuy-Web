import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import ImageRotator from '../components/ImageRotator';
import EditPencil from '../components/EditPencil';
import SectionEditModal from '../components/SectionEditModal';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  DEFAULT_HOME_CONTENT,
  HOME_CONTENT_SECTIONS,
  mergeHomeContent,
} from '../config/homeContent';

const CATEGORY_ICONS = {
  kitchen: '🍳',
  'home-living': '🛋️',
  cleaning: '🧹',
  storage: '📦',
  lifestyle: '✨',
  'grocery-essentials': '🛒',
  'baby-kids-home': '🍼',
  pets: '🐾',
};

function categoryIcon(slug) {
  return CATEGORY_ICONS[slug] || '🏷️';
}

function discountPercent(product) {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) {
    return 0;
  }
  return Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );
}

export default function HomePage() {
  const { addItem } = useCart();
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [content, setContent] = useState(DEFAULT_HOME_CONTENT);
  const [editingSection, setEditingSection] = useState(null);

  useEffect(() => {
    api.get('/products', { params: { limit: 24 } }).then((res) => {
      setProducts(res.data.products || []);
    });
    api.get('/categories').then((res) => {
      setCategories(res.data.categories || []);
    });
    api.get('/home-content/public').then((res) => {
      if (!res.data.content) return;
      setContent(mergeHomeContent(res.data.content));
    });
  }, []);

  const deals = useMemo(
    () =>
      products
        .filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
        .sort(
          (a, b) =>
            discountPercent(b) - discountPercent(a) || a.price - b.price
        )
        .slice(0, 4),
    [products]
  );

  const featuredDeal = deals[0];
  const freshPicks = products.slice(0, 8);
  const heroProduct = featuredDeal || products[0];
  const heroDiscount = heroProduct ? discountPercent(heroProduct) : 0;
  const heroUsesCustomImages = content.hero.images?.length > 0;
  const heroImages = heroUsesCustomImages
    ? content.hero.images
    : heroProduct?.images || [];
  const heroVisualLink = heroUsesCustomImages
    ? '/shop'
    : `/product/${heroProduct?.slug}`;

  const dealsBannerUsesCustomImages = content.dealsBanner.images?.length > 0;
  const dealsBannerImages = dealsBannerUsesCustomImages
    ? content.dealsBanner.images
    : featuredDeal?.images || [];
  const dealsBannerMediaLink = dealsBannerUsesCustomImages
    ? '/shop'
    : `/product/${featuredDeal?.slug}`;

  async function saveSection(sectionKey, draft, images) {
    let data;
    if (images) {
      const form = new FormData();
      form.append(sectionKey, JSON.stringify(draft));
      form.append('imageSection', sectionKey);
      form.append('keepImages', JSON.stringify(images.existingImages));
      images.newImages.forEach((file) => form.append('images', file));
      ({ data } = await api.put('/home-content', form));
    } else {
      ({ data } = await api.put('/home-content', { [sectionKey]: draft }));
    }
    setContent((prev) => ({ ...prev, [sectionKey]: data.content[sectionKey] }));
    setEditingSection(null);
  }

  const editingConfig = HOME_CONTENT_SECTIONS.find(
    (s) => s.key === editingSection
  );

  return (
    <div>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-pattern" aria-hidden />
        <div className="container hero-grid">
          <div className="hero-copy">
            {isAdmin && (
              <EditPencil
                className="section-edit-trigger"
                label="Edit hero section"
                onClick={() => setEditingSection('hero')}
              />
            )}
            <motion.p
              className="hero-badge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="hero-badge-dot" />
              {content.hero.badge}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {content.hero.headline}
              <br />
              <span>{content.hero.headlineHighlight}</span>
            </motion.h1>
            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {content.hero.subtext}
            </motion.p>
            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/shop" className="btn btn-primary btn-lg">
                {content.hero.ctaPrimaryText}
              </Link>
              <a href="#mega-deals" className="btn btn-ghost">
                {content.hero.ctaSecondaryText}
              </a>
            </motion.div>
            <motion.div
              className="hero-highlights"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {[
                content.hero.highlight1,
                content.hero.highlight2,
                content.hero.highlight3,
              ]
                .filter(Boolean)
                .map((label) => (
                  <span className="hero-highlight" key={label}>
                    <span className="hero-highlight-dot" />
                    {label}
                  </span>
                ))}
            </motion.div>
          </div>

          {heroProduct && (
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            >
              <Link to={heroVisualLink} className="hero-visual-card">
                {heroImages.length ? (
                  <ImageRotator images={heroImages} alt={heroProduct.title} />
                ) : (
                  <div className="product-placeholder large">ApnaBuy</div>
                )}
                {heroDiscount > 0 && (
                  <span className="hero-visual-badge">
                    {heroDiscount}% OFF
                  </span>
                )}
              </Link>
              <div className="hero-visual-chip">
                <span className="hero-visual-chip-dot" />
                Secure UPI checkout
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {featuredDeal && (
        <section id="mega-deals" className="deals-banner">
          <div className="container">
            <motion.div
              className="deals-banner-panel"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="deals-banner-copy">
                {isAdmin && (
                  <EditPencil
                    className="section-edit-trigger"
                    label="Edit mega deals banner"
                    onClick={() => setEditingSection('dealsBanner')}
                  />
                )}
                <p className="deals-kicker">{content.dealsBanner.kicker}</p>
                <h2>
                  {content.dealsBanner.headingLine1}
                  <br />
                  {content.dealsBanner.headingLine2}
                </h2>
                <p className="deals-lead">{content.dealsBanner.lead}</p>
                <div className="deal-spotlight">
                  <p className="deal-spotlight-name">{featuredDeal.title}</p>
                  <div className="deal-price-row">
                    <span className="deal-sale">
                      ₹{featuredDeal.price.toLocaleString('en-IN')}
                    </span>
                    <span className="deal-mrp">
                      ₹{featuredDeal.compareAtPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="deal-off">
                      {discountPercent(featuredDeal)}% OFF
                    </span>
                  </div>
                  <div className="deal-spotlight-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => addItem(featuredDeal)}
                    >
                      Add to cart
                    </button>
                    <Link
                      to={`/product/${featuredDeal.slug}`}
                      className="btn btn-ghost"
                    >
                      View deal
                    </Link>
                  </div>
                </div>
              </div>
              <Link to={dealsBannerMediaLink} className="deals-banner-media">
                <ImageRotator
                  images={dealsBannerImages}
                  alt={featuredDeal.title}
                />
                <span className="deals-float-tag">
                  Save ₹
                  {(
                    featuredDeal.compareAtPrice - featuredDeal.price
                  ).toLocaleString('en-IN')}
                </span>
              </Link>
            </motion.div>

            <div className="deal-grid">
              {deals.map((product, i) => {
                const off = discountPercent(product);
                return (
                  <motion.article
                    key={product._id}
                    className="deal-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="deal-card-media"
                    >
                      <ImageRotator
                        images={product.images}
                        alt={product.title}
                      />
                      <span className="deal-card-badge">{off}% OFF</span>
                    </Link>
                    <div className="deal-card-body">
                      <h3>
                        <Link to={`/product/${product.slug}`}>
                          {product.title}
                        </Link>
                      </h3>
                      <div className="deal-price-row compact">
                        <span className="deal-sale">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="deal-mrp">
                          ₹{product.compareAtPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => addItem(product)}
                      >
                        Grab deal
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{content.categorySection.eyebrow}</p>
              <h2>{content.categorySection.heading}</h2>
            </div>
            <div className="section-head-right">
              <p className="section-lead">{content.categorySection.lead}</p>
              {isAdmin && (
                <EditPencil
                  className="on-light"
                  label="Edit category section"
                  onClick={() => setEditingSection('categorySection')}
                />
              )}
            </div>
          </div>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <motion.div
                key={cat._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Link to={`/shop?category=${cat.slug}`} className="category-chip">
                  <span className="category-icon" aria-hidden>
                    {categoryIcon(cat.slug)}
                  </span>
                  <span className="category-name">{cat.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{content.productsSection.eyebrow}</p>
              <h2>{content.productsSection.heading}</h2>
            </div>
            <div className="section-head-right">
              <Link to="/shop" className="text-link">
                View all →
              </Link>
              {isAdmin && (
                <EditPencil
                  className="on-light"
                  label="Edit products section"
                  onClick={() => setEditingSection('productsSection')}
                />
              )}
            </div>
          </div>
          <div className="product-grid">
            {freshPicks.map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-band-inner">
          {isAdmin && (
            <EditPencil
              className="section-edit-trigger"
              label="Edit bottom CTA band"
              onClick={() => setEditingSection('ctaBand')}
            />
          )}
          <div>
            <h2>{content.ctaBand.heading}</h2>
            <p>{content.ctaBand.text}</p>
          </div>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Start shopping
          </Link>
        </div>
      </section>

      {editingConfig && (
        <SectionEditModal
          title={editingConfig.title}
          fields={editingConfig.fields}
          value={content[editingConfig.key]}
          supportsImages={editingConfig.images}
          imageHint={editingConfig.imageHint}
          onCancel={() => setEditingSection(null)}
          onSave={(draft, images) =>
            saveSection(editingConfig.key, draft, images)
          }
        />
      )}
    </div>
  );
}
