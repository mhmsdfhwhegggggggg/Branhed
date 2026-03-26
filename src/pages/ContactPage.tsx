import { MessageCircle, Phone, MapPin, Clock, Shield, Calendar } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-green-600 text-3xl font-bold mb-2">تواصل معنا</h1>
          <p className="text-gray-500">فريقنا متاح على مدار الساعة</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <Clock size={24} className="text-green-500 mx-auto mb-2" />
            <div className="font-bold text-gray-900">24/7</div>
            <div className="text-gray-500 text-xs">دعم متواصل</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <Shield size={24} className="text-green-500 mx-auto mb-2" />
            <div className="font-bold text-gray-900">آمن</div>
            <div className="text-gray-500 text-xs">بياناتك محمية</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <Calendar size={24} className="text-green-500 mx-auto mb-2" />
            <div className="font-bold text-gray-900">8+ سنوات</div>
            <div className="text-gray-500 text-xs">خبرة في الأسواق</div>
          </div>
        </div>

        {/* Telegram */}
        <div className="bg-white rounded-xl p-6 mb-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-end gap-3 mb-3">
            <div className="text-right">
              <h3 className="font-bold text-gray-900 text-lg">تيليجرام</h3>
              <p className="text-blue-500 font-bold">BAMBE11@</p>
              <p className="text-gray-500 text-sm">رد فوري — 24/7</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <MessageCircle size={24} className="text-blue-500" />
            </div>
          </div>
          <a
            href="https://t.me/BAMBE11"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            فتح تيليجرام
          </a>
        </div>

        {/* WhatsApp */}
        <div className="bg-white rounded-xl p-6 mb-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-end gap-3 mb-3">
            <div className="text-right">
              <h3 className="font-bold text-gray-900 text-lg">واتساب</h3>
              <p className="text-green-500 font-bold">971586514046+</p>
              <p className="text-gray-500 text-sm">مكالمات ورسائل</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Phone size={24} className="text-green-500" />
            </div>
          </div>
          <a
            href="https://wa.me/971586514046"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            فتح واتساب
          </a>
        </div>

        {/* Company Info */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-end gap-3 mb-4">
            <div className="text-right">
              <h3 className="text-green-600 font-bold text-lg">DIFC Dubai Shares</h3>
              <p className="text-gray-500 text-sm">Financial Investment Company</p>
            </div>
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-2xl">
              📈
            </div>
          </div>
          <div className="space-y-3 text-right">
            <div className="flex items-center justify-end gap-2 text-gray-600 text-sm">
              <span>مركز دبي المالي العالمي (DIFC)، دبي الإمارات</span>
              <MapPin size={16} className="text-gray-400" />
            </div>
            <div className="flex items-center justify-end gap-2 text-gray-600 text-sm">
              <span>خدمة العملاء: 24 ساعة / 7 أيام</span>
              <Clock size={16} className="text-gray-400" />
            </div>
            <div className="flex items-center justify-end gap-2 text-gray-600 text-sm">
              <a href="https://t.me/BAMBE11" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                t.me/BAMBE11
              </a>
              <MessageCircle size={16} className="text-gray-400" />
            </div>
          </div>
          <p className="text-gray-400 text-xs text-center mt-6">مدة الرد المضمونة أقل من ساعة</p>
        </div>
      </div>
    </div>
  );
}
