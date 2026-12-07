import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, FileText, Search } from 'lucide-react';
import { RESOURCES_DATA, type SectionRoute } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const ResourcesPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [typeFilter, setTypeFilter] = useState('همه');
  const [search, setSearch] = useState('');

  const types = useMemo(
    () => ['همه', ...Array.from(new Set(RESOURCES_DATA.map((r) => r.type)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESOURCES_DATA.filter((r) => {
      if (typeFilter !== 'همه' && r.type !== typeFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.details.toLowerCase().includes(q)
      );
    });
  }, [typeFilter, search]);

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
          <SectionIconBadge iconKey="bookOpen" tone="blue" size="lg" />
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
              منابع و جزوات آموزشی
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              مجموعه جزوات دانشگاهی، فایل‌های راهنما، نمونه سؤالات، آموزش نرم‌افزارهای تخصصی و معرفی کتب مرجع.
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجو در منابع..."
            className="w-full pr-10 pl-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1D4E89]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              typeFilter === t
                ? 'bg-[#0B1B36] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="text-xs text-slate-500">
                <span className="font-semibold text-[#A67C23]">{item.type}</span>
                <span className="mx-1.5">·</span>
                <span>{item.category}</span>
              </div>
              <h2 className="text-lg font-bold text-[#0B1B36] leading-snug">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.details}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1D4E89] hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>دریافت فایل / مشاهده</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <FileText className="w-4 h-4 text-[#1D4E89]" />
                  <span>لینک فایل در فایل داده قابل درج است</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
