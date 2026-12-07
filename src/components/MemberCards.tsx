import React from 'react';
import { Award } from 'lucide-react';
import type { AdvisorProfile, MemberProfile } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface AdvisorCardProps {
  advisor: AdvisorProfile;
  onClick?: () => void;
}

export const AdvisorCard: React.FC<AdvisorCardProps> = ({ advisor, onClick }) => {
  return (
    <article
      onClick={onClick}
      className={`max-w-3xl mx-auto rounded-2xl border-2 border-[#C89B3C]/85 bg-white overflow-hidden shadow-[0_14px_38px_-14px_rgba(11,27,54,0.26)] flex flex-col sm:flex-row items-stretch transition-all ${
        onClick ? 'cursor-pointer hover:shadow-[0_18px_42px_-12px_rgba(11,27,54,0.34)] hover:border-[#C89B3C]' : ''
      }`}
    >
      {/* قاب ویژه استاد مشاور با پس‌زمینه سرمه‌ای، گوشه‌نماهای طلایی و پاسپارتوی دوخطه */}
      <div className="relative sm:w-72 py-7 px-6 bg-gradient-to-br from-[#081429] via-[#0B1B36] to-[#1D4E89] flex items-center justify-center shrink-0 border-b-2 sm:border-b-0 sm:border-l-2 border-[#C89B3C]/85">
        <span aria-hidden="true" className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E8C56E]/65 rounded-tr" />
        <span aria-hidden="true" className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8C56E]/65 rounded-tl" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8C56E]/65 rounded-br" />
        <span aria-hidden="true" className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#E8C56E]/65 rounded-bl" />

        <div className="w-44 aspect-[4/5] rounded-2xl bg-white p-1.5 ring-2 ring-[#E8C56E] shadow-[0_10px_28px_rgba(0,0,0,0.38)]">
          <div className="w-full h-full rounded-xl overflow-hidden border border-[#C89B3C]/40 bg-white">
            <ResilientImage
              src={advisor.photoUrl}
              alt={advisor.name}
              variant="portrait"
              fallbackLabel="تصویر استاد مشاور انجمن"
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      {/* بخش معرفی استاد مشاور */}
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center space-y-3.5 bg-gradient-to-bl from-white via-[#FDFCF8] to-[#F7F2E4]/70">
        <div className="flex items-center gap-2 text-xs font-bold text-[#9A6F16]">
          <Award className="w-4 h-4 text-[#C89B3C] shrink-0" />
          <span>
            {advisor.role} · {advisor.term}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-[#0B1B36] leading-snug">{advisor.name}</h3>

        <div className="w-16 h-0.5 bg-gradient-to-l from-[#C89B3C] to-[#E8C56E] rounded-full" />

        <p className="text-sm text-slate-700 leading-relaxed">{advisor.bio}</p>

        <div className="pt-2.5 border-t border-[#C89B3C]/20 text-xs font-medium text-slate-500">
          انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)
        </div>
      </div>
    </article>
  );
};

interface MemberCardProps {
  member: MemberProfile;
  onClick?: () => void;
  compact?: boolean;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, onClick, compact = false }) => {
  return (
    <article
      onClick={onClick}
      className={`group h-full bg-white rounded-2xl border border-slate-200 hover:border-[#C89B3C]/75 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* قاب ویژه اعضای انجمن علمی با پس‌زمینه سرمه‌ای-آبی و حاشیه طلایی */}
      <div className="relative py-6 px-5 bg-gradient-to-b from-[#0B1B36] via-[#102A54] to-[#1D4E89] flex items-center justify-center border-b-2 border-[#C89B3C]/80">
        <span aria-hidden="true" className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#E8C56E]/45 rounded-tr-sm" />
        <span aria-hidden="true" className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#E8C56E]/45 rounded-tl-sm" />

        <div className="w-40 sm:w-44 aspect-[4/5] rounded-xl bg-white p-1.5 ring-1 ring-[#E8C56E]/70 group-hover:ring-2 group-hover:ring-[#E8C56E] shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition-all">
          <div className="w-full h-full rounded-lg overflow-hidden border border-slate-200 bg-white">
            <ResilientImage
              src={member.photoUrl}
              alt={member.name}
              variant="portrait"
              fallbackLabel="جایگاه تصویر پرسنلی عضو"
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      {/* مشخصات عضو */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
        <div className="space-y-2">
          <div className="text-xs font-bold text-[#A67C23]">
            {member.role} · {member.term}
          </div>
          <h3 className="text-lg font-extrabold text-[#0B1B36] group-hover:text-[#1D4E89] transition-colors">
            {member.name}
          </h3>
          <p className={`text-sm text-slate-600 leading-relaxed ${compact ? 'line-clamp-2' : ''}`}>
            {member.bio}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
          حوزه علمی: {member.interests}
        </div>
      </div>
    </article>
  );
};
