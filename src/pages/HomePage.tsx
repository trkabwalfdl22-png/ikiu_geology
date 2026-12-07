import React from 'react';
import { ArrowLeft, GraduationCap, MapPin, Mountain, Users } from 'lucide-react';
import {
  ADVISOR_DATA,
  HOME_SECTIONS,
  MEMBERS_DATA,
  NEWS_DATA,
  PROFESSORS_DATA,
  SITE_INFO,
  TRIPS_DATA,
  type SectionRoute,
} from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { ResilientImage } from '../components/ResilientImage';
import { AdvisorCard, MemberCard } from '../components/MemberCards';
import { HomeNewsPortal } from '../components/HomeNewsPortal';
import { ProfessorCard } from '../components/ProfessorCard';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomePageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 pb-8">
      {/* ۱. بخش اصلی بالای صفحه با عنوان بزرگ، خوانا و متمرکز */}
      <section className="relative bg-[#0B1B36] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={resolveAssetUrl('/src/assets/images/hero_alborz_geology_1796667280894.jpg')}
            alt="چشم‌انداز زمین‌شناسی البرز"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B36]/85 via-[#0B1B36]/75 to-[#102A54]/95" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 text-center space-y-6">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight headline-balance">
            {SITE_INFO.mainTitle}
          </h1>

          <p className="text-lg sm:text-2xl font-semibold text-[#E8C56E] headline-balance">
            {SITE_INFO.tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {SITE_INFO.heroSummary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#news-showcase"
              className="px-6 py-3 rounded-lg bg-[#C89B3C] text-[#0B1B36] font-bold text-sm hover:bg-[#d8ad4d] transition-colors whitespace-nowrap"
            >
              اخبار و اطلاعیه‌ها
            </a>
            <a
              href="#sections-grid"
              className="px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
            >
              مشاهده بخش‌های سایت
            </a>
          </div>
        </div>
      </section>

      {/* ۲. بخش اخبار و اطلاعیه‌ها به صورت تایمری و تعاملی (به سبک پرتال‌های خبری) */}
      <HomeNewsPortal items={NEWS_DATA} onOpenArchive={() => onNavigate('news')} />

      {/* ۳. شبکه ۹ کارت بزرگ و متوازن بخش‌های اصلی سایت */}
      <section id="sections-grid" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            بخش‌های علمی، آموزشی و اطلاع‌رسانی
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            برای ورود به صفحه اختصاصی هر بخش، روی کارت مربوطه کلیک کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOME_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group text-right bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-[#1D4E89]/50 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <SectionIconBadge iconKey={item.iconKey} tone={item.tone} size="lg" />
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#0B1B36] group-hover:text-[#1D4E89] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1D4E89]">
                <span>مشاهده بخش</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ۴. پیش‌نمایش بخش معرفی اساتید گروه زمین‌شناسی (بالای بخش اعضای انجمن علمی) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B36]">
                معرفی اساتید گروه زمین‌شناسی
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                اعضای محترم هیئت علمی، مرتبه علمی، سوابق تحصیلی و اطلاعات تماس
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('professors')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
          >
            <span>صفحه کامل اساتید</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {PROFESSORS_DATA.filter((p) => Boolean(p.photoUrl)).map((prof) => (
            <div
              key={prof.id}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
            >
              <div className="w-full flex flex-col">
                <ProfessorCard professor={prof} onClick={() => onNavigate('professors')} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ۵. پیش‌نمایش بخش معرفی اعضای انجمن علمی (زیر بخش اساتید) */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#1D4E89] text-white flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B36]">اعضای انجمن علمی</h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  معرفی استاد مشاور و اعضای شورای مرکزی انجمن در دوره ۱۴۰۵–۱۴۰۶
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('members')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
            >
              <span>مشاهده همه اعضا</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* کارت ویژه استاد مشاور انجمن بالاتر از دبیر و اعضای شورای مرکزی */}
          <AdvisorCard advisor={ADVISOR_DATA} onClick={() => onNavigate('members')} />

          <div className="flex flex-wrap justify-center gap-6">
            {MEMBERS_DATA.filter((m) => Boolean(m.photoUrl)).map((member) => (
              <div
                key={member.id}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
              >
                <div className="w-full flex flex-col">
                  <MemberCard
                    member={member}
                    onClick={() => onNavigate('members')}
                    compact
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ۶. اردوی علمی شاخص */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div
          onClick={() => onNavigate('trips')}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer hover:border-[#1D4E89]/40 transition-colors grid grid-cols-1 lg:grid-cols-12 shadow-sm"
        >
          <div className="lg:col-span-6 aspect-[16/9] lg:aspect-auto lg:min-h-[280px] overflow-hidden border-b lg:border-b-0 lg:border-l border-slate-200">
            <ResilientImage
              src={TRIPS_DATA[0].imageUrl}
              alt={TRIPS_DATA[0].title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0F766E]">
                <Mountain className="w-4 h-4" />
                اردوهای علمی صحرایی
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                {TRIPS_DATA[0].location}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1B36] leading-snug">
              {TRIPS_DATA[0].title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{TRIPS_DATA[0].summary}</p>
            <div className="pt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4E89]">
              <span>مشاهده برنامه اردوهای علمی</span>
              <ArrowLeft className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
