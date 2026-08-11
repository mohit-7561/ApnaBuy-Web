import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { mediaUrl } from '../../api/client';

const MAX_IMAGES = 6;

const empty = {
  title: '',
  description: '',
  price: '',
  stock: '',
  categoryId: '',
  status: 'active',
};

export default function AdminProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const newImagePreviews = useMemo(
    () => newImages.map((file) => URL.createObjectURL(file)),
    [newImages]
  );

  useEffect(
    () => () => newImagePreviews.forEach((url) => URL.revokeObjectURL(url)),
    [newImagePreviews]
  );

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.categories || []));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/products/id/${id}`).then((res) => {
      const p = res.data.product;
      setForm({
        title: p.title,
        description: p.description || '',
        price: String(p.price),
        stock: String(p.stock),
        categoryId: p.category?._id || p.category,
        status: p.status,
      });
      setExistingImages(p.images || []);
    });
  }, [id, isEdit]);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const totalImageCount = existingImages.length + newImages.length;

  function addFiles(files) {
    const room = MAX_IMAGES - totalImageCount;
    if (room <= 0) return;
    setNewImages((prev) => [...prev, ...Array.from(files || []).slice(0, room)]);
  }

  function removeExistingImage(index) {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  }

  function removeNewImage(index) {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (isEdit) data.append('keepImages', JSON.stringify(existingImages));
      newImages.forEach((file) => data.append('images', file));

      if (isEdit) {
        await api.put(`/products/${id}`, data);
      } else {
        await api.post('/products', data);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-page">
      <h1>{isEdit ? 'Edit product' : 'New product'}</h1>
      <form className="form admin-form" onSubmit={onSubmit}>
        <label>
          Title
          <input
            required
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
          />
        </label>
        <label>
          Description
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </label>
        <div className="form-row">
          <label>
            Price (₹)
            <input
              required
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => update('price', e.target.value)}
            />
          </label>
          <label>
            Stock
            <input
              required
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => update('stock', e.target.value)}
            />
          </label>
        </div>
        <label>
          Category
          <select
            required
            value={form.categoryId}
            onChange={(e) => update('categoryId', e.target.value)}
          >
            <option value="">Select…</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <div>
          <label htmlFor="product-images">
            Images ({totalImageCount}/{MAX_IMAGES})
          </label>
          <p className="muted admin-image-hint">
            The first image is used as the product thumbnail. Customers can
            browse all images on the product page.
          </p>
          <div className="admin-image-grid">
            {existingImages.map((src, i) => (
              <div className="admin-image-tile" key={src}>
                <img src={mediaUrl(src)} alt="" />
                {i === 0 && <span className="admin-image-badge">Cover</span>}
                <button
                  type="button"
                  className="admin-image-remove"
                  onClick={() => removeExistingImage(i)}
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            ))}
            {newImages.map((file, i) => (
              <div className="admin-image-tile" key={newImagePreviews[i]}>
                <img src={newImagePreviews[i]} alt="" />
                {existingImages.length === 0 && i === 0 && (
                  <span className="admin-image-badge">Cover</span>
                )}
                <span className="admin-image-badge admin-image-badge-new">
                  New
                </span>
                <button
                  type="button"
                  className="admin-image-remove"
                  onClick={() => removeNewImage(i)}
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            ))}
            {totalImageCount < MAX_IMAGES && (
              <label className="admin-image-add" htmlFor="product-images">
                <span>+</span>
                Add image
              </label>
            )}
          </div>
          <input
            id="product-images"
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save product'}
        </button>
      </form>
    </div>
  );
}
