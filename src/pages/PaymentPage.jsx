import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { mediaUrl } from '../api/client';

export default function PaymentPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [payment, setPayment] = useState(null);
  const [upiRef, setUpiRef] = useState('');
  const [paymentNote, setPaymentNote] = useState('');
  const [proof, setProof] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get(`/orders/mine/${id}`)
      .then((res) => {
        setOrder(res.data.order);
        setPayment(res.data.payment);
      })
      .catch(() => setError('Order not found'));
  }, [id]);

  async function submitPaid(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const form = new FormData();
      form.append('upiRef', upiRef);
      form.append('paymentNote', paymentNote);
      if (proof) form.append('paymentProof', proof);
      const { data } = await api.post(`/orders/mine/${id}/mark-paid`, form);
      setOrder(data.order);
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit');
    } finally {
      setBusy(false);
    }
  }

  if (error && !order) {
    return (
      <div className="section container">
        <div className="empty-state">{error}</div>
      </div>
    );
  }

  if (!order) return <div className="page-loading">Loading payment…</div>;

  return (
    <div className="section">
      <div className="container payment-layout">
        <div className="auth-card">
          <h1>Pay with UPI</h1>
          <p className="muted">
            Scan the QR in Google Pay / PhonePe, or send to the UPI ID below.
          </p>
          <div className="payment-amount">
            Pay <strong>₹{order.total.toLocaleString('en-IN')}</strong>
          </div>
          <p className="order-id">Order ID: {order._id}</p>

          {payment?.qrImageUrl ? (
            <img
              className="qr-image"
              src={mediaUrl(payment.qrImageUrl)}
              alt="UPI QR code"
            />
          ) : (
            <div className="qr-placeholder">
              QR not uploaded yet. Use UPI ID below.
            </div>
          )}

          <p className="upi-id">
            UPI ID:{' '}
            <strong>{payment?.upiId || 'Ask admin to set UPI ID'}</strong>
          </p>

          {order.paymentStatus === 'confirmed' ? (
            <div className="success-banner">
              Payment confirmed. We&apos;re preparing your order.
            </div>
          ) : (
            <form className="form" onSubmit={submitPaid}>
              <label>
                UTR / UPI reference (optional)
                <input
                  value={upiRef}
                  onChange={(e) => setUpiRef(e.target.value)}
                  placeholder="Transaction ID"
                />
              </label>
              <label>
                Note (optional)
                <input
                  value={paymentNote}
                  onChange={(e) => setPaymentNote(e.target.value)}
                  placeholder="Paid via GPay / PhonePe"
                />
              </label>
              <label>
                Screenshot (optional)
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProof(e.target.files?.[0] || null)}
                />
              </label>
              {error && <p className="form-error">{error}</p>}
              {message && <p className="form-success">{message}</p>}
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy
                  ? 'Submitting…'
                  : order.customerMarkedPaid
                    ? 'Update payment note'
                    : "I've paid"}
              </button>
            </form>
          )}

          <Link to="/orders" className="btn btn-ghost">
            My orders
          </Link>
        </div>
      </div>
    </div>
  );
}
