import { useState } from 'react';
import ImageManager from './ImageManager';

export default function SectionEditModal({
  title,
  fields,
  value,
  supportsImages,
  imageHint,
  onCancel,
  onSave,
}) {
  const [draft, setDraft] = useState(value);
  const [existingImages, setExistingImages] = useState(value.images || []);
  const [newImages, setNewImages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function updateField(name, val) {
    setDraft((prev) => ({ ...prev, [name]: val }));
  }

  function addFiles(files) {
    const room = 6 - (existingImages.length + newImages.length);
    if (room <= 0) return;
    setNewImages((prev) => [...prev, ...Array.from(files || []).slice(0, room)]);
  }

  async function handleSave() {
    setBusy(true);
    setError('');
    try {
      await onSave(
        draft,
        supportsImages ? { existingImages, newImages } : null
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
      setBusy(false);
    }
  }

  return (
    <div className="edit-modal-backdrop" onClick={onCancel}>
      <div
        className="edit-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <h3>{title}</h3>
        {supportsImages && (
          <div className="edit-modal-images">
            <p className="edit-modal-images-label">
              Images ({existingImages.length + newImages.length}/6)
            </p>
            <ImageManager
              existingImages={existingImages}
              newImages={newImages}
              onRemoveExisting={(i) =>
                setExistingImages((prev) => prev.filter((_, idx) => idx !== i))
              }
              onRemoveNew={(i) =>
                setNewImages((prev) => prev.filter((_, idx) => idx !== i))
              }
              onAddFiles={addFiles}
            />
            {imageHint && <p className="muted admin-image-hint">{imageHint}</p>}
          </div>
        )}
        <div className="edit-modal-fields">
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.type === 'textarea' ? (
                <textarea
                  rows={3}
                  value={draft[f.name] || ''}
                  onChange={(e) => updateField(f.name, e.target.value)}
                />
              ) : (
                <input
                  value={draft[f.name] || ''}
                  onChange={(e) => updateField(f.name, e.target.value)}
                />
              )}
            </label>
          ))}
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="edit-modal-actions">
          <button
            type="button"
            className="btn btn-ghost-dark"
            onClick={onCancel}
            disabled={busy}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
            disabled={busy}
          >
            {busy ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
