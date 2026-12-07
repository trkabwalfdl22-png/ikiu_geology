import React from 'react';
import { Building2, CalendarClock, GraduationCap, Mail, Phone, Star } from 'lucide-react';
import type { ProfessorProfile } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProfessorCardProps {
  professor: ProfessorProfile;
  onClick?: () => void;
}

export const ProfessorCard: React.FC<ProfessorCardProps> = ({ professor, onClick }) => {
  return (
    <article
      onClick={onClick}
      className={`group h-full bg-white rounded-2xl border border-slate-200 hover:border-[#1D4E89]/60 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* بخش بالایی پروفایل: تصویر پرسنلی استاد در قاب رسمی دانشگاهی */}
      <div className="relative py-6 px-5 bg-gradient-to-b from-[#0B1B36] via-[#102A54] to-[#1D4E89] flex items-center justify-center border-b-2 border-[#C89B3C]/85">
        <div className="w-40 aspect-[4/5] rounded-xl bg-white p-1.5 ring-2 ring-[#E8C56E]/80 shadow-[0_8px_22px_rgba(0,0,0,0.28)]">
          <div className="w-full h-full rounded-lg overflow-hidden border border-slate-200 bg-white">
            <ResilientImage
              src={professor.photoUrl}
              alt={professor.name}
              variant="portrait"
              fallbackLabel="جایگاه تصویر استاد"
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      {/* بدنه پروفایل: نام برجسته + نشان سمت علمی در کنار نام، اطلاعات دانشگاهی، تحصیلات و تماس */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          {/* نام استاد با فونت برجسته + نشان سمت علمی در کنار نام */}
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-black text-[#0B1B36] leading-snug group-hover:text-[#1D4E89] transition-colors">
                {professor.name}
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#C89B3C]/18 border border-[#C89B3C]/65 text-[#8A6111] text-xs font-extrabold shrink-0">
                {professor.rank}
              </span>
              {professor.departmentRole && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#0B1B36] border border-[#C89B3C] text-[#E8C56E] text-xs font-extrabold shrink-0">
                  <Star className="w-3.5 h-3.5 text-[#E8C56E] fill-[#E8C56E] shrink-0" />
                  <span>{professor.departmentRole}</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
              <Building2 className="w-3.5 h-3.5 text-[#1D4E89] shrink-0" />
              <span>{professor.academicStatus}</span>
              <span aria-hidden="true">·</span>
              <span>دانشکده {professor.faculty}</span>
              <span aria-hidden="true">·</span>
              <span>گروه آموزشی {professor.department}</span>
            </div>
          </div>

          {/* بخش مستقل تحصیلات */}
          {professor.education && professor.education.length > 0 ? (
            <section className="space-y-2">
              <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1B36]">
                <GraduationCap className="w-4 h-4 text-[#1D4E89]" />
                <span>تحصیلات</span>
              </h4>
              <ul className="space-y-1.5">
                {professor.education.map((edu, index) => (
                  <li
                    key={`${edu.degree}-${index}`}
                    className="text-xs text-slate-700 bg-[#F8FAFC] border border-slate-200/80 rounded-lg px-3 py-2 flex flex-col gap-0.5"
                  >
                    <span className="font-bold text-[#0B1B36]">{edu.degree}</span>
                    <span className="text-slate-600">
                      {edu.university} · {edu.field}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <div className="text-xs text-slate-500 bg-[#F8FAFC] border border-dashed border-slate-200 rounded-lg p-3 leading-relaxed">
              اطلاعات رسمی این عضو محترم هیئت علمی پس از دریافت مستندات معتبر در این بخش درج خواهد شد.
            </div>
          )}
        </div>

        {/* بخش جداگانه اطلاعات تماس */}
        {(professor.phone || professor.email || professor.lastUpdated) && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            {(professor.phone || professor.email) && (
              <section className="space-y-2">
                <h4 className="text-xs font-extrabold text-[#0B1B36]">اطلاعات تماس</h4>
                <div className="space-y-1.5">
                  {professor.phone && (
                    <a
                      href={professor.phoneHref || `tel:${professor.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-xs text-[#1D4E89] hover:text-[#0B1B36] font-semibold bg-[#F0F6FC] hover:bg-[#E2EEF9] rounded-lg px-3 py-2 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1D4E89] shrink-0" />
                      <span dir="ltr" className="tabular-nums">
                        {professor.phone}
                      </span>
                    </a>
                  )}
                  {professor.email && (
                    <a
                      href={`mailto:${professor.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-xs text-[#1D4E89] hover:text-[#0B1B36] font-semibold bg-[#F0F6FC] hover:bg-[#E2EEF9] rounded-lg px-3 py-2 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#1D4E89] shrink-0" />
                      <span dir="ltr" className="font-mono truncate">
                        {professor.email}
                      </span>
                    </a>
                  )}
                </div>
              </section>
            )}

            {professor.lastUpdated && (
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <CalendarClock className="w-3.5 h-3.5 text-[#A67C23] shrink-0" />
                <span>آخرین به‌روزرسانی: {professor.lastUpdated}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
