import { useEffect, useState } from 'react';
import api, { mediaUrl } from '../../api/client';

export default function AdminSettings() {
  const [storeName, setStoreName] = useState('ApnaBuy');
  const [upiId, setUpiId] = useState('');
  const [qrImageUrl, setQrImageUrl] = useState('');
  const [qrFile, setQrFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get('/settings').then((res) => {
      const s = res.data.settings;
      setStoreName(s.storeName || 'ApnaBuy');
      setUpiId(s.upiId || '');
      setQrImageUrl(s.qrImageUrl || '');
    });
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const form = new FormData();
      form.append('storeName', storeName);
      form.append('upiId', upiId);
      if (qrFile) form.append('qrImage', qrFile);
      const { data } = await api.put('/settings', form);
      setQrImageUrl(data.settings.qrImageUrl || '');
      setMessage('Settings saved');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-page">
      <h1>UPI settings</h1>
      <p className="muted">
        Customers pay to this UPI ID / QR via Google Pay or PhonePe.
      </p>
      <form className="form admin-form" onSubmit={onSubmit}>
        <label>
          Store name
          <input
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
          />
        </label>
        <label>
          UPI ID
          <input
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="yourname@oksbi"
            required
          />
        </label>
        <label>
          QR image
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setQrFile(e.target.files?.[0] || null)}
          />
        </label>
        {qrImageUrl && (
          <img className="qr-image" src={mediaUrl(qrImageUrl)} alt="Current QR" />
        )}
        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </form>
    </div>
  );
}
