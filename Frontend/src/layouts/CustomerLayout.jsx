/**
 * Customer Master Layout — Redesigned for Desi Zaika
 * Full-width canvas, sticky header, slide-over cart drawer, and rich footer.
 */

import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import CartDrawer from '../components/customer/CartDrawer';

const CustomerLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdfbf7] text-slate-900 font-sans w-full">
      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <CartDrawer />
      <Footer />
    </div>
  );
};

export default CustomerLayout;
