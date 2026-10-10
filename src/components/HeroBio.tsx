import React from 'react';
import { BioData, CameraTelemetry } from '../types/portfolio';
import { XYZAxisIndicator } from './XYZAxisIndicator';

interface HeroBioProps {
  bio: BioData;
  telemetry: CameraTelemetry;
  onEditBio?: () => void;
  onResetView?: () => void;
}

export const HeroBio: React.FC<HeroBioProps> = ({
  bio,
  telemetry,
  onResetView,
}) => {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-end pt-24 pb-12 sm:pb-16 select-none">
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8">
        
        {/* Massive Artist Name on Bottom-Left + Synced XYZ Axis Indicator on the Right Side */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          
          {/* [3.8] Bottom-Left: Massive Name in Sherman Bold / Heavy Condensed */}
          <div>
            <h1 className="font-condensed text-6xl sm:text-8xl lg:text-9xl xl:text-[10.5rem] font-black uppercase text-white leading-[0.88] tracking-tighter">
              {bio.artistName}
            </h1>
          </div>

          {/* [3.9] Right side of the Name: Synced XYZ Axis Indicator */}
          <div className="pb-1 sm:pb-3">
            <XYZAxisIndicator
              telemetry={telemetry}
              onResetView={onResetView}
            />
          </div>

        </div>

      </div>
    </section>
  );
};
