import React from 'react';
import { ProjectCategory } from '../types/portfolio';

interface TabNavProps {
  activeTab: ProjectCategory;
  onSelectTab: (tab: ProjectCategory) => void;
  count3D: number;
  countVisuals: number;
}

export const TabNav: React.FC<TabNavProps> = ({
  activeTab,
  onSelectTab,
  count3D,
  countVisuals,
}) => {
  return (
    <div className="pt-10 pb-6">
      {/* Minimalist Industrial Tabs with Bracket Labels (Modeled after Reference Image 1) */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-0">
        
        {/* Tab 1: [01] 3D WORK */}
        <button
          onClick={() => onSelectTab('3d')}
          className={`px-5 py-3 text-xs sm:text-sm font-mono tracking-tight transition-all rounded-t-xs cursor-pointer flex items-center gap-2.5 border-t border-x ${
            activeTab === '3d'
              ? 'bg-[#121620] text-white border-white/20 font-bold -mb-[1px] shadow-lg'
              : 'bg-black/40 text-white/50 hover:text-white border-transparent hover:border-white/10'
          }`}
        >
          <span className="text-[#F97316] font-semibold">[01]</span>
          <span>3D WORK</span>
          <span className="text-[10px] text-white/40 font-normal">({count3D})</span>
        </button>

        {/* Tab 2: [02] VISUALS AND EXPERIENCE */}
        <button
          onClick={() => onSelectTab('visuals')}
          className={`px-5 py-3 text-xs sm:text-sm font-mono tracking-tight transition-all rounded-t-xs cursor-pointer flex items-center gap-2.5 border-t border-x ${
            activeTab === 'visuals'
              ? 'bg-[#121620] text-white border-white/20 font-bold -mb-[1px] shadow-lg'
              : 'bg-black/40 text-white/50 hover:text-white border-transparent hover:border-white/10'
          }`}
        >
          <span className="text-[#F97316] font-semibold">[02]</span>
          <span>VISUALS AND EXPERIENCE</span>
          <span className="text-[10px] text-white/40 font-normal">({countVisuals})</span>
        </button>

      </div>
    </div>
  );
};
