import React from 'react';
import {
  BookOpen,
  Gem,
  Globe2,
  GraduationCap,
  Landmark,
  Mail,
  Mountain,
  Newspaper,
  Pickaxe,
  Podcast,
  Shell,
  Users,
} from 'lucide-react';
import type { SectionCardItem } from '../data/siteData';

const TONE_CLASSES: Record<SectionCardItem['tone'], { box: string; icon: string }> = {
  navy: {
    box: 'bg-[#0B1B36] border-[#0B1B36]',
    icon: 'text-[#C89B3C]',
  },
  blue: {
    box: 'bg-[#1D4E89] border-[#1D4E89]',
    icon: 'text-white',
  },
  sky: {
    box: 'bg-[#0284C7] border-[#0284C7]',
    icon: 'text-white',
  },
  gold: {
    box: 'bg-[#C89B3C] border-[#C89B3C]',
    icon: 'text-[#0B1B36]',
  },
  teal: {
    box: 'bg-[#0F766E] border-[#0F766E]',
    icon: 'text-white',
  },
  slate: {
    box: 'bg-[#334155] border-[#334155]',
    icon: 'text-[#E8C56E]',
  },
};

export const SectionIconBadge: React.FC<{
  iconKey: SectionCardItem['iconKey'];
  tone: SectionCardItem['tone'];
  size?: 'md' | 'lg';
}> = ({ iconKey, tone, size = 'lg' }) => {
  const palette = TONE_CLASSES[tone];
  const boxSize = size === 'lg' ? 'w-14 h-14 rounded-xl' : 'w-11 h-11 rounded-lg';
  const iconSize = size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  const renderIcon = () => {
    switch (iconKey) {
      case 'landmark':
        return <Landmark className={iconSize} strokeWidth={1.85} />;
      case 'users':
        return <Users className={iconSize} strokeWidth={1.85} />;
      case 'graduationCap':
        return <GraduationCap className={iconSize} strokeWidth={1.85} />;
      case 'globe':
        return <Globe2 className={iconSize} strokeWidth={1.85} />;
      case 'gem':
        return <Gem className={iconSize} strokeWidth={1.85} />;
      case 'shell':
        return <Shell className={iconSize} strokeWidth={1.85} />;
      case 'pickaxe':
        return <Pickaxe className={iconSize} strokeWidth={1.85} />;
      case 'bookOpen':
        return <BookOpen className={iconSize} strokeWidth={1.85} />;
      case 'newspaper':
        return <Newspaper className={iconSize} strokeWidth={1.85} />;
      case 'mountain':
        return <Mountain className={iconSize} strokeWidth={1.85} />;
      case 'podcast':
        return <Podcast className={iconSize} strokeWidth={1.85} />;
      case 'mail':
        return <Mail className={iconSize} strokeWidth={1.85} />;
    }
  };

  return (
    <div
      className={`${boxSize} ${palette.box} ${palette.icon} flex items-center justify-center shrink-0 shadow-sm`}
    >
      {renderIcon()}
    </div>
  );
};
