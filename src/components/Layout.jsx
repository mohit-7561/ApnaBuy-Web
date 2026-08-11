import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import MobileCartBar from './MobileCartBar';

export default function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <MobileCartBar />
    </div>
  );
}
