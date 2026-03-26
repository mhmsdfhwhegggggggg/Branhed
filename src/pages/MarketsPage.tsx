import { Link } from 'react-router-dom';
import { TrendingUp, ArrowLeft } from 'lucide-react';

const marketIndices = [
  { name: 'DFM', value: '4,385.65', change: '5.21%', up: true, label: 'سوق دبي', volume: '83.4k' },
  { name: 'ADX', value: '9,712.10', change: '0.91%', up: true, label: 'أبوظبي', volume: '87.5k+' },
  { name: 'TASI', value: '11,842.30', change: '1.26%', up: true, label: 'تداول', volume: '146.2k+' },
  { name: 'KSE', value: '7,656.20', change: '1.50%', up: true, label: 'الكويت', volume: '113.8k+' },
  { name: 'DSE', value: '10,234.40', change: '0.64%', up: true, label: 'قطر', volume: '44.3k+' },
  { name: 'MSM', value: '4,123.70', change: '0.70%', up: true, label: 'مسقط', volume: '26.3k+' },
];

const stocksData = [
  { name: 'إعمار العقارية', code: 'EMAAR', price: '12.75', change: '1.55%', up: true, volume: '210M' },
  { name: 'بنك دبي الإسلامي', code: 'DIB', price: '7.65', change: '1.25%', up: false, volume: '156M' },
  { name: 'ديوا', code: 'DEWA', price: '2.75', change: '1.44%', up: true, volume: '92M' },
  { name: 'الإمارات دبي الوطني', code: 'ENBD', price: '30.00', change: '1.54%', up: true, volume: '305M' },
  { name: 'بنك أبوظبي الأول', code: 'FAB', price: '16.22', change: '1.09%', up: false, volume: '274M' },
  { name: 'أدنوك للتوزيع', code: 'ADNOC', price: '4.56', change: '2.01%', up: true, volume: '127M' },
  { name: 'عة آي آند', code: 'E&', price: '22.40', change: '1.27%', up: true, volume: '201M' },
  { name: 'الدار العقارية', code: 'ALDAR', price: '5.68', change: '2.51%', up: true, volume: '338M' },
];

export default function MarketsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-8 px-4 border-b">
        <div className="max-w-5xl mx-auto text-right">
          <div className="flex items-center justify-end gap-2 mb-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-green-600 text-sm">بث مباشر</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">شاشات تداول الأسهم</h1>
          <p className="text-gray-500 mb-4">سوق دبي المالي هو وجهتك الأولى للاستثمار</p>
          <Link
            to="/subscribe"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
          >
            استثمر الآن
          </Link>
        </div>
      </section>

      {/* Market Indices Cards */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {marketIndices.map((idx) => (
              <div key={idx.name} className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm">
                <div className="text-xs text-gray-400 mb-1">{idx.label}</div>
                <div className="font-bold text-gray-900">{idx.name}</div>
                <div className="text-lg font-bold text-gray-900">{idx.value}</div>
                <div className={`text-sm font-medium ${idx.up ? 'text-green-500' : 'text-red-500'}`}>
                  {idx.up ? '▲' : '▼'} {idx.change}
                </div>
                <div className="text-xs text-gray-400">{idx.volume}</div>
              </div>
            ))}
          </div>

          {/* Index Summary Bar */}
          <div className="flex flex-wrap gap-4 justify-center bg-white rounded-xl p-3 mb-8 border">
            {marketIndices.map((idx) => (
              <span key={idx.name} className="text-xs flex items-center gap-1">
                <span className={idx.up ? 'text-green-500' : 'text-red-500'}>{idx.change}</span>
                <span className="font-medium">{idx.value}</span>
                <span className="text-gray-500">{idx.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Screen */}
      <section className="py-4 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-2 justify-end mb-6">
            <button className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-1">
              🇦🇪 دبي وأبوظبي
            </button>
            <button className="bg-gray-100 text-gray-600 px-5 py-2 rounded-lg text-sm hover:bg-gray-200">تداول السعودية</button>
            <button className="bg-gray-100 text-gray-600 px-5 py-2 rounded-lg text-sm hover:bg-gray-200 flex items-center gap-1">
              📊 الرسوم البيانية
            </button>
          </div>

          <div className="text-right mb-2">
            <h2 className="text-xl font-bold text-gray-900 flex items-center justify-end gap-2">
              شاشات تداول الأسهم
              <TrendingUp size={20} className="text-green-500" />
            </h2>
            <p className="text-gray-500 text-sm">سوق دبي المالي وبورصة أبوظبي — DFM / ADX</p>
          </div>

          {/* Subtitle tabs */}
          <div className="flex gap-2 justify-end mb-4">
            <button className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium">دبي وأبوظبي</button>
            <button className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-lg text-sm">تداول السعودية</button>
          </div>

          {/* DFM Index Info */}
          <div className="flex items-center justify-end gap-4 mb-4 text-sm bg-white p-3 rounded-xl border">
            <span className="text-red-500 font-medium">2 هابط ▼</span>
            <span className="text-green-500 font-medium">6 صاعد ▲</span>
            <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs">[0.07%-]12.53</span>
            <span className="font-bold text-gray-900">● DFM &nbsp; 4,385.65</span>
          </div>

          {/* Stocks Table */}
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr className="text-gray-500 border-b text-right">
                  <th className="py-3 px-4 text-left font-medium">الحجم</th>
                  <th className="py-3 px-4 text-left font-medium">التغير%</th>
                  <th className="py-3 px-4 text-left font-medium">السعر</th>
                  <th className="py-3 px-4 text-right font-medium">الشركة</th>
                </tr>
              </thead>
              <tbody>
                {stocksData.map((stock, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-left text-gray-500">{stock.volume}</td>
                    <td className="py-3 px-4 text-left">
                      <span className={`font-medium ${stock.up ? 'text-green-500' : 'text-red-500'}`}>
                        {stock.up ? '▲' : '▼'} {stock.change}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-left">
                      <span className={`font-bold text-lg ${stock.up ? 'text-green-600' : 'text-red-600'}`}>
                        {stock.price}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="font-bold text-gray-900">{stock.name}</div>
                      <div className="text-xs text-gray-400">{stock.code}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between px-4 py-3 text-xs text-gray-400 bg-gray-50">
              <span>DFM / ADX + سوق دبي وأبوظبي</span>
              <span>تحديث كل 18 ثانية</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 px-4 mt-8 bg-gradient-to-r from-slate-900 to-slate-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white text-2xl font-bold mb-3">استثمر في أسواق الخليج مع DIFC</h2>
          <p className="text-gray-400 text-sm mb-6">احصل على عوائد يومية مضمونة من أداء أسواق الأسهم الخليجية</p>
          <Link
            to="/subscribe"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-colors"
          >
            <ArrowLeft size={18} />
            ابدأ الاستثمار الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
