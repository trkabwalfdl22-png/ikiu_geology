import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MapPin,
  Sparkles,
  Award,
  X,
  Printer,
  Share2,
} from 'lucide-react';
import { MEDIA_DATA, NEWS_DATA, TRIPS_DATA, type SectionRoute, SITE_INFO } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { ResilientImage } from '../components/ResilientImage';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const NewsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<number | null>(1); // پیش‌فرض روی خبر روز دانشجو (id: 1 یا جدیدترین)
  const [showStudentDayPosterModal, setShowStudentDayPosterModal] = useState(false);

  const selected = NEWS_DATA.find((n) => n.id === selectedId) || null;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-10">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
      >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به صفحه اصلی</span>
      </button>

      {/* بنر ویژه روز دانشجو ۱۴۰۵ */}
      <div className="bg-gradient-to-l from-[#0B1B36] via-[#102A54] to-[#1D4E89] text-white rounded-3xl p-6 sm:p-10 border-2 border-[#C89B3C] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-5/12 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#C89B3C] shadow-2xl bg-white/5">
            <img
              src="/assets/aistudio/1796682932123_b599e3ef.jpg"
              alt="ابوالفضل ترک - دبیر انجمن علمی زمین‌شناسی"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="w-full lg:w-7/12 space-y-5 text-right">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C89B3C] text-[#0B1B36] text-xs font-black shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span>۱۶ آذر ۱۴۰۵ · روز دانشجو مبارک باد</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              ۱۶ آذر، روز دانشجو گرامی باد
            </h1>

            <div className="space-y-3 text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
              <p>
                دانشجو بودن، یعنی جست‌وجوی حقیقت، شجاعت پرسیدن، تلاش برای دانستن و امید به ساختن آینده‌ای روشن‌تر.
              </p>
              <p>
                روز دانشجو فرصتی است برای پاسداشت اندیشه‌های پویا، تلاش‌های بی‌وقفه و آرمان‌های بلند جوانانی که با علم، آگاهی و اراده، مسیر پیشرفت جامعه را هموار می‌کنند.
              </p>
              <p className="text-[#E8C56E] font-bold">
                این روز ارزشمند را به تمامی دانشجویان پرتلاش، به‌ویژه دانشجویان رشته زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)، تبریک عرض می‌کنم.
              </p>
              <p>
                امیدوارم در مسیر علم‌آموزی، پژوهش و تحقق آرزوهایتان همواره سربلند و موفق باشید.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-extrabold text-white">ابوالفضل ترک</div>
                <div className="text-xs text-[#E8C56E]">دبیر انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)</div>
              </div>

              <button
                type="button"
                onClick={() => setShowStudentDayPosterModal(true)}
                className="px-6 py-3 rounded-xl bg-[#C89B3C] text-[#0B1B36] font-extrabold text-sm hover:bg-[#d8ad4d] shadow-lg transition-all inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>مشاهده و دریافت پوستر رسمی روز دانشجو</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-4 max-w-3xl pt-6">
        <SectionIconBadge iconKey="newspaper" tone="sky" size="lg" />
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">اخبار و اطلاعیه‌ها</h2>
          <p className="text-sm sm:text-base text-slate-600">
            تازه‌ترین اطلاعیه‌های علمی، فراخوان‌ها و خبرهای انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {NEWS_DATA.map((item) => (
          <article
            key={item.id}
            onClick={() => {
              if (item.id === 1) {
                setShowStudentDayPosterModal(true);
              } else {
                setSelectedId(item.id);
              }
            }}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:border-[#1D4E89]/50 transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
              <ResilientImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#1D4E89]">{item.type}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.id === 1 ? '۱۴۰۵/۰۹/۱۶' : item.date}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B1B36] leading-snug">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-[#1D4E89]">
                مطالعه خبر / پوستر روز دانشجو ←
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* مدال نمایشگر پوستر رسمی و حرفه‌ای روز دانشجو */}
      {showStudentDayPosterModal && (
        <div
          className="fixed inset-0 z-50 bg-[#081429]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowStudentDayPosterModal(false)}
        >
          <div
            className="bg-gradient-to-b from-[#0B1B36] via-[#102A54] to-[#0B1B36] rounded-3xl border-2 border-[#C89B3C] max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl text-white p-6 sm:p-10 space-y-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* دکمه بستن */}
            <button
              type="button"
              onClick={() => setShowStudentDayPosterModal(false)}
              aria-label="بستن"
              className="absolute top-6 left-6 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* هدر پوستر */}
            <div className="text-center space-y-3 pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C89B3C] text-[#0B1B36] text-xs font-black shadow-md">
                <Sparkles className="w-4 h-4" />
                <span>۱۴۰۵/۰۹/۱۶ · اطلاعیه رسمی و پوستر دانشگاهی</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight headline-balance">
                ۱۶ آذر، روز دانشجو گرامی باد
              </h2>
              <div className="w-24 h-1 bg-[#C89B3C] mx-auto rounded-full" />
            </div>

            {/* محتوای پوستر: تصویر اصلی دبیر و متن تبریک */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-64 sm:w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#C89B3C] shadow-2xl bg-white">
                  <img
                    src="/assets/aistudio/1796682932123_b599e3ef.jpg"
                    alt="ابوالفضل ترک - دبیر انجمن علمی زمین‌شناسی"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4 text-right">
                <div className="space-y-3 text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                  <p>
                    دانشجو بودن، یعنی جست‌وجوی حقیقت، شجاعت پرسیدن، تلاش برای دانستن و امید به ساختن آینده‌ای روشن‌تر.
                  </p>
                  <p>
                    روز دانشجو فرصتی است برای پاسداشت اندیشه‌های پویا، تلاش‌های بی‌وقفه و آرمان‌های بلند جوانانی که با علم، آگاهی و اراده، مسیر پیشرفت جامعه را هموار می‌کنند.
                  </p>
                  <p className="text-[#E8C56E] font-bold">
                    این روز ارزشمند را به تمامی دانشجویان پرتلاش، به‌ویژه دانشجویان رشته زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)، تبریک عرض می‌کنم.
                  </p>
                  <p>
                    امیدوارم در مسیر علم‌آموزی، پژوهش و تحقق آرزوهایتان همواره سربلند و موفق باشید.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15 flex flex-col space-y-1">
                  <div className="text-base font-black text-white">ابوالفضل ترک</div>
                  <div className="text-xs text-[#E8C56E] font-semibold">دبیر انجمن علمی زمین‌شناسی</div>
                  <div className="text-xs text-slate-300">دانشگاه بین‌المللی امام خمینی (ره)</div>
                  <div className="text-[11px] text-[#C89B3C] pt-1 font-mono">تاریخ انتشار: ۱۴۰۵/۰۹/۱۶</div>
                </div>
              </div>
            </div>

            {/* دکمه‌های اقدام پایین مدال */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <span className="text-xs text-slate-400">
                طراحی‌شده متناسب با استاندارد رسمی دانشگاهی و شبکه‌های اجتماعی
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>چاپ / ذخیره PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowStudentDayPosterModal(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#C89B3C] text-[#0B1B36] font-black text-xs hover:bg-[#d8ad4d] transition-colors"
                >
                  بستن پوستر
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نمایش جزئیات سایر اخبار در صورت انتخاب */}
      {selected && selected.id !== 1 && (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-8 bg-white rounded-3xl border border-slate-200 shadow-sm mt-12">
          <button
            type="button"
            onClick={() => setSelectedId(1)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به فهرست اخبار</span>
          </button>

          <header className="space-y-3 pb-6 border-b border-slate-200">
            <div className="text-xs text-slate-500">
              <span className="font-semibold text-[#1D4E89]">{selected.type}</span>
              <span className="mx-2">·</span>
              <span className="tabular-nums">{selected.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36] leading-snug">
              {selected.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">{selected.summary}</p>
          </header>

          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200">
            <ResilientImage src={selected.imageUrl} alt={selected.title} className="w-full h-full object-cover" />
          </div>

          <div className="text-base text-slate-800 leading-loose whitespace-pre-line">
            {selected.body}
          </div>
        </article>
      )}
    </div>
  );
};

export const TripsPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-10">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
      >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به صفحه اصلی</span>
      </button>

      <div className="flex items-start gap-4 max-w-3xl">
        <SectionIconBadge iconKey="mountain" tone="teal" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            اردوها و بازدیدهای علمی
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            برنامه‌های صحرایی و آزمایشگاهی انجمن علمی زمین‌شناسی در گستره استان قزوین، الموت، طارم و رشته‌کوه البرز.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TRIPS_DATA.map((trip) => (
          <article
            key={trip.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
              <ResilientImage src={trip.imageUrl} alt={trip.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#0F766E]">{trip.date}</div>
                <h2 className="text-lg font-bold text-[#0B1B36] leading-snug">{trip.title}</h2>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                  <span>{trip.location}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pt-1">{trip.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                {trip.highlights}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const MediaPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-10">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
      >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به صفحه اصلی</span>
      </button>

      <div className="flex items-start gap-4 max-w-3xl">
        <SectionIconBadge iconKey="podcast" tone="gold" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            رسانه و پادکست انجمن
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            پادکست علمی «صدای زمین»، مجموعه تصویری «ژئونگار» و ویدئوهای آموزشی آزمایشگاه علوم زمین.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MEDIA_DATA.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
              <ResilientImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#A67C23]">{item.format}</span>
                  <span>·</span>
                  <span>{item.duration}</span>
                </div>
                <h2 className="text-lg font-bold text-[#0B1B36] leading-snug">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs">
                {item.mediaUrl ? (
                  <a
                    href={item.mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1D4E89] hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>پخش رسانه</span>
                  </a>
                ) : (
                  <span className="text-slate-500">لینک فایل صوتی یا ویدئویی در فایل داده قابل درج است</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
