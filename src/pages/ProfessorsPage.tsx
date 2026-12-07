import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  GraduationCap,
  Mail,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import { PROFESSORS_DATA, type ProfessorProfile, type SectionRoute } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { ResilientImage } from '../components/ResilientImage';
import { ProfessorCard } from '../components/ProfessorCard';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const ProfessorsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ProfessorProfile | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return PROFESSORS_DATA;
    return PROFESSORS_DATA.filter((p) => {
      const eduText = (p.education ?? [])
        .map((e) => `${e.degree} ${e.university} ${e.field}`)
        .join(' ')
        .toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.rank.toLowerCase().includes(q) ||
        p.faculty.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        eduText.includes(q)
      );
    });
  }, [search]);

  if (selected) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-8">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به فهرست اساتید گروه زمین‌شناسی</span>
        </button>

        {/* پروفایل رسمی و دانشگاهی استاد: تصویر پرسنلی در قسمت بالایی، نام برجسته با نشان سمت علمی، تحصیلات و اطلاعات تماس */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          {/* بخش بالایی پروفایل: تصویر پرسنلی استاد */}
          <div className="py-8 px-6 bg-gradient-to-b from-[#0B1B36] via-[#102A54] to-[#1D4E89] flex flex-col items-center justify-center border-b-2 border-[#C89B3C]">
            <div className="w-44 sm:w-48 aspect-[4/5] rounded-2xl bg-white p-2 ring-2 ring-[#E8C56E] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
              <div className="w-full h-full rounded-xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src={selected.photoUrl}
                  alt={selected.name}
                  variant="portrait"
                  fallbackLabel="جایگاه تصویر استاد"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {/* نام استاد با فونت برجسته + نشان سمت علمی در کنار نام */}
            <header className="space-y-3 pb-6 border-b border-slate-200 text-center sm:text-right">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B36] leading-snug">
                  {selected.name}
                </h1>
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#C89B3C]/20 border border-[#C89B3C]/70 text-[#8A6111] text-sm font-extrabold">
                  {selected.rank}
                </span>
                {selected.departmentRole && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0B1B36] border border-[#C89B3C] text-[#E8C56E] text-sm font-extrabold">
                    <Star className="w-4 h-4 text-[#E8C56E] fill-[#E8C56E] shrink-0" />
                    <span>{selected.departmentRole}</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#1D4E89]" />
                  <span>{selected.academicStatus}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>دانشکده: {selected.faculty}</span>
                <span aria-hidden="true">·</span>
                <span>گروه آموزشی: {selected.department}</span>
              </div>

              {selected.lastUpdated && (
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                  <CalendarClock className="w-4 h-4 text-[#A67C23]" />
                  <span>تاریخ آخرین به‌روزرسانی اطلاعات: {selected.lastUpdated}</span>
                </div>
              )}
            </header>

            {/* بخش مستقل تحصیلات */}
            {selected.education && selected.education.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#1D4E89]" />
                  <h2 className="text-lg font-extrabold text-[#0B1B36]">تحصیلات</h2>
                </div>
                <div
                  className={`grid gap-4 ${
                    selected.education.length === 1
                      ? 'grid-cols-1 max-w-md'
                      : selected.education.length === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {selected.education.map((edu, index) => (
                    <div
                      key={`${edu.degree}-${index}`}
                      className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1.5"
                    >
                      <div className="text-sm font-extrabold text-[#0B1B36]">{edu.degree}</div>
                      <div className="text-sm text-slate-700 font-medium">{edu.university}</div>
                      <div className="text-xs text-slate-500">{edu.field}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* بخش جداگانه اطلاعات تماس با امکان کلیک مستقیم */}
            {(selected.phone || selected.email) && (
              <section className="pt-6 border-t border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-[#0B1B36]">اطلاعات تماس</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selected.phone && (
                    <a
                      href={selected.phoneHref || `tel:${selected.phone}`}
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#F0F6FC] hover:bg-[#E2EEF9] border border-[#1D4E89]/20 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1D4E89] text-white flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs text-slate-500">شماره تلفن دانشگاه</div>
                        <div dir="ltr" className="text-sm font-bold text-[#0B1B36] tabular-nums text-right">
                          {selected.phone}
                        </div>
                      </div>
                    </a>
                  )}

                  {selected.email && (
                    <a
                      href={`mailto:${selected.email}`}
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#F0F6FC] hover:bg-[#E2EEF9] border border-[#1D4E89]/20 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#0B1B36] text-[#E8C56E] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs text-slate-500">پست الکترونیکی</div>
                        <div dir="ltr" className="text-sm font-mono font-bold text-[#0B1B36] truncate text-right">
                          {selected.email}
                        </div>
                      </div>
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>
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

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="flex items-start gap-4 max-w-2xl">
          <SectionIconBadge iconKey="graduationCap" tone="sky" size="lg" />
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
              معرفی اساتید گروه زمین‌شناسی
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              پروفایل رسمی اعضای محترم هیئت علمی شامل سوابق تحصیلی و اطلاعات تماس دانشگاهی.
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجوی نام، مرتبه یا دانشگاه..."
            className="w-full pr-10 pl-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1D4E89]"
          />
        </div>
      </div>

      {/* کارت‌های رسمی دانشگاهی اساتید */}
      <div className="flex flex-wrap justify-center gap-6">
        {filtered.map((prof) => (
          <div
            key={prof.id}
            className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
          >
            <div className="w-full flex flex-col">
              <ProfessorCard professor={prof} onClick={() => setSelected(prof)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
