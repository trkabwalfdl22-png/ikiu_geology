import React from 'react';
import { ArrowRight, Clock, Instagram, Linkedin, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react';
import { SITE_INFO, type SectionRoute } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const ContactPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-10">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:text-[#0B1B36]"
      >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به صفحه اصلی</span>
      </button>

      <div className="flex items-start gap-4 max-w-3xl">
        <SectionIconBadge iconKey="mail" tone="slate" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">
            ارتباط با انجمن علمی زمین‌شناسی
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            راه‌های ارتباط رسمی با دبیرخانه انجمن علمی زمین‌شناسی {SITE_INFO.universityName}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <h2 className="text-lg font-bold text-[#0B1B36]">نشانی و اطلاعات تماس</h2>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#0B1B36] mb-1">نشانی دانشکده</div>
                <p className="text-slate-600 leading-relaxed">{SITE_INFO.contact.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#0B1B36] mb-1">پست الکترونیک</div>
                <p className="text-slate-600 font-mono text-xs sm:text-sm">{SITE_INFO.contact.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#0B1B36] mb-1">تلفن تماس</div>
                <p className="text-slate-600 tabular-nums">{SITE_INFO.contact.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#0B1B36] mb-1">ساعات حضور و پاسخ‌گویی</div>
                <p className="text-slate-600">{SITE_INFO.contact.officeHours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <h2 className="text-lg font-bold text-[#0B1B36]">شبکه‌های اجتماعی رسمی انجمن</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            برای اطلاع سریع از تاریخ دقیق اردوهای صحرایی، نشست‌های علمی و انتشار جزوات جدید، صفحات انجمن را دنبال کنید.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={SITE_INFO.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-[#1D4E89] transition-colors"
            >
              <Send className="w-5 h-5 text-[#1D4E89]" />
              <span className="text-sm font-semibold text-[#0B1B36]">کانال تلگرام</span>
            </a>

            <a
              href={SITE_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-[#1D4E89] transition-colors"
            >
              <Instagram className="w-5 h-5 text-[#1D4E89]" />
              <span className="text-sm font-semibold text-[#0B1B36]">صفحه اینستاگرام</span>
            </a>

            <a
              href={SITE_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-[#1D4E89] transition-colors"
            >
              <Youtube className="w-5 h-5 text-[#1D4E89]" />
              <span className="text-sm font-semibold text-[#0B1B36]">کانال ویدئو و آموزش</span>
            </a>

            <a
              href={SITE_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-[#1D4E89] transition-colors"
            >
              <Linkedin className="w-5 h-5 text-[#1D4E89]" />
              <span className="text-sm font-semibold text-[#0B1B36]">لینکدین علمی</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
