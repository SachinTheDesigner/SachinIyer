import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { CameraTelemetry, SplatPresetId } from '../types/portfolio';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ExternalLink,
  Layers,
  ChevronRight
} from 'lucide-react';

interface FullscreenSplatBackgroundProps {
  onTelemetryChange: (telemetry: CameraTelemetry) => void;
  preset?: SplatPresetId;
  onResetRef?: React.MutableRefObject<(() => void) | null>;
}

interface SplatParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  r: number;
  g: number;
  b: number;
  a: number;
}

export const FullscreenSplatBackground: React.FC<FullscreenSplatBackgroundProps> = ({
  onTelemetryChange,
  preset = 'botanical',
  onResetRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mode: WebGL Real-time Engine vs Polycam Embed
  const [activeMode, setActiveMode] = useState<'webgl' | 'polycam'>('webgl');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pointScale, setPointScale] = useState<number>(1.85);

  const polycamUrl = 'https://poly.cam/capture/14d9dc08-0c6c-4522-938d-7faec0279f21/embed';

  // 3D Orbital Camera Physics
  const cameraRef = useRef({
    theta: 0.85,
    phi: 0.32,
    radius: 4.8,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    startTheta: 0,
    startPhi: 0,
    velocityTheta: 0.0025,
  });

  const resetCamera = useCallback(() => {
    const cam = cameraRef.current;
    cam.theta = 0.85;
    cam.phi = 0.32;
    cam.radius = 4.8;
  }, []);

  if (onResetRef) {
    onResetRef.current = resetCamera;
  }

  // Generate 3D Gaussian Splats procedurally
  const particles = useMemo(() => {
    const list: SplatParticle[] = [];
    const count = 16000;

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      
      // Base root / floor
      if (i < count * 0.1) {
        const angle = Math.random() * Math.PI * 2;
        const rad = 0.45 + Math.random() * 0.35;
        const height = -1.6 + Math.random() * 0.6;
        list.push({
          x: Math.cos(angle) * rad,
          y: height,
          z: Math.sin(angle) * rad,
          size: 0.9,
          r: 30, g: 30, b: 35,
          a: 0.8,
        });
        continue;
      }

      // Organic floral & architectural volume
      const leafIndex = Math.floor(Math.random() * 8);
      const leafAngle = (leafIndex * (Math.PI * 2 / 8)) + (Math.random() - 0.5) * 0.5;
      const leafDist = 0.35 + Math.pow(u, 0.7) * 2.2;
      const leafElevation = -0.5 + Math.sin(u * Math.PI) * 1.4 + (Math.random() - 0.5) * 0.25;
      const curl = Math.sin(leafDist * 1.4) * 0.3;

      const lx = Math.cos(leafAngle) * leafDist + (Math.random() - 0.5) * 0.2;
      const lz = Math.sin(leafAngle) * leafDist + (Math.random() - 0.5) * 0.2;
      const ly = leafElevation + curl;

      const isUnderbelly = Math.random() > 0.65;
      const isTip = leafDist > 1.4;
      const isVein = Math.sin(leafDist * 12) > 0.6;

      let r = 45, g = 135, b = 80;
      if (isUnderbelly) {
        r = 165; g = 50; b = 110; // deep magenta
      } else if (isTip && Math.random() > 0.45) {
        r = 245; g = 195; b = 60; // warm gold
      } else if (isVein) {
        r = 200; g = 250; b = 190; // mint highlight
      }

      list.push({
        x: lx,
        y: ly,
        z: lz,
        size: 1.1 + Math.random() * 1.2,
        r, g, b,
        a: 0.75 + Math.random() * 0.2,
      });
    }

    return list;
  }, []);

  // Main Render & Telemetry Loop
  useEffect(() => {
    if (activeMode !== 'webgl') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const cam = cameraRef.current;

      if (autoRotate && !cam.isDragging) {
        cam.theta += cam.velocityTheta;
      }

      // Compute Cartesian Coordinates and Degree Values
      const thetaDeg = ((cam.theta * 180) / Math.PI) % 360;
      const phiDeg = (cam.phi * 180) / Math.PI;

      const eyeX = cam.radius * Math.sin(cam.theta) * Math.cos(cam.phi);
      const eyeY = cam.radius * Math.sin(cam.phi);
      const eyeZ = cam.radius * Math.cos(cam.theta) * Math.cos(cam.phi);

      // Report telemetry
      onTelemetryChange({
        x: eyeX,
        y: eyeY,
        z: eyeZ,
        azimuthDeg: (thetaDeg + 360) % 360,
        elevationDeg: phiDeg,
        distance: cam.radius,
        normX: eyeX / cam.radius,
        normY: eyeY / cam.radius,
        normZ: eyeZ / cam.radius,
      });

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;

      // Pure deep black background
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric depth
      const grad = ctx.createRadialGradient(cx, cy, width * 0.05, cx, cy, width * 0.7);
      grad.addColorStop(0, 'rgba(18, 22, 32, 0.4)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const sinTheta = Math.sin(cam.theta);
      const cosTheta = Math.cos(cam.theta);
      const sinPhi = Math.sin(cam.phi);
      const cosPhi = Math.cos(cam.phi);

      const fov = 560 * (height / 800);

      type Projected = {
        sx: number;
        sy: number;
        radius: number;
        depth: number;
        r: number;
        g: number;
        b: number;
        a: number;
      };

      const projected: Projected[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const rx = p.x * cosTheta - p.z * sinTheta;
        const rz = p.x * sinTheta + p.z * cosTheta;
        const ry = p.y * cosPhi - rz * sinPhi;
        const depth = rz * cosPhi + p.y * sinPhi + cam.radius;

        if (depth > 0.4) {
          const sx = cx + (rx / depth) * fov;
          const sy = cy - (ry / depth) * fov;

          if (sx >= -60 && sx <= width + 60 && sy >= -60 && sy <= height + 60) {
            const rad = Math.max(1.3 * dpr, (p.size * pointScale * (fov / depth) * 0.012));
            projected.push({
              sx,
              sy,
              radius: rad,
              depth,
              r: p.r,
              g: p.g,
              b: p.b,
              a: p.a,
            });
          }
        }
      }

      projected.sort((a, b) => b.depth - a.depth);

      for (let i = 0; i < projected.length; i++) {
        const s = projected[i];
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.r}, ${s.g}, ${s.b}, ${s.a * 0.75})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [particles, pointScale, autoRotate, activeMode, onTelemetryChange]);

  // Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    const cam = cameraRef.current;
    cam.isDragging = true;
    cam.dragStartX = e.clientX;
    cam.dragStartY = e.clientY;
    cam.startTheta = cam.theta;
    cam.startPhi = cam.phi;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const cam = cameraRef.current;
    if (!cam.isDragging) return;
    const dx = e.clientX - cam.dragStartX;
    const dy = e.clientY - cam.dragStartY;
    cam.theta = cam.startTheta - dx * 0.005;
    cam.phi = Math.max(-1.3, Math.min(1.3, cam.startPhi + dy * 0.005));
  };

  const handlePointerUp = () => {
    cameraRef.current.isDragging = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    const cam = cameraRef.current;
    cam.radius = Math.max(2.2, Math.min(8.5, cam.radius + e.deltaY * 0.003));
  };

  return (
    <>
      {/* Fullscreen Fixed Canvas Container */}
      <div className="fixed inset-0 w-screen h-screen -z-10 overflow-hidden bg-black pointer-events-auto">
        {activeMode === 'polycam' ? (
          <iframe
            src={polycamUrl}
            title="Polycam Gaussian Splat Capture Viewer"
            className="w-full h-full border-none block m-0 p-0"
            style={{ width: '100vw', height: '100vh', objectFit: 'cover' }}
            allow="webgpu; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; xr-spatial-tracking"
            allowFullScreen
          />
        ) : (
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onWheel={handleWheel}
            className="w-full h-full cursor-grab active:cursor-grabbing select-none"
          />
        )}
      </div>

      {/* Discreet Mode Switcher Pill in bottom corner */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <div className="bg-[#0A0C10]/85 backdrop-blur-md border border-white/15 p-1 rounded-sm shadow-2xl flex items-center gap-1 text-xs font-mono">
          <button
            onClick={() => setActiveMode('webgl')}
            className={`px-3 py-1.5 rounded-xs transition-colors cursor-pointer ${
              activeMode === 'webgl'
                ? 'bg-white text-black font-semibold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3D Splat Engine
          </button>

          <button
            onClick={() => setActiveMode('polycam')}
            className={`px-3 py-1.5 rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'polycam'
                ? 'bg-white text-black font-semibold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <ExternalLink className="w-3 h-3" />
            <span>Polycam Embed</span>
          </button>
        </div>

        {activeMode === 'webgl' && (
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="p-2 bg-[#0A0C10]/85 hover:bg-black backdrop-blur-md border border-white/15 text-white/80 hover:text-white rounded-sm shadow-2xl transition-colors cursor-pointer"
            title={autoRotate ? 'Pause spin' : 'Resume spin'}
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </>
  );
};
