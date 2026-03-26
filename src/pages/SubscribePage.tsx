import { useState } from 'react';
import { MessageCircle, Phone, User, MapPin, CreditCard, Package } from 'lucide-react';

const countries = [
  'الإمارات العربية المتحدة',
  'المملكة العربية السعودية',
  'الكويت',
  'قطر',
  'عمان',
  'البحرين',
];

const steps = [
  { num: 1, label: 'أرسل بياناتك' },
  { num: 2, label: 'تأكيد' },
  { num: 3, label: 'تحويل المبلغ' },
  { num: 4, label: 'استلم الأرباح' },
];

export default function SubscribePage() {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    phone: '',
    iban: '',
    package: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open('https://t.me/BAMBE11', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-green-600 text-3xl font-bold mb-2">انضم إلى DIFC</h1>
          <p className="text-gray-500">ابدأ رحلتك الاستثمارية — أملأ البيانات وسيتواصل فريقنا فوراً</p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold mx-auto mb-1">
                {step.num}
              </div>
              <span className="text-xs text-gray-500">{step.label}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 text-right mb-6">بيانات الاشتراك</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="text-right">
              <label className="flex items-center justify-end gap-2 text-sm font-medium text-gray-700 mb-2">
                الاسم الكامل
                <User size={16} className="text-gray-400" />
              </label>
              <input
                type="text"
                placeholder="أدخل اسمك الكامل"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Country */}
            <div className="text-right">
              <label className="flex items-center justify-end gap-2 text-sm font-medium text-gray-700 mb-2">
                الدولة
                <MapPin size={16} className="text-gray-400" />
              </label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              >
                <option value="">اختر دولتك</option>
                {countries.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Phone */}
            <div className="text-right">
              <label className="flex items-center justify-end gap-2 text-sm font-medium text-gray-700 mb-2">
                رقم الهاتف
                <Phone size={16} className="text-gray-400" />
              </label>
              <input
                type="tel"
                placeholder="+971 5X XXX XXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                dir="ltr"
              />
            </div>

            {/* IBAN */}
            <div className="text-right">
              <label className="flex items-center justify-end gap-2 text-sm font-medium text-gray-700 mb-2">
                الحساب البنكي
                <CreditCard size={16} className="text-gray-400" />
              </label>
              <input
                type="text"
                placeholder="IBAN رقم الحساب أو"
                value={formData.iban}
                onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Package */}
            <div className="text-right">
              <label className="flex items-center justify-end gap-2 text-sm font-medium text-gray-700 mb-2">
                الباقة الاستثمارية
                <Package size={16} className="text-gray-400" />
              </label>
              <select
                value={formData.package}
                onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              >
                <option value="">اختر الدولة أولاً</option>
                <option value="uae-3000">الإمارات - 3,000 AED</option>
                <option value="uae-5000">الإمارات - 5,000 AED</option>
                <option value="uae-7000">الإمارات - 7,000 AED</option>
                <option value="uae-10000">الإمارات - 10,000 AED</option>
                <option value="uae-15000">الإمارات - 15,000 AED</option>
                <option value="kwd-410">الكويت - 410 KWD</option>
                <option value="kwd-575">الكويت - 575 KWD</option>
                <option value="kwd-822">الكويت - 822 KWD</option>
                <option value="qar-3000">قطر - 3,000 QAR</option>
                <option value="qar-5000">قطر - 5,000 QAR</option>
                <option value="sar-3000">السعودية - 3,000 SAR</option>
                <option value="sar-5000">السعودية - 5,000 SAR</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              إرسال طلب الاشتراك
              <span>←</span>
            </button>
          </form>
        </div>

        {/* Direct Contact */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-gray-900 font-bold text-right mb-4">للتواصل المباشر</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://t.me/BAMBE11"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-bold transition-colors"
            >
              <MessageCircle size={18} />
              تيليجرام
            </a>
            <a
              href="https://wa.me/971586514046"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition-colors"
            >
              <Phone size={18} />
              واتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
