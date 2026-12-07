import React, { useState } from 'react';
import { ArrowRight, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { MEDIA_DATA, NEWS_DATA, TRIPS_DATA, type SectionRoute } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { ResilientImage } from '../components/ResilientImage';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const NewsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = NEWS_DATA.find((n) => n.id === selectedId) || null;

  if (selected) {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-8">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به اخبار و اطلاعیه‌ها</span>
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

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 text-base text-slate-800 leading-loose">
          {selected.body}
        </div>
      </article>
    );
  }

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
        <SectionIconBadge iconKey="newspaper" tone="sky" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">اخبار و اطلاعیه‌ها</h1>
          <p className="text-sm sm:text-base text-slate-600">
            تازه‌ترین اطلاعیه‌های علمی، فراخوان‌ها و خبرهای انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {NEWS_DATA.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedId(item.id)}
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
                    {item.date}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#0B1B36] leading-snug">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-[#1D4E89]">
                مطالعه خبر ←
              </div>
            </div>
          </article>
        ))}
      </div>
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
