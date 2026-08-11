import { useEffect, useState } from 'react';
import api, { mediaUrl } from '../api/client';

export default function AuthBackdrop() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    api.get('/products', { params: { limit: 8 } }).then((res) => {
      const imgs = (res.data.products || [])
        .map((p) => p.images?.[0])
        .filter(Boolean)
        .slice(0, 6);
      setImages(imgs);
    });
  }, []);

  return (
    <div className="auth-backdrop" aria-hidden>
      <div className="auth-backdrop-grid">
        {images.map((src, i) => (
          <div className="auth-backdrop-tile" key={i}>
            <img src={mediaUrl(src)} alt="" loading="lazy" />
          </div>
        ))}
      </div>
      <div className="auth-backdrop-scrim" />
    </div>
  );
}
