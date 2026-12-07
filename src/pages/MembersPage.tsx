import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ADVISOR_DATA, MEMBERS_DATA, type SectionRoute } from '../data/siteData';
import { SectionIconBadge } from '../components/SectionIcon';
import { AdvisorCard, MemberCard } from '../components/MemberCards';

interface PageProps {
  onNavigate: (route: SectionRoute) => void;
}

export const MembersPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [roleFilter, setRoleFilter] = useState('همه');

  const roles = useMemo(() => {
    return ['همه', ADVISOR_DATA.role, ...Array.from(new Set(MEMBERS_DATA.map((m) => m.role)))];
  }, []);

  const showAdvisor = roleFilter === 'همه' || roleFilter === ADVISOR_DATA.role;

  const filtered = useMemo(() => {
    if (roleFilter === 'همه') return MEMBERS_DATA;
    if (roleFilter === ADVISOR_DATA.role) return [];
    return MEMBERS_DATA.filter((m) => m.role === roleFilter);
  }, [roleFilter]);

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
        <SectionIconBadge iconKey="users" tone="blue" size="lg" />
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B36]">اعضای انجمن علمی زمین‌شناسی</h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            معرفی استاد مشاور، اعضای شورای مرکزی و همکاران فعال انجمن. اطلاعات هر عضو به شکل مستقیم در فایل داده‌های سایت قابل ویرایش است.
          </p>
        </div>
      </div>

      {/* فیلتر سمت‌ها */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-200">
        {roles.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setRoleFilter(role)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              roleFilter === role
                ? 'bg-[#0B1B36] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* کارت ویژه استاد مشاور انجمن بالاتر از دبیر و سایر اعضا */}
      {showAdvisor && <AdvisorCard advisor={ADVISOR_DATA} />}

      {/* کارت‌های ویژه تصویری اعضا */}
      {filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  );
};
