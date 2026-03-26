import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Phone, MessageCircle } from 'lucide-react';

interface Package {
  capital: string;
  dailyProfit: string;
  totalReturn: string;
  duration: string;
  currency: string;
  popular?: boolean;
}

interface CountryPackages {
  country: string;
  flag: string;
  currency: string;
  subtitle: string;
  packages: Package[];
}

const allPackages: CountryPackages[] = [
  {
    country: 'الإمارات',
    flag: '🇦🇪',
    currency: 'AED',
    subtitle: 'مدة 60 يوماً - أرباح يومية مضمونة',
    packages: [
      { capital: '3,000', dailyProfit: '1,100', totalReturn: '55,000', duration: '60 يوم', currency: 'AED' },
      { capital: '5,000', dailyProfit: '1,650', totalReturn: '99,000', duration: '60 يوم', currency: 'AED', popular: true },
      { capital: '7,000', dailyProfit: '2,000', totalReturn: '120,000', duration: '60 يوم', currency: 'AED' },
      { capital: '10,000', dailyProfit: '3,900', totalReturn: '234,000', duration: '60 يوم', currency: 'AED' },
      { capital: '15,000', dailyProfit: '5,750', totalReturn: '345,000', duration: '60 يوم', currency: 'AED' },
    ],
  },
  {
    country: 'الكويت',
    flag: '🇰🇼',
    currency: 'KWD',
    subtitle: 'مدة 60 يوماً - أرباح يومية مضمونة',
    packages: [
      { capital: '410', dailyProfit: '180', totalReturn: '10,800', duration: '60 يوم', currency: 'KWD' },
      { capital: '575', dailyProfit: '210', totalReturn: '12,600', duration: '60 يوم', currency: 'KWD', popular: true },
      { capital: '822', dailyProfit: '350', totalReturn: '21,000', duration: '60 يوم', currency: 'KWD' },
      { capital: '1,230', dailyProfit: '500', totalReturn: '30,000', duration: '60 يوم', currency: 'KWD' },
    ],
  },
  {
    country: 'قطر',
    flag: '🇶🇦',
    currency: 'QAR',
    subtitle: 'مدة 60 يوماً - أرباح يومية مضمونة',
    packages: [
      { capital: '3,000', dailyProfit: '1,680', totalReturn: '100,800', duration: '60 يوم', currency: 'QAR' },
      { capital: '4,000', dailyProfit: '2,400', totalReturn: '144,000', duration: '60 يوم', currency: 'QAR', popular: true },
      { capital: '5,000', dailyProfit: '3,250', totalReturn: '195,000', duration: '60 يوم', currency: 'QAR' },
      { capital: '10,000', dailyProfit: '4,900', totalReturn: '294,000', duration: '60 يوم', currency: 'QAR' },
      { capital: '15,000', dailyProfit: '7,200', totalReturn: '432,000', duration: '60 يوم', currency: 'QAR' },
    ],
  },
  {
    country: 'السعودية',
    flag: '🇸🇦',
    currency: 'SAR',
    subtitle: 'مدة 60 يوماً - أرباح يومية مضمونة',
    packages: [
      { capital: '3,000', dailyProfit: '1,000', totalReturn: '60,000', duration: '60 يوم', currency: 'SAR' },
      { capital: '5,000', dailyProfit: '1,800', totalReturn: '108,000', duration: '60 يوم', currency: 'SAR', popular: true },
      { capital: '7,000', dailyProfit: '2,200', totalReturn: '132,000', duration: '60 يوم', currency: 'SAR' },
      { capital: '10,000', dailyProfit: '3,700', totalReturn: '222,000', duration: '60 يوم', currency: 'SAR' },
      { capital: '15,000', dailyProfit: '4,750', totalReturn: '285,000', duration: '60 يوم', currency: 'SAR' },
    ],
  },
];

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-green-600 text-3xl font-bold mb-2 flex items-center justify-center gap-2">
            الباقات الاستثمارية
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          </h1>
          <p className="text-gray-500">عوائد يومية - أسواق الإمارات والخليج</p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl p-6 mb-8 border border-gray-200 max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-right">
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">أرباح يومية مضمونة</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">دعم 24/7</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">مدة 60 يوم</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">سحب الأرباح يومياً</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-right mt-3">
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">ضمان استرداد رأس المال</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-gray-700">تقارير يومية</span>
              <CheckCircle size={16} className="text-green-500" />
            </div>
          </div>
        </div>

        {/* Country Packages */}
        {allPackages.map((country) => (
          <div key={country.country} className="mb-12">
            <div className="flex items-center justify-end gap-3 mb-2">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{country.country}</h2>
                <p className="text-gray-500 text-sm">{country.subtitle}</p>
              </div>
              <span className="text-4xl">{country.flag}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {country.packages.map((pkg, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-xl p-5 border-2 relative ${
                    pkg.popular ? 'border-green-500 shadow-lg shadow-green-100' : 'border-gray-200'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                      الأكثر طلباً 🔥
                    </span>
                  )}
                  <div className="text-right mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-gray-500 text-xs">الربح اليومي</span>
                        <div className="text-green-600 text-2xl font-bold">{pkg.dailyProfit}</div>
                        <span className="text-green-600 text-xs">يوم/{pkg.currency}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 text-xs">رأس المال</span>
                        <div className="text-gray-900 text-2xl font-bold">{pkg.capital}</div>
                        <span className="text-gray-500 text-xs">{pkg.currency}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right text-xs text-gray-500 space-y-1 mb-4">
                    <div className="flex items-center justify-end gap-1">
                      <span>خلال {pkg.duration} {pkg.currency} {pkg.totalReturn} 📈</span>
                    </div>
                    <div className="flex items-center justify-end gap-1">
                      <span>مدة الاستثمار {pkg.duration}</span>
                      <span>⏰</span>
                    </div>
                  </div>

                  <Link
                    to="/subscribe"
                    className={`block w-full py-2.5 rounded-lg font-bold text-center text-sm transition-colors ${
                      pkg.popular
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <ArrowLeft size={14} className="inline ml-1" />
                    اشترك الآن
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Help Section */}
        <div className="bg-white rounded-xl p-8 text-center border border-gray-200 mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-2">هل تحتاج مساعدة في الاختيار؟</h3>
          <p className="text-gray-500 text-sm mb-6">تواصل مع فريقنا للحصول على نصيحة مجانية</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://t.me/BAMBE11"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-bold transition-colors"
            >
              <MessageCircle size={18} />
              تواصل عبر تيليجرام
            </a>
            <a
              href="https://wa.me/971586514046"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold transition-colors"
            >
              <Phone size={18} />
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
