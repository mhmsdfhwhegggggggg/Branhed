import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, Menu, X, RefreshCw } from 'lucide-react';

const navLinks = [
  { name: 'الرئيسية', path: '/' },
  { name: 'الأسواق', path: '/markets' },
  { name: 'العروض', path: '/offers' },
  { name: 'الباقات', path: '/packages' },
  { name: 'اشترك', path: '/subscribe' },
  { name: 'تواصل', path: '/contact' },
];

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Stock Ticker */}
      <div className="bg-gray-900 text-white py-1 overflow-hidden">
        <div className="ticker-wrap">
          <div className="ticker-move flex gap-8 text-xs whitespace-nowrap animate-marquee">
            <span className="text-green-400">1.21% ▲ 4,385.65 DFM</span>
            <span className="text-green-400">1.77% ▲ 8,320 EMAAR</span>
            <span className="text-red-400">1.35% ▼ 6,120 DIB</span>
            <span className="text-green-400">1.64% ▲ 19,800 ENBD</span>
            <span className="text-green-400">1.30% ▲ 16,440 FAB</span>
            <span className="text-green-400">1.93% ▲ 5,770 ALDAR</span>
            <span className="text-green-400">1.20% ▲ 23,050 ETISALAT</span>
            <span className="text-red-400">1.51% ▼ 3,530 ADNOC</span>
            <span className="text-green-400">0.70% ▲ 2,650 TAQA</span>
            <span className="text-green-400">0.65% ▲ 27,300 ARAMCO</span>
            <span className="text-green-400">0.63% ▲ 16,750 QNB</span>
            <span className="text-green-400">0.90% ▲ 68,200 SABIC</span>
            <span className="text-green-400">1.21% ▲ 4,385.65 DFM</span>
            <span className="text-green-400">1.77% ▲ 8,320 EMAAR</span>
            <span className="text-red-400">1.35% ▼ 6,120 DIB</span>
            <span className="text-green-400">1.64% ▲ 19,800 ENBD</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-slate-900 border-b border-slate-700 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">📈</span>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm">DIFC</span>
                  <span className="text-amber-400 font-bold text-sm">DUBAI SHARES</span>
                </div>
                <span className="text-gray-400 text-xs">للاستثمار المالي</span>
                <span className="text-gray-400 text-xs mr-2">أسهم دبي</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Telegram & Refresh */}
          <div className="hidden md:flex items-center gap-2">
            <button className="text-gray-400 hover:text-white p-2">
              <RefreshCw size={18} />
            </button>
            <a
              href="https://t.me/BAMBE11"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle size={16} />
              تيليجرام
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-slate-700 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium mb-1 ${
                  location.pathname === link.path
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://t.me/BAMBE11"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium mt-2"
            >
              <MessageCircle size={16} />
              تيليجرام
            </a>
          </div>
        )}
      </nav>

      {/* DIFC Invest bar */}
      <div className="bg-slate-800 px-4 py-1 flex items-center justify-between text-xs">
        <span className="text-amber-400">تلبيث</span>
        <div className="flex items-center gap-2 text-gray-400">
          <span>الا التطبيق مجاناً</span>
          <span className="text-amber-400 font-bold">DIFC Invest</span>
          <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs">📊</div>
        </div>
      </div>
    </header>
  );
}
