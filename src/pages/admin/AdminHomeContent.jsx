import { useEffect, useState } from 'react';
import api from '../../api/client';
import ImageManager from '../../components/ImageManager';
import { DEFAULT_HOME_CONTENT, mergeHomeContent } from '../../config/homeContent';

function Field({ label, section, name, value, onChange, textarea }) {
  const Comp = textarea ? 'textarea' : 'input';
  return (
    <label>
      {label}
      <Comp
        value={value}
        rows={textarea ? 3 : undefined}
        onChange={(e) => onChange(section, name, e.target.value)}
      />
    </label>
  );
}

export default function AdminHomeContent() {
  const [content, setContent] = useState(DEFAULT_HOME_CONTENT);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imageBusy, setImageBusy] = useState('');

  useEffect(() => {
    api
      .get('/home-content')
      .then((res) => {
        setContent(mergeHomeContent(res.data.content));
      })
      .finally(() => setLoading(false));
  }, []);

  function updateField(section, name, value) {
    setContent((prev) => ({
      ...prev,
      [section]: { ...prev[section], [name]: value },
    }));
  }

  async function saveImages(section, keepImages, newFiles) {
    setImageBusy(section);
    setError('');
    try {
      const form = new FormData();
      form.append('imageSection', section);
      form.append('keepImages', JSON.stringify(keepImages));
      newFiles.forEach((file) => form.append('images', file));
      const { data } = await api.put('/home-content', form);
      setContent((prev) => ({ ...prev, [section]: data.content[section] }));
    } catch (err) {
      setError(err.response?.data?.message || 'Image save failed');
    } finally {
      setImageBusy('');
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const { data } = await api.put('/home-content', content);
      setContent(data.content);
      setMessage('Homepage content saved');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="page-loading">Loading content…</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1>Homepage content</h1>
      </div>
      <p className="muted">
        Edit the copy shown on every section of the storefront homepage.
      </p>

      <form className="form admin-form admin-content-form" onSubmit={onSubmit}>
        <h2>Hero</h2>
        <div>
          <p className="edit-modal-images-label">
            Images ({(content.hero.images || []).length}/6)
            {imageBusy === 'hero' && ' · Saving…'}
          </p>
          <ImageManager
            existingImages={content.hero.images || []}
            newImages={[]}
            onRemoveExisting={(i) =>
              saveImages(
                'hero',
                (content.hero.images || []).filter((_, idx) => idx !== i),
                []
              )
            }
            onRemoveNew={() => {}}
            onAddFiles={(files) =>
              saveImages('hero', content.hero.images || [], Array.from(files || []))
            }
          />
          <p className="muted admin-image-hint">
            Images save immediately. Leave empty to automatically show the
            featured product’s photos instead. Text fields below save with
            the button at the bottom.
          </p>
        </div>
        <Field
          label="Badge text"
          section="hero"
          name="badge"
          value={content.hero.badge}
          onChange={updateField}
        />
        <div className="form-row">
          <Field
            label="Headline (line 1)"
            section="hero"
            name="headline"
            value={content.hero.headline}
            onChange={updateField}
          />
          <Field
            label="Headline highlight (line 2)"
            section="hero"
            name="headlineHighlight"
            value={content.hero.headlineHighlight}
            onChange={updateField}
          />
        </div>
        <Field
          label="Subtext"
          section="hero"
          name="subtext"
          value={content.hero.subtext}
          onChange={updateField}
          textarea
        />
        <div className="form-row">
          <Field
            label="Primary button text"
            section="hero"
            name="ctaPrimaryText"
            value={content.hero.ctaPrimaryText}
            onChange={updateField}
          />
          <Field
            label="Secondary button text"
            section="hero"
            name="ctaSecondaryText"
            value={content.hero.ctaSecondaryText}
            onChange={updateField}
          />
        </div>
        <div className="form-row">
          <Field
            label="Highlight 1"
            section="hero"
            name="highlight1"
            value={content.hero.highlight1}
            onChange={updateField}
          />
          <Field
            label="Highlight 2"
            section="hero"
            name="highlight2"
            value={content.hero.highlight2}
            onChange={updateField}
          />
        </div>
        <Field
          label="Highlight 3"
          section="hero"
          name="highlight3"
          value={content.hero.highlight3}
          onChange={updateField}
        />

        <h2>Mega deals banner</h2>
        <div>
          <p className="edit-modal-images-label">
            Images ({(content.dealsBanner.images || []).length}/6)
            {imageBusy === 'dealsBanner' && ' · Saving…'}
          </p>
          <ImageManager
            existingImages={content.dealsBanner.images || []}
            newImages={[]}
            onRemoveExisting={(i) =>
              saveImages(
                'dealsBanner',
                (content.dealsBanner.images || []).filter((_, idx) => idx !== i),
                []
              )
            }
            onRemoveNew={() => {}}
            onAddFiles={(files) =>
              saveImages(
                'dealsBanner',
                content.dealsBanner.images || [],
                Array.from(files || [])
              )
            }
          />
          <p className="muted admin-image-hint">
            Images save immediately. Leave empty to automatically show the
            featured deal’s photos instead.
          </p>
        </div>
        <Field
          label="Kicker"
          section="dealsBanner"
          name="kicker"
          value={content.dealsBanner.kicker}
          onChange={updateField}
        />
        <div className="form-row">
          <Field
            label="Heading (line 1)"
            section="dealsBanner"
            name="headingLine1"
            value={content.dealsBanner.headingLine1}
            onChange={updateField}
          />
          <Field
            label="Heading (line 2)"
            section="dealsBanner"
            name="headingLine2"
            value={content.dealsBanner.headingLine2}
            onChange={updateField}
          />
        </div>
        <Field
          label="Lead text"
          section="dealsBanner"
          name="lead"
          value={content.dealsBanner.lead}
          onChange={updateField}
          textarea
        />

        <h2>Category section</h2>
        <div className="form-row">
          <Field
            label="Eyebrow"
            section="categorySection"
            name="eyebrow"
            value={content.categorySection.eyebrow}
            onChange={updateField}
          />
          <Field
            label="Heading"
            section="categorySection"
            name="heading"
            value={content.categorySection.heading}
            onChange={updateField}
          />
        </div>
        <Field
          label="Lead text"
          section="categorySection"
          name="lead"
          value={content.categorySection.lead}
          onChange={updateField}
        />

        <h2>Products section</h2>
        <div className="form-row">
          <Field
            label="Eyebrow"
            section="productsSection"
            name="eyebrow"
            value={content.productsSection.eyebrow}
            onChange={updateField}
          />
          <Field
            label="Heading"
            section="productsSection"
            name="heading"
            value={content.productsSection.heading}
            onChange={updateField}
          />
        </div>

        <h2>Bottom CTA band</h2>
        <Field
          label="Heading"
          section="ctaBand"
          name="heading"
          value={content.ctaBand.heading}
          onChange={updateField}
        />
        <Field
          label="Text"
          section="ctaBand"
          name="text"
          value={content.ctaBand.text}
          onChange={updateField}
        />

        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save content'}
        </button>
      </form>
    </div>
  );
}
