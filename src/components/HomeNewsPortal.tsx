import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Pause,
  Play,
  X,
} from 'lucide-react';
import type { NewsItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HomeNewsPortalProps {
  items: NewsItem[];
  onOpenArchive: () => void;
}

const SLIDE_DURATION_MS = 6000;
const TICK_MS = 100;

export const HomeNewsPortal: React.FC<HomeNewsPortalProps> = ({ items, onOpenArchive }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (total <= 1 || isPaused || isHovering || selectedNews) return;

    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + TICK_MS >= SLIDE_DURATION_MS) {
          setActiveIndex((idx) => (idx + 1) % total);
          return 0;
        }
        return prev + TICK_MS;
      });
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [total, isPaused, isHovering, selectedNews]);

  useEffect(() => {
    if (!selectedNews) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNews(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNews]);

  if (!activeItem) return null;

  const progressPct = Math.min(100, Math.round((elapsedMs / SLIDE_DURATION_MS) * 100));

  const goToSlide = (idx: number) => {
    setActiveIndex(((idx % total) + total) % total);
    setElapsedMs(0);
  };

  const openDetails = (item: NewsItem, index: number) => {
    setActiveIndex(index);
    setElapsedMs(0);
    setSelectedNews(item);
  };

  return (
    <section
      id="news-showcase"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* عنوان بخش خبری */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0B1B36] text-[#E8C56E] flex items-center justify-center shrink-0">
            <Newspaper className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B36]">
              اخبار و اطلاعیه‌های انجمن
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              پخش خودکار زمان‌بندی‌شده تازه‌ترین خبرها — برای مشاهده متن کامل روی هر اطلاعیه کلیک کنید
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenArchive}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
        >
          <span>آرشیو کامل اخبار</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* باکس پرتال خبری */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* نوار سرخط خبری + کنترل‌های تایمر و جابه‌جایی */}
        <div className="bg-[#0B1B36] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#C89B3C] text-[#0B1B36] text-xs font-extrabold shrink-0">
              <span
                className={`w-2 h-2 rounded-full bg-[#0B1B36] ${
                  isPaused || isHovering || selectedNews ? 'opacity-50' : 'animate-pulse'
                }`}
              />
              خبر برگزیده
            </span>
            <button
              type="button"
              onClick={() => openDetails(activeItem, activeIndex)}
              className="text-xs sm:text-sm font-medium text-slate-100 hover:text-[#E8C56E] truncate text-right transition-colors"
            >
              {activeItem.title}
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-300 tabular-nums px-1.5">
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'شروع پخش خودکار' : 'توقف موقت پخش خودکار'}
              title={isPaused ? 'شروع پخش خودکار' : 'توقف موقت'}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              {isPaused ? <Play className="w-4 h-4 text-[#E8C56E]" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="خبر قبلی"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="خبر بعدی"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* نوار پیشرفت تایمر به سبک پرتال‌های خبری */}
        <div className="h-1 w-full bg-slate-200 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-l from-[#C89B3C] to-[#1D4E89] transition-[width] duration-100 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* بدنه دو ستونه: تصویر شاخص + ستون تیتر اخبار */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ستون اصلی: خبر فعال در تایمر */}
          <div
            onClick={() => openDetails(activeItem, activeIndex)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openDetails(activeItem, activeIndex);
              }
            }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[390px] overflow-hidden cursor-pointer group border-b lg:border-b-0 lg:border-l border-slate-200"
          >
            <ResilientImage
              src={activeItem.imageUrl}
              alt={activeItem.title}
              className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081429] via-[#0B1B36]/65 to-[#0B1B36]/15" />

            <div className="relative z-10 h-full min-h-[320px] sm:min-h-[390px] p-6 sm:p-8 flex flex-col justify-between">
              {/* نشانگرهای شماره اسلاید در بالای تصویر */}
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-md bg-[#C89B3C] text-[#0B1B36] text-xs font-extrabold shadow-sm">
                  {activeItem.type}
                </span>

                <div
                  className="flex items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`نمایش خبر ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-[#E8C56E]'
                          : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* تیتر، خلاصه و دکمه مطالعه کامل */}
              <div className="space-y-3 pt-10">
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-200 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#E8C56E]" />
                  <span>{activeItem.date}</span>
                </div>

                <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug group-hover:text-[#E8C56E] transition-colors">
                  {activeItem.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2 max-w-2xl">
                  {activeItem.summary}
                </p>

                <div className="pt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E8C56E]">
                  <span>مشاهده اطلاعات کامل اطلاعیه</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </div>
              </div>
            </div>
          </div>

          {/* ستون کناری: فهرست تیتر اخبار و اطلاعیه‌ها */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-slate-200 bg-[#F8FAFC]">
            <div className="px-5 py-3.5 bg-white flex items-center justify-between">
              <span className="text-xs sm:text-sm font-extrabold text-[#0B1B36]">
                فهرست تازه‌ترین اطلاعیه‌ها
              </span>
              <span className="text-xs text-slate-500">برای مطالعه کلیک کنید</span>
            </div>

            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openDetails(item, idx)}
                  className={`text-right p-4 sm:p-5 flex items-start gap-3.5 transition-colors flex-1 ${
                    isActive
                      ? 'bg-white border-r-4 border-[#C89B3C]'
                      : 'hover:bg-white/80 border-r-4 border-transparent'
                  }`}
                >
                  <div className="w-20 h-16 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span
                        className={`font-bold ${
                          isActive ? 'text-[#A67C23]' : 'text-[#1D4E89]'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>
                    <h4
                      className={`text-xs sm:text-sm font-bold leading-snug line-clamp-2 ${
                        isActive ? 'text-[#0B1B36]' : 'text-slate-700'
                      }`}
                    >
                      {item.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* پنجره نمایش اطلاعات کامل اطلاعیه هنگام کلیک */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-[#081429]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setSelectedNews(null)}
        >
          <article
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded bg-[#0B1B36] text-[#E8C56E] font-bold">
                  {selectedNews.type}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedNews.date}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="بستن"
                className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] overflow-hidden border-b border-slate-200">
              <ResilientImage
                src={selectedNews.imageUrl}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <h3
                id="news-modal-title"
                className="text-xl sm:text-2xl font-extrabold text-[#0B1B36] leading-snug"
              >
                {selectedNews.title}
              </h3>

              <p className="text-sm font-medium text-[#1D4E89] bg-[#F0F6FC] border-r-4 border-[#1D4E89] p-4 rounded-l-lg leading-relaxed">
                {selectedNews.summary}
              </p>

              <div className="text-sm sm:text-base text-slate-700 leading-loose whitespace-pre-line">
                {selectedNews.body}
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNews(null);
                    onOpenArchive();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D4E89] hover:text-[#0B1B36]"
                >
                  <span>مشاهده همه اخبار و اطلاعیه‌ها</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="px-4 py-2 rounded-lg bg-[#0B1B36] text-white text-xs font-semibold hover:bg-[#102A54] transition-colors"
                >
                  بستن پنجره
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
