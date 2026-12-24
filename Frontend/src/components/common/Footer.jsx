/**
 * Customer Footer Component — Redesigned for Desi Zaika
 * Full-width responsive footer, authentic Pakistani context, clear PKR currency notice.
 */

import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="w-full bg-[#181214] text-stone-300 pt-16 pb-10 border-t border-stone-800">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-stone-800/80">
          {/* Col 1: Brand Info & Halal Assurance */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-primary-900 text-white flex items-center justify-center text-xl shadow-md">
                🍲
              </div>
              <span className="text-2xl font-black text-white tracking-tight font-serif">
                Desi Zaika
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Serving royal Pakistani culinary heritage. From charcoal-grilled BBQ and Sindhi dum biryanis to rich Shinwari karahis and fragrant saffron desserts.
            </p>
            <div className="pt-2 flex items-center space-x-3 text-xs text-amber-300 font-bold">
              <span className="px-2.5 py-1 rounded-md bg-stone-900 border border-stone-700">
                ✅ 100% Halal Certified
              </span>
              <span className="px-2.5 py-1 rounded-md bg-stone-900 border border-stone-700">
                🇵🇰 Authentic Recipes
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
              Menu Specialties
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li>
                <Link to="/menu?category=BBQ" className="hover:text-amber-400 transition-colors">
                  🍢 Charcoal Sizzling BBQ
                </Link>
              </li>
              <li>
                <Link to="/menu?category=Biryani%20%26%20Rice" className="hover:text-amber-400 transition-colors">
                  🍚 Dum Biryani & Pulao
                </Link>
              </li>
              <li>
                <Link to="/menu?category=Karahi%20%26%20Handi" className="hover:text-amber-400 transition-colors">
                  🍲 Shinwari Karahi & Handi
                </Link>
              </li>
              <li>
                <Link to="/menu?category=Fast%20Food" className="hover:text-amber-400 transition-colors">
                  🍔 Zinger & Paratha Rolls
                </Link>
              </li>
              <li>
                <Link to="/menu?category=Desserts" className="hover:text-amber-400 transition-colors">
                  🍮 Shahi Kheer & Gulab Jamun
                </Link>
              </li>
              <li>
                <Link to="/menu?category=Drinks" className="hover:text-amber-400 transition-colors">
                  🧋 Doodh Patti & Mango Lassi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Delivery Cities across Pakistan */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
              Delivery Coverage (Pakistan)
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-stone-400">
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Karachi</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Lahore</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Islamabad</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Rawalpindi</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Peshawar</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Faisalabad</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Multan</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="text-amber-400">📍</span>
                <span>Hyderabad</span>
              </span>
            </div>
            <p className="text-[11px] text-stone-500 pt-1">
              Flat standard delivery fee: <strong>Rs. 150</strong> on all orders.
            </p>
          </div>

          {/* Col 4: Timings & Helpline */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
              Restaurant Hours & Contact
            </h4>
            <div className="text-xs sm:text-sm text-stone-400 space-y-1.5">
              <p className="flex justify-between">
                <span>Monday – Thursday:</span>
                <span className="text-white font-medium">12:00 PM – 01:00 AM</span>
              </p>
              <p className="flex justify-between">
                <span>Friday – Sunday:</span>
                <span className="text-amber-300 font-bold">12:00 PM – 02:30 AM</span>
              </p>
            </div>
            <div className="pt-2 text-xs text-stone-400 space-y-1">
              <p>
                Order Helpline: <strong className="text-amber-300 text-sm block">+92-300-1122334</strong>
              </p>
              <p>
                Email: <span className="text-white">orders@desizaika.pk</span>
              </p>
              <p className="text-[11px] text-stone-500 pt-1">
                Accepted: <strong>Cash on Delivery (COD in PKR)</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {currentYear} Desi Zaika Restaurant Management System. All Rights Reserved.</p>
          <p className="text-stone-400">
            Currency: <strong className="text-amber-300">Pakistani Rupees (PKR / Rs.)</strong> • DBMS Semester Project
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
