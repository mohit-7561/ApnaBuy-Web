import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import AuthBackdrop from '../components/AuthBackdrop';

export default function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await adminLogin(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <AuthBackdrop />
      <div className="container narrow">
        <motion.div
          className="auth-card admin-auth"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <h1>Admin login</h1>
          <p className="muted">ApnaBuy control panel access only.</p>
          <form onSubmit={onSubmit} className="form">
            <label>
              Admin email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="btn btn-primary" disabled={busy} type="submit">
              {busy ? 'Signing in…' : 'Enter admin'}
            </button>
          </form>
          <p className="auth-switch">
            <Link to="/">Back to store</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
