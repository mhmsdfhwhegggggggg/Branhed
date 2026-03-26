import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Wallet, Globe, Star, CheckCircle, MessageCircle, Phone, ArrowLeft } from 'lucide-react';

const marketIndices = [
  { name: 'DFM', value: '4,385.65', change: '1.21%', up: true, label: 'سوق دبي' },
  { name: 'ADX', value: '9,712.10', change: '0.91%', up: true, label: 'أبوظبي' },
  { name: 'TASI', value: '11,842.30', change: '1.26%', up: true, label: 'تداول' },
];

const statsData = [
  { value: '+15,800', label: 'مستثمر', sublabel: 'مستثمرين نشطين' },
  { value: '8+', label: 'سنوات', sublabel: 'خبرة' },
  { value: '99.8%', label: 'نسبة النجاح', sublabel: '' },
  { value: '60 يوم', label: 'مدة الاستثمار', sublabel: 'ضمان استرداد' },
];

const whyChooseUs = [
  { icon: <TrendingUp size={28} className="text-green-400" />, title: 'أرباح يومية مضمونة', desc: 'عوائد يومية ثابتة من ادارة محافظنا الخليجية' },
  { icon: <Shield size={28} className="text-blue-400" />, title: 'حماية 100% لرأس المال', desc: 'أموالك محمية بالكامل خلال فترة استثمارك دبي' },
  { icon: <Wallet size={28} className="text-green-400" />, title: 'سحب يومي فوري للأرباح', desc: 'أسرع طريقة لحصولك على أرباحك يومياً بلا تأخير' },
  { icon: <Globe size={28} className="text-blue-400" />, title: 'خدمة خليجية شاملة', desc: 'باقات للإمارات والكويت وقطر والسعودية' },
];

const stocksData = [
  { name: 'إعمار العقارية', code: 'EMAAR', price: '12.73', change: '1.57%', up: true, volume: '210M' },
  { name: 'بنك دبي الإسلامي', code: 'DIB', price: '7.65', change: '1.26%', up: false, volume: '156M' },
  { name: 'ديوا', code: 'DEWA', price: '2.75', change: '1.44%', up: true, volume: '92M' },
  { name: 'الإمارات دبي الوطني', code: 'ENBD', price: '30.00', change: '1.54%', up: true, volume: '305M' },
  { name: 'بنك أبوظبي الأول', code: 'FAB', price: '16.25', change: '1.10%', up: false, volume: '274M' },
  { name: 'أدنوك للتوزيع', code: 'ADNOC', price: '4.55', change: '2.04%', up: true, volume: '127M' },
  { name: 'عة آي آند', code: 'E&', price: '22.36', change: '1.26%', up: true, volume: '201M' },
  { name: 'الدار العقارية', code: 'ALDAR', price: '5.69', change: '2.51%', up: true, volume: '338M' },
];

const testimonials = [
  { name: 'محمد العمري', country: 'الإمارات', stars: 5, text: '"بدأت بمبلغ 5,000 درهم والآن أستلم 1,650 درهم يومياً"', flag: '🇦🇪' },
  { name: 'عبدالله الرشيد', country: 'السعودية', stars: 5, text: '"الفريق محترف، والأرباح تصل يومياً بدون تأخير. أنصح بها"', flag: '🇸🇦' },
  { name: 'فاطمة المنصور', country: 'الكويت', stars: 5, text: '"أرباح منتظمة والدعم ممتاز. تجربة رائعة جداً"', flag: '🇰🇼' },
];

const newsMessages = [
  {
    title: '🔔 لا تضيع الوقت💰💰 في الانتظار ✅💎والتفكير',
    content: `مالوقت بين يديك من يديك بقيد
واستثمر ما توفر تحت 🔥🔥🔥🔥🔥🔥
يبك اليوم لديك فالصمود للاستثمار به بينما تقدر ونتظر قد يأتي وقت قراراتك ولم يعد لديك المال للدخول معنا لو قد تضيع بك فرصه او يحدث لك أمر طارئ وتريد الكثير من المال وصاحبتك لابيقي. تنبيه الدبارات... ستندم كثيراً لأنك لم تحاول ان تستثمر ملفاتك بالشكل المطلوب

وكلما تقدمت معنا
ستحصل على أفضل
مما كان معك.

رسال للمختص لتقصي عليك تاتي
🔥🔥🔥🔥🔥🔥🔥

اذا كنت مدرك القيمة الوقت هلن تسمح للناس ان يقلبو اعذارك ومعقدات العروض التي بين يديك التي عرضت بنتظرها بقارع الحبر 🔵🔵🟢🔵💰💰💥💥🟢💎🔵🔵💰💰💎🔵💎💎🟢💎🔵🔵
↩️ http://t.me/BAMBE11`,
    time: '٣ رمضان ١٤٤٦ هـ'
  },
  {
    title: '⚠️تنبيه ⚡🔥💸💰⭐',
    content: `🔥 شباب المقاعد محدوده
والكتاب سريع لتحقيق الأرباح
يرجو عدم المقارنه فالنتائج ليس لصالحك بالتوفيق للجميع ⭐⭐⭐⭐⭐⭐⭐
↩️ http://t.me/BAMBE11`,
    time: '٣ رمضان ١٤٤٦ هـ'
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-12 text-center">
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg shadow-amber-500/20">
              📈
            </div>
          </div>
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 bg-green-900/50 text-green-400 px-4 py-1 rounded-full text-sm mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            متاح
          </div>

          {/* Title Marquee */}
          <div className="text-amber-400 text-sm mb-4 overflow-hidden">
            <div className="whitespace-nowrap">
              +، أسهم DIFC دبـــي SHARES +، المالي +،للاستثمار +، DUBAI +، أسهم DIFC دبـــي SHARES +، المالي +،للاستثمار +، DUBAI
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-white text-2xl md:text-3xl font-bold mb-2">
            (( شـــركة سوق دبـــي DFM للاستثـــمار))
          </h1>
          <p className="text-gray-400 text-sm mb-4">تعد من أفضل الشركات بـ الشرق الأوسط</p>

          {/* Daily Profits */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-green-400 font-bold">أرباح يوميه مضمونه</span>
            <span>🇦🇪 🇸🇦 🇰🇼 🇶🇦</span>
          </div>
          <p className="text-gray-400 text-sm mb-8">إستثمار خليجي وعربي</p>

          {/* Market Indices */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            {marketIndices.map((index) => (
              <div key={index.name} className="text-center">
                <div className="text-white text-lg md:text-xl font-bold">{index.value}</div>
                <div className={`text-sm ${index.up ? 'text-green-400' : 'text-red-400'}`}>
                  {index.up ? '▲' : '▼'} {index.change}
                </div>
                <div className="text-gray-500 text-xs">{index.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Text */}
          <p className="text-gray-400 text-sm mb-6">استثمر في أسواق الخليج واحصل على أرباح يومية مضمونة</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto mb-8">
            <Link
              to="/subscribe"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              ابدا الاستثمار 📈
            </Link>
            <Link
              to="/packages"
              className="bg-slate-700 hover:bg-slate-600 text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              الباقات
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto bg-slate-800/50 rounded-xl p-6">
            {statsData.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-white text-xl md:text-2xl font-bold">{stat.value}</div>
                <div className="text-amber-400 text-sm">{stat.label}</div>
                {stat.sublabel && <div className="text-gray-500 text-xs">{stat.sublabel}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-gray-400">
              <MessageCircle size={16} />
            </div>
            <h2 className="text-white text-xl font-bold flex items-center gap-2">
              آخر الأخبار والعروض
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            </h2>
          </div>

          {newsMessages.map((msg, i) => (
            <div key={i} className="bg-slate-800 rounded-xl p-6 mb-4 text-right border border-slate-700">
              <div className="flex items-start justify-end gap-2 mb-3">
                <h3 className="text-white font-bold text-lg">{msg.title}</h3>
                <span className="text-gray-500">🔒</span>
              </div>
              <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                {msg.content}
              </div>
              <div className="text-gray-500 text-xs mt-3 flex items-center justify-end gap-1">
                <span>👁 {msg.time}</span>
              </div>
            </div>
          ))}

          {/* Business Packages Preview */}
          <div className="bg-slate-800 rounded-xl p-6 mb-4 text-right border border-slate-700">
            <div className="flex items-start justify-end gap-2 mb-4">
              <h3 className="text-white font-bold text-lg">
                🏢 سنعرض لكم باقات فئات رجال الاعمال الممتازه في دوله الامارات 🇦🇪
              </h3>
              <span className="text-gray-500">🏢</span>
            </div>
            <div className="text-gray-300 text-sm leading-relaxed space-y-2">
              <p>🔵 عروض فئات رجال الاعمال في دوله الامارات</p>
              <p>تدفع رأس مال 5000 درهم 💵💵💵💵💵</p>
              <p>الارباح اليوميه 3000 درهم</p>
              <p className="text-amber-400">💵 تدفع رأس مال 10,000 درهم</p>
              <p>الارباح اليوميه 6000 درهم</p>
              <p className="text-amber-400">💵 تدفع رأس مال 20,000 درهم</p>
              <p>الارباح اليوميه 12,000 درهم 💵💵💵💵</p>
              <p className="text-amber-400">💵 تدفع رأس مال 30,000 درهم</p>
              <p>الارباح اليوميه 17,000 درهم 💵💵💵</p>
              <p className="text-amber-400">💵 تدفع رأس مال 40,000 درهم</p>
              <p>الارباح اليوميه 24,000 درهم</p>
              <p className="text-amber-400">💵 تدفع رأس مال 50,000 درهم</p>
              <p>الارباح اليوميه 30,000 درهم 💵💵💵💵</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stock Market Section */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Link to="/markets" className="text-blue-600 text-sm hover:underline">الأسواق ←</Link>
            <h2 className="text-gray-900 text-xl font-bold">سوق دبي المالي</h2>
          </div>

          {/* Market Tabs */}
          <div className="flex gap-2 justify-end mb-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1">
              🇦🇪 دبي وأبوظبي
            </button>
            <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm">تداول السعودية</button>
            <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm flex items-center gap-1">
              📊 الرسوم البيانية
            </button>
          </div>

          {/* DFM Index */}
          <div className="flex items-center justify-end gap-4 mb-4 text-sm">
            <span className="text-red-500">2 هابط ▼</span>
            <span className="text-green-500">6 صاعد ▲</span>
            <span className="font-bold text-gray-900">4,385.65 ● DFM</span>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="h-40 flex items-end justify-between gap-1 px-4">
              {[40, 35, 45, 50, 42, 55, 60, 48, 65, 70, 62, 75, 80, 72, 85, 78, 90, 85, 95, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-green-500 to-green-300 rounded-t opacity-80"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Stocks Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b text-right">
                  <th className="py-2 px-2 text-left">الحجم</th>
                  <th className="py-2 px-2 text-left">التغير%</th>
                  <th className="py-2 px-2 text-left">السعر</th>
                  <th className="py-2 px-2 text-right">الشركة</th>
                </tr>
              </thead>
              <tbody>
                {stocksData.map((stock, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 text-left text-gray-500">{stock.volume}</td>
                    <td className="py-3 px-2 text-left">
                      <span className={stock.up ? 'text-green-500' : 'text-red-500'}>
                        {stock.up ? '▲' : '▼'} {stock.change}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-left">
                      <span className={`font-bold ${stock.up ? 'text-green-600' : 'text-red-600'}`}>
                        {stock.price}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="font-medium text-gray-900">{stock.name}</div>
                      <div className="text-xs text-gray-400">{stock.code}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
            <span>DFM / ADX + سوق دبي وأبوظبي</span>
            <span>تحديث كل 18 ثانية</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-gray-900 text-2xl font-bold text-right mb-8">لماذا تختار أسهم دبي؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 text-right border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-end gap-3">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Packages Preview */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-gray-900 text-2xl font-bold text-right mb-8">الباقات الاستثمارية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* UAE Package */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-end gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">الإمارات</h3>
                </div>
                <span className="text-3xl">🇦🇪</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-right">
                <div>
                  <span className="text-gray-500 text-sm">الربح اليومي</span>
                  <div className="text-green-600 text-2xl font-bold">AED 1,650</div>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">رأس المال</span>
                  <div className="text-gray-900 text-lg font-bold">AED 5,000</div>
                </div>
              </div>
              <Link
                to="/subscribe"
                className="block w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold text-center transition-colors"
              >
                اشترك الآن ←
              </Link>
            </div>

            {/* Kuwait Package */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-end gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">الكويت</h3>
                </div>
                <span className="text-3xl">🇰🇼</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-right">
                <div>
                  <span className="text-gray-500 text-sm">الربح اليومي</span>
                  <div className="text-green-600 text-2xl font-bold">KWD 210</div>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">رأس المال</span>
                  <div className="text-gray-900 text-lg font-bold">KWD 575</div>
                </div>
              </div>
              <Link
                to="/subscribe"
                className="block w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold text-center transition-colors"
              >
                اشترك الآن ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 px-4 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="border-b border-slate-800 py-6 text-right">
              <div className="flex items-center justify-end gap-1 mb-2">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <div className="flex items-center justify-end gap-3">
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <span className="text-gray-400 text-sm">{t.country}</span>
                </div>
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-xl">
                  {t.flag}
                </div>
              </div>
              <p className="text-gray-300 text-sm mt-2">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-950 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-900/50 text-green-400 px-4 py-1 rounded-full text-sm mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            انضم الآن
          </div>
          <h2 className="text-white text-3xl font-bold mb-4">انضم إلى +15,800 مستثمر</h2>
          <p className="text-gray-400 text-sm mb-6">أرباح يومية مضمونة من أسواق الخليج — مدة 60 يوماً</p>
          
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8 text-sm text-gray-300">
            <div className="flex items-center justify-end gap-2">
              <span>أرباح يومية مضمونة</span>
              <CheckCircle size={16} className="text-green-400" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span>سحب فوري للأرباح</span>
              <CheckCircle size={16} className="text-green-400" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span>ضمان رأس المال 100%</span>
              <CheckCircle size={16} className="text-green-400" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span>دعم على مدار الساعة</span>
              <CheckCircle size={16} className="text-green-400" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/subscribe"
              className="bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} />
              اشترك الآن
            </Link>
            <Link
              to="/contact"
              className="bg-slate-700 hover:bg-slate-600 text-white py-3 px-8 rounded-lg font-medium transition-colors"
            >
              تواصل معنا
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-400">
            <a href="tel:+971586514046" className="flex items-center gap-1 hover:text-white">
              <Phone size={14} />
              971586514046+
            </a>
            <a href="https://t.me/BAMBE11" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white">
              <MessageCircle size={14} />
              BAMBE11@
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
