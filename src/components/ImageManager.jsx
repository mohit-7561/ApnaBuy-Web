import { useEffect, useId, useMemo } from 'react';
import { mediaUrl } from '../api/client';

export default function ImageManager({
  existingImages,
  newImages,
  onRemoveExisting,
  onRemoveNew,
  onAddFiles,
  max = 6,
}) {
  const inputId = useId();
  const previews = useMemo(
    () => newImages.map((file) => URL.createObjectURL(file)),
    [newImages]
  );

  useEffect(
    () => () => previews.forEach((url) => URL.revokeObjectURL(url)),
    [previews]
  );

  const total = existingImages.length + newImages.length;

  return (
    <div>
      <div className="admin-image-grid">
        {existingImages.map((src, i) => (
          <div className="admin-image-tile" key={src}>
            <img src={mediaUrl(src)} alt="" />
            {i === 0 && <span className="admin-image-badge">Cover</span>}
            <button
              type="button"
              className="admin-image-remove"
              onClick={() => onRemoveExisting(i)}
              aria-label="Remove image"
            >
              ×
            </button>
          </div>
        ))}
        {newImages.map((file, i) => (
          <div className="admin-image-tile" key={previews[i]}>
            <img src={previews[i]} alt="" />
            {existingImages.length === 0 && i === 0 && (
              <span className="admin-image-badge">Cover</span>
            )}
            <span className="admin-image-badge admin-image-badge-new">New</span>
            <button
              type="button"
              className="admin-image-remove"
              onClick={() => onRemoveNew(i)}
              aria-label="Remove image"
            >
              ×
            </button>
          </div>
        ))}
        {total < max && (
          <label className="admin-image-add" htmlFor={inputId}>
            <span>+</span>
            Add image
          </label>
        )}
      </div>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          onAddFiles(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}
