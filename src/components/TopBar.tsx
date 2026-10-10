import React, { useState } from 'react';
import { ProjectCategory } from '../types/portfolio';
import { Menu, X, Edit3, ArrowUpRight } from 'lucide-react';

interface TopBarProps {
  onOpenBioEditor: () => void;
  onNavigateToTab: (tab: ProjectCategory) => void;
  currentTab: ProjectCategory;
  artistName: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenBioEditor,
  onNavigateToTab,
  currentTab,
  artistName,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <>
      {/* Top Header - Strictly only the menu icon on the side */}
      <header className="fixed top-0 right-0 z-50 p-6 sm:p-8 pointer-events-auto">
        <button
          onClick={() => setIsMenuOpen(true)}
          className="p-3 bg-[#0E1118]/80 hover:bg-[#0E1118] text-white/90 hover:text-white backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-sm shadow-2xl transition-all cursor-pointer group"
          aria-label="Open menu"
          title="Menu"
        >
          <Menu className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" />
        </button>
      </header>

      {/* Clean Slide-out Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer Menu Panel */}
          <div className="relative w-full max-w-sm sm:max-w-md h-full bg-[#0A0C10] border-l border-white/10 p-8 sm:p-10 flex flex-col justify-between text-white shadow-2xl z-10">
            
            {/* Top Bar with Close button */}
            <div className="flex items-center justify-between pb-8 border-b border-white/10">
              <span className="text-sm font-semibold tracking-tight text-white/90">
                {artistName}
              </span>

              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-white/10 text-white/60 hover:text-white rounded-sm transition-colors cursor-pointer"
                title="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="py-10 space-y-6">
              
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-medium">
                Navigation
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    onNavigateToTab('3d');
                    setIsMenuOpen(false);
                  }}
                  className={`block text-2xl sm:text-3xl font-semibold tracking-tight text-left transition-colors cursor-pointer ${
                    currentTab === '3d'
                      ? 'text-white'
                      : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  3D Work
                </button>

                <button
                  onClick={() => {
                    onNavigateToTab('visuals');
                    setIsMenuOpen(false);
                  }}
                  className={`block text-2xl sm:text-3xl font-semibold tracking-tight text-left transition-colors cursor-pointer ${
                    currentTab === 'visuals'
                      ? 'text-white'
                      : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  Visuals and Experience
                </button>
              </div>

              {/* Bio Customizer link */}
              <div className="pt-8 border-t border-white/10">
                <button
                  onClick={() => {
                    onOpenBioEditor();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4 text-sky-400" />
                  <span>Customize Bio Text</span>
                </button>
              </div>

            </div>

            {/* Footer / Contact */}
            <div className="pt-8 border-t border-white/10 text-xs text-white/40 space-y-2">
              <div className="text-white/70">Spatial & Visual Monograph</div>
              <div>© {new Date().getFullYear()} All rights reserved</div>
            </div>

          </div>

        </div>
      )}
    </>
  );
};
