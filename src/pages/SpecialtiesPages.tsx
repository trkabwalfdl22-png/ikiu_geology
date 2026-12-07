import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MINERALOGY_DATA,
  PALEONTOLOGY_DATA,
  type SectionRoute,
} from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { ResilientImage } from '../components/ResilientImage';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const MineralogyPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        <SectionIconBadge iconKey="gem" tone="gold" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            کانی‌شناسی و سنگ‌شناسی
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            آشنایی با بلورشناسی کانی‌ها، کانی‌های قیمتی ایران و اصول مطالعه مقاطع نازک سنگ‌های آذرین، رسوبی و دگرگونی.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MINERALOGY_DATA.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden border-b border-slate-200">
              <ResilientImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 space-y-3 flex-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#A67C23]">{item.group}</span>
                <span className="font-mono text-slate-500">{item.formula}</span>
              </div>
              <h2 className="text-lg font-bold text-[#0B1B36]">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const PaleontologyPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        <SectionIconBadge iconKey="shell" tone="slate" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            دیرینه‌شناسی و فسیل‌شناسی
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            مطالعه سنگواره‌ها، زیست‌چینه‌نگاری سازندهای ایران و بازسازی محیط‌های زیست دیرینه در دوران‌های زمین‌شناسی.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PALEONTOLOGY_DATA.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
              <ResilientImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <div className="text-xs font-semibold text-[#1D4E89]">{item.era}</div>
              <h2 className="text-xl font-bold text-[#0B1B36]">{item.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
