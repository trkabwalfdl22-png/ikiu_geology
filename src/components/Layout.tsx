import React, { useState } from 'react';
import {
  Instagram,
  Mail,
  Menu,
  Send,
  X,
  Youtube,
  Linkedin,
} from 'lucide-react';
import { SITE_INFO, type SectionRoute } from '../data/siteData';
import { resolveAssetUrl } from '../utils/assetUrl';

// نشان دانشگاه (جایگاه رسمی قابل جایگزینی با تصویر لوگوی دانشگاه)
export const UniversityCrest: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => {
  if (SITE_INFO.universityLogoUrl) {
    return (
      <img
        src={resolveAssetUrl(SITE_INFO.universityLogoUrl)}
        alt="لوگوی دانشگاه بین‌المللی امام خمینی (ره)"
        referrerPolicy="no-referrer"
        className={`${className} object-contain rounded-lg bg-white/95 p-1`}
      />
    );
  }
  return (
    <div
      className={`${className} rounded-xl bg-white/10 border border-[#C89B3C]/50 flex items-center justify-center shrink-0`}
      title="لوگوی دانشگاه بین‌المللی امام خمینی (ره)"
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M24 6L38 13V25C38 33.5 31.8 40.3 24 42C16.2 40.3 10 33.5 10 25V13L24 6Z" stroke="#C89B3C" strokeWidth="2" />
        <path d="M16 20H32M19 20V31M24 20V32M29 20V31M15 33H33" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="24" cy="14" r="2.2" fill="#C89B3C" />
      </svg>
    </div>
  );
};

// نشان انجمن علمی زمین‌شناسی (جایگاه رسمی قابل جایگزینی با تصویر لوگوی انجمن)
export const AssociationCrest: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => {
  if (SITE_INFO.associationLogoUrl) {
    return (
      <img
        src={resolveAssetUrl(SITE_INFO.associationLogoUrl)}
        alt="لوگوی انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)"
        referrerPolicy="no-referrer"
        className={`${className} object-contain rounded-xl bg-white p-1 border border-[#C89B3C]/70 shadow-sm shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${className} rounded-xl bg-white/10 border border-[#C89B3C]/50 flex items-center justify-center shrink-0`}
      title="لوگوی انجمن علمی زمین‌شناسی"
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="#C89B3C" strokeWidth="2" />
        <path d="M9 28C14 22 19 19 24 19C29 19 34 22 39 28" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M12 33C16.5 27.5 20.5 25.5 24 25.5C27.5 25.5 31.5 27.5 36 33" stroke="#93C5FD" strokeWidth="1.5" />
        <polygon points="24,9 27,19 24,17 21,19" fill="#C89B3C" />
      </svg>
    </div>
  );
};

interface SiteLayoutProps {
  currentRoute: SectionRoute;
  onNavigate: (route: SectionRoute) => void;
  children: React.ReactNode;
}

const HEADER_NAV_LINKS: Array<{ route: SectionRoute; label: string }> = [
  { route: 'home', label: 'صفحه اصلی' },
  { route: 'professors', label: 'اساتید گروه' },
  { route: 'members', label: 'اعضای انجمن' },
  { route: 'resources', label: 'منابع آموزشی' },
  { route: 'news', label: 'اخبار و اطلاعیه‌ها' },
  { route: 'trips', label: 'اردوهای علمی' },
  { route: 'contact', label: 'ارتباط با انجمن' },
];

export const SiteLayout: React.FC<SiteLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (route: SectionRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* هدر رسمی با ترکیب سرمه‌ای و آبی زمین‌شناسی و دو لوگو در طرفین عنوان */}
      <header className="bg-gradient-to-l from-[#0B1B36] via-[#102A54] to-[#1D4E89] text-white border-b-2 border-[#C89B3C]">
        {/* ردیف اول: لوگوی دانشگاه — عنوان رسمی و بزرگ — لوگوی انجمن */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            {/* لوگوی دانشگاه */}
            <button
              type="button"
              onClick={() => go('home')}
              className="flex items-center gap-2.5 text-right shrink-0 focus-visible:outline-2 focus-visible:outline-[#C89B3C] rounded-lg"
            >
              <UniversityCrest className="w-11 h-11 sm:w-14 sm:h-14" />
              <span className="hidden xl:block text-xs text-sky-100 leading-snug max-w-[140px]">
                {SITE_INFO.universityName}
              </span>
            </button>

            {/* عنوان رسمی مرکزی در هدر */}
            <button
              type="button"
              onClick={() => go('home')}
              className="flex-1 text-center px-2 focus-visible:outline-2 focus-visible:outline-[#C89B3C] rounded-lg"
            >
              <div className="text-sm sm:text-xl lg:text-2xl font-extrabold tracking-tight text-white leading-snug">
                {SITE_INFO.mainTitle}
              </div>
              <div className="hidden sm:block text-xs text-[#E8C56E] mt-1 font-medium">
                {SITE_INFO.tagline}
              </div>
            </button>

            {/* لوگوی انجمن + دکمه منوی موبایل */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => go('home')}
                className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#C89B3C] rounded-lg"
              >
                <span className="hidden xl:block text-xs text-sky-100 leading-snug text-left max-w-[120px]">
                  {SITE_INFO.associationName}
                </span>
                <AssociationCrest className="w-14 h-14 sm:w-16 sm:h-16" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="منوی سایت"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* نوار ناوبری دسکتاپ */}
        <div className="hidden lg:block bg-[#08152B]/65 border-t border-white/10">
          <nav
            className="max-w-[1440px] mx-auto px-6 lg:px-10 h-11 flex items-center justify-center gap-6 text-xs xl:text-sm font-medium text-slate-200"
            aria-label="ناوبری بخش‌های اصلی"
          >
            {HEADER_NAV_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => go(item.route)}
                  className={`whitespace-nowrap shrink-0 h-full px-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#C89B3C] border-[#C89B3C] font-semibold'
                      : 'border-transparent hover:text-white hover:border-sky-300/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* منوی بازشونده موبایل */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#08152B] border-t border-white/15 px-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {HEADER_NAV_LINKS.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => go(item.route)}
                  className={`text-right px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    currentRoute === item.route
                      ? 'bg-[#C89B3C] text-[#0B1B36] font-bold'
                      : 'text-slate-100 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* محتوای صفحه */}
      <main className="flex-1">{children}</main>

      {/* فوتر رسمی */}
      <footer className="bg-[#0B1B36] text-slate-200 border-t-2 border-[#C89B3C] mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="flex items-center gap-4 text-center md:text-right">
              <AssociationCrest className="w-16 h-16" />
              <div className="space-y-1">
                <div className="text-lg font-extrabold text-white">انجمن علمی زمین‌شناسی</div>
                <div className="text-sm text-[#E8C56E] font-medium">
                  دانشگاه بین‌المللی امام خمینی (ره) قزوین
                </div>
              </div>
            </div>

            {/* آیکون و لینک شبکه‌های اجتماعی انجمن */}
            <div className="flex flex-col items-center md:items-end gap-3">
              <div className="text-xs font-semibold text-slate-300">
                شبکه‌های اجتماعی و راه‌های ارتباطی انجمن
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_INFO.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تلگرام انجمن"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#1D4E89] text-white flex items-center justify-center transition-colors"
                >
                  <Send className="w-5 h-5" />
                </a>
                <a
                  href={SITE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اینستاگرام انجمن"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#1D4E89] text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={SITE_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="کانال ویدئویی انجمن"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#1D4E89] text-white flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="لینکدین انجمن"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#1D4E89] text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  aria-label="ارتباط با انجمن"
                  className="w-10 h-10 rounded-lg bg-[#C89B3C] text-[#0B1B36] hover:bg-[#d8ad4d] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs text-slate-400">
            <span>{SITE_INFO.tagline}</span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button type="button" onClick={() => go('professors')} className="hover:text-white">
                اساتید گروه
              </button>
              <button type="button" onClick={() => go('members')} className="hover:text-white">
                اعضای انجمن
              </button>
              <button type="button" onClick={() => go('news')} className="hover:text-white">
                اخبار و اطلاعیه‌ها
              </button>
              <button type="button" onClick={() => go('resources')} className="hover:text-white">
                منابع آموزشی
              </button>
              <button type="button" onClick={() => go('contact')} className="hover:text-white">
                ارتباط با انجمن
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
