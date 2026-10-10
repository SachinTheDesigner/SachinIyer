import React from 'react';
import { BioData } from '../types/portfolio';

interface FooterProps {
  bio: BioData;
  onOpenBioEditor: () => void;
}

export const Footer: React.FC<FooterProps> = ({ bio, onOpenBioEditor }) => {
  return (
    <footer className="pt-20 pb-16 text-white/40 text-xs tracking-tight">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        
        <div>
          <span className="text-white/80 font-medium block">{bio.artistName}</span>
          <span className="block mt-0.5">
            © {new Date().getFullYear()} · Spatial & Visual Monograph
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${bio.email}`}
            className="text-white/70 hover:text-white transition-colors underline underline-offset-4"
          >
            {bio.email}
          </a>
          <button
            onClick={onOpenBioEditor}
            className="text-white/40 hover:text-white transition-colors cursor-pointer"
          >
            Edit Bio
          </button>
        </div>

      </div>
    </footer>
  );
};
