import { Link } from 'react-router-dom';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div className="text-right">
            <div className="flex items-center justify-end gap-3 mb-4">
              <div>
                <h3 className="text-amber-400 font-bold text-lg">DIFC Dubai Shares</h3>
                <p className="text-gray-400 text-sm">Financial Investment Company</p>
              </div>
              <div className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center text-2xl">
                📈
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              شركة استثمارية رائدة متخصصة في أسواق الخليج المالية —
              أرباح يومية مضمونة لمستثمري الخليج
            </p>
            <p className="text-gray-400 text-sm mt-2">
              📍 أسواق الخليج المالية — الإمارات | الكويت | قطر | السعودية
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h3 className="text-white font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/markets" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  الأسواق المالية
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  الباقات الاستثمارية
                </Link>
              </li>
              <li>
                <Link to="/subscribe" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  اشترك الآن
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-right">
            <h3 className="text-white font-bold text-lg mb-4">تواصل معنا</h3>
            <div className="space-y-3">
              <a
                href="https://t.me/BAMBE11"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-end gap-2 text-gray-400 hover:text-amber-400 text-sm transition-colors"
              >
                BAMBE11@ — تيليجرام
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+971586514046"
                className="flex items-center justify-end gap-2 text-gray-400 hover:text-amber-400 text-sm transition-colors"
              >
                971586514046+
                <Phone size={16} />
              </a>
              <div className="flex items-center justify-end gap-2 text-gray-400 text-sm">
                مركز دبي المالي العالمي، دبي
                <MapPin size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs">
          <span>DIFC — Dubai International Financial Centre</span>
          <span>© DIFC Dubai Shares Financial Investment Company 2024. جميع الحقوق محفوظة</span>
        </div>
      </div>
    </footer>
  );
}
