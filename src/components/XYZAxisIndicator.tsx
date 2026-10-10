import React from 'react';
import { CameraTelemetry } from '../types/portfolio';

interface XYZAxisIndicatorProps {
  telemetry: CameraTelemetry;
  onResetView?: () => void;
}

export const XYZAxisIndicator: React.FC<XYZAxisIndicatorProps> = ({
  telemetry,
  onResetView,
}) => {
  // 3D Axis Projection Math based on Camera Angles
  const azimuthRad = (telemetry.azimuthDeg * Math.PI) / 180;
  const elevationRad = (telemetry.elevationDeg * Math.PI) / 180;

  const cosAz = Math.cos(azimuthRad);
  const sinAz = Math.sin(azimuthRad);
  const cosEl = Math.cos(elevationRad);
  const sinEl = Math.sin(elevationRad);

  // Projected endpoints for X (Red), Y (Green), Z (Blue) vectors (centered at (36, 36) with length 28)
  const cx = 36;
  const cy = 36;
  const len = 26;

  // X Vector (1, 0, 0)
  const xVecX = cx + (cosAz) * len;
  const xVecY = cy + (-sinAz * sinEl) * len;

  // Y Vector (0, 1, 0)
  const yVecX = cx + 0;
  const yVecY = cy - (cosEl) * len;

  // Z Vector (0, 0, 1)
  const zVecX = cx + (-sinAz) * len;
  const zVecY = cy + (-cosAz * sinEl) * len;

  return (
    <div 
      className="inline-flex items-center gap-4 bg-black/60 backdrop-blur-md border border-white/15 px-3.5 py-2.5 rounded-sm select-none"
      title="Real-time 3D Gaussian Splat camera coordinates"
    >
      
      {/* 3D Dynamic Gimbal Widget */}
      <div className="relative w-[72px] h-[72px] shrink-0 flex items-center justify-center">
        <svg 
          viewBox="0 0 72 72" 
          className="w-full h-full overflow-visible"
        >
          {/* Subtle Outer Compass Ring */}
          <circle
            cx={cx}
            cy={cy}
            r="32"
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {/* Center Origin Dot */}
          <circle cx={cx} cy={cy} r="2" fill="white" />

          {/* X Axis Line (Red) */}
          <line
            x1={cx}
            y1={cy}
            x2={xVecX}
            y2={xVecY}
            stroke="#EF4444"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x={xVecX + (xVecX > cx ? 4 : -10)}
            y={xVecY + (xVecY > cy ? 8 : -4)}
            fill="#EF4444"
            fontSize="9"
            fontWeight="bold"
            fontFamily="monospace"
          >
            X
          </text>

          {/* Y Axis Line (Green) */}
          <line
            x1={cx}
            y1={cy}
            x2={yVecX}
            y2={yVecY}
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x={yVecX + 4}
            y={yVecY - 4}
            fill="#10B981"
            fontSize="9"
            fontWeight="bold"
            fontFamily="monospace"
          >
            Y
          </text>

          {/* Z Axis Line (Blue/Cyan) */}
          <line
            x1={cx}
            y1={cy}
            x2={zVecX}
            y2={zVecY}
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x={zVecX + (zVecX > cx ? 4 : -10)}
            y={zVecY + (zVecY > cy ? 8 : -4)}
            fill="#38BDF8"
            fontSize="9"
            fontWeight="bold"
            fontFamily="monospace"
          >
            Z
          </text>
        </svg>
      </div>

      {/* Numerical Coordinate Telemetry */}
      <div className="flex flex-col justify-center space-y-1 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#F97316] text-[10px] font-bold uppercase tracking-wider">
            [XYZ-SYNC]
          </span>
          <span className="text-white/40 text-[10px]">
            R: {telemetry.distance.toFixed(1)}m
          </span>
        </div>

        {/* X Y Z numeric columns */}
        <div className="grid grid-cols-3 gap-2 text-[11px] tabular-nums">
          <div className="flex items-center gap-1">
            <span className="text-[#EF4444] font-semibold">X:</span>
            <span className="text-white/90">
              {telemetry.x >= 0 ? `+${telemetry.x.toFixed(2)}` : telemetry.x.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[#10B981] font-semibold">Y:</span>
            <span className="text-white/90">
              {telemetry.y >= 0 ? `+${telemetry.y.toFixed(2)}` : telemetry.y.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[#38BDF8] font-semibold">Z:</span>
            <span className="text-white/90">
              {telemetry.z >= 0 ? `+${telemetry.z.toFixed(2)}` : telemetry.z.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Azimuth / Elevation */}
        <div className="flex items-center gap-3 text-[10px] text-white/50 pt-0.5">
          <span>AZ: {Math.round(telemetry.azimuthDeg)}°</span>
          <span>EL: {Math.round(telemetry.elevationDeg)}°</span>
          {onResetView && (
            <button
              onClick={onResetView}
              className="text-white/70 hover:text-white underline underline-offset-2 ml-auto cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
