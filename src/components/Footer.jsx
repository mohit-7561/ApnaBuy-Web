import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col footer-brand">
          <img src="/logo.jpg" alt="ApnaBuy" />
          <div>
            <strong>ApnaBuy</strong>
            <p>Har Cheez, Apne Liye.</p>
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Shop</p>
          <div className="footer-links">
            <Link to="/shop">Shop</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/admin/login">Admin</Link>
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Why ApnaBuy</p>
          <div className="footer-badges">
            <span className="badge">UPI · GPay · PhonePe accepted</span>
            <span className="badge">Kitchen &amp; home essentials</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-note">
            Kitchen, home &amp; everyday essentials.
          </p>
          <p className="footer-note">
            © {new Date().getFullYear()} ApnaBuy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
