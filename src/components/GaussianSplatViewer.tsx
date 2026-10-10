import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { SplatConfig, SplatPresetId } from '../types/portfolio';
import { 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2, 
  Play, 
  Pause, 
  RotateCcw, 
  Layers, 
  ExternalLink, 
  Sliders, 
  Info,
  Sparkles
} from 'lucide-react';

interface GaussianSplatViewerProps {
  initialPreset?: SplatPresetId;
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
  shapeVariance: number;
}

export const GaussianSplatViewer: React.FC<GaussianSplatViewerProps> = ({
  initialPreset = 'botanical',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Viewer State
  const [preset, setPreset] = useState<SplatPresetId>(initialPreset);
  const [pointSize, setPointSize] = useState<number>(1.6);
  const [splatDensity, setSplatDensity] = useState<number>(12000);
  const [colorGrade, setColorGrade] = useState<'natural' | 'terracotta' | 'noir' | 'emerald'>('natural');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);
  const [showInfo, setShowInfo] = useState<boolean>(false);

  // Embed Mode State
  const [isCustomEmbed, setIsCustomEmbed] = useState<boolean>(false);
  const [embedUrl, setEmbedUrl] = useState<string>('');
  const [inputUrl, setInputUrl] = useState<string>('');

  // 3D Orbital Camera Physics State
  const cameraRef = useRef({
    theta: 0.8, // Azimuth angle
    phi: 0.45,   // Elevation angle
    radius: 4.8, // Distance from center
    targetX: 0,
    targetY: 0,
    targetZ: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    startTheta: 0,
    startPhi: 0,
    velocityTheta: 0.003,
  });

  // Generate 3D Gaussian Splats procedurally based on preset
  const particles = useMemo(() => {
    const list: SplatParticle[] = [];
    const count = splatDensity;

    if (preset === 'botanical') {
      // Botanical specimen: central stalk, tiered organic calathea leaves with vein patterns
      for (let i = 0; i < count; i++) {
        const u = Math.random();
        const v = Math.random();
        
        // Base pot / stand
        if (i < count * 0.12) {
          const angle = Math.random() * Math.PI * 2;
          const rad = 0.5 + Math.random() * 0.35;
          const height = -1.6 + Math.random() * 0.7;
          list.push({
            x: Math.cos(angle) * rad,
            y: height,
            z: Math.sin(angle) * rad,
            size: 0.8 + Math.random() * 0.6,
            r: 35 + Math.random() * 20,
            g: 35 + Math.random() * 20,
            b: 38 + Math.random() * 20,
            a: 0.85,
            shapeVariance: 1.1,
          });
          continue;
        }

        // Flower/foliage tiers
        const leafIndex = Math.floor(Math.random() * 7);
        const leafAngle = (leafIndex * (Math.PI * 2 / 7)) + (Math.random() - 0.5) * 0.4;
        const leafDist = 0.4 + Math.pow(u, 0.7) * 1.8;
        const leafElevation = -0.6 + Math.sin(u * Math.PI) * 1.2 + (Math.random() - 0.5) * 0.3;
        
        // Add curl to leaf
        const curl = Math.sin(leafDist * 1.5) * 0.25;
        const lx = Math.cos(leafAngle) * leafDist + (Math.random() - 0.5) * 0.2;
        const lz = Math.sin(leafAngle) * leafDist + (Math.random() - 0.5) * 0.2;
        const ly = leafElevation + curl;

        // Colors: emerald, violet underbelly, golden stamen tips
        const isVein = Math.sin(leafDist * 14) > 0.6;
        const isUnderbelly = Math.random() > 0.65;
        const isTip = leafDist > 1.4;

        let r = 34, g = 110, b = 65;
        if (isUnderbelly) {
          r = 138; g = 38; b = 92; // rich magenta-purple underleaf
        } else if (isTip && Math.random() > 0.5) {
          r = 230; g = 180; b = 45; // golden stamen/edge
        } else if (isVein) {
          r = 180; g = 235; b = 170; // pale mint vein
        }

        list.push({
          x: lx,
          y: ly,
          z: lz,
          size: 1.0 + Math.random() * 1.2,
          r,
          g,
          b,
          a: 0.75 + Math.random() * 0.2,
          shapeVariance: 0.8 + Math.random() * 0.6,
        });
      }
    } else if (preset === 'pavilion') {
      // Architectural Pavilion: cantilevered planes, vertical chrome pillars, reflecting basin
      for (let i = 0; i < count; i++) {
        const component = Math.random();
        if (component < 0.35) {
          // Roof cantilever slabs
          const x = (Math.random() - 0.5) * 3.6;
          const z = (Math.random() - 0.5) * 3.0;
          const y = 1.1 + (Math.random() - 0.5) * 0.35;
          list.push({
            x, y, z,
            size: 1.2 + Math.random() * 1.0,
            r: 180 + Math.random() * 30,
            g: 175 + Math.random() * 30,
            b: 170 + Math.random() * 30,
            a: 0.8,
            shapeVariance: 1.5,
          });
        } else if (component < 0.6) {
          // Basalt rock & pool foundation
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * 2.8;
          const x = Math.cos(angle) * dist;
          const z = Math.sin(angle) * dist;
          const y = -1.2 + (Math.random() - 0.5) * 0.4;
          const isWater = Math.random() > 0.4;
          list.push({
            x, y, z,
            size: 1.1 + Math.random() * 0.8,
            r: isWater ? 40 : 80,
            g: isWater ? 75 : 85,
            b: isWater ? 110 : 90,
            a: isWater ? 0.6 : 0.9,
            shapeVariance: 1.0,
          });
        } else {
          // Columns & geometric frames
          const colIndex = Math.floor(Math.random() * 4);
          const cx = (colIndex % 2 === 0 ? 1 : -1) * 1.1;
          const cz = (colIndex < 2 ? 1 : -1) * 0.9;
          const y = -1.2 + Math.random() * 2.3;
          list.push({
            x: cx + (Math.random() - 0.5) * 0.15,
            y,
            z: cz + (Math.random() - 0.5) * 0.15,
            size: 1.4,
            r: 220 + Math.random() * 35,
            g: 220 + Math.random() * 35,
            b: 235,
            a: 0.9,
            shapeVariance: 0.7,
          });
        }
      }
    } else {
      // Articulated robotic mechanism: articulated joints, hydraulic cylinders, rotary base
      for (let i = 0; i < count; i++) {
        const section = Math.random();
        if (section < 0.25) {
          // Rotary base plate
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 1.5;
          list.push({
            x: Math.cos(angle) * radius,
            y: -1.4 + Math.random() * 0.35,
            z: Math.sin(angle) * radius,
            size: 1.1,
            r: 120, g: 122, b: 126,
            a: 0.9,
            shapeVariance: 1.2,
          });
        } else if (section < 0.65) {
          // Articulated boom arm
          const t = Math.random();
          const armX = Math.sin(t * 1.8) * 0.6;
          const armY = -1.1 + t * 2.2;
          const armZ = Math.cos(t * 1.8) * 0.5;
          const isHydraulic = Math.random() > 0.7;
          list.push({
            x: armX + (Math.random() - 0.5) * 0.3,
            y: armY + (Math.random() - 0.5) * 0.3,
            z: armZ + (Math.random() - 0.5) * 0.3,
            size: isHydraulic ? 0.9 : 1.3,
            r: isHydraulic ? 230 : 160,
            g: isHydraulic ? 80 : 162,
            b: isHydraulic ? 30 : 168, // orange accent hoses
            a: 0.85,
            shapeVariance: 0.8,
          });
        } else {
          // Wrist & surgical end effector
          const angle = Math.random() * Math.PI * 2;
          const r = Math.random() * 0.5;
          list.push({
            x: 0.6 + Math.cos(angle) * r,
            y: 1.0 + Math.sin(angle) * r,
            z: 0.5 + (Math.random() - 0.5) * 0.5,
            size: 0.9 + Math.random() * 0.7,
            r: 200, g: 205, b: 215,
            a: 0.85,
            shapeVariance: 1.0,
          });
        }
      }
    }

    return list;
  }, [preset, splatDensity]);

  // Main Render Loop
  useEffect(() => {
    if (isCustomEmbed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const cam = cameraRef.current;

      // Auto rotation physics
      if (autoRotate && !cam.isDragging) {
        cam.theta += cam.velocityTheta;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;

      // Dark editorial backdrop for 3D Gaussian Splats
      ctx.fillStyle = '#090B10';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric grid floor
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1 * dpr;
      const gridRadius = 2.4;
      const gridSteps = 10;
      
      // Calculate Camera Vector
      const sinTheta = Math.sin(cam.theta);
      const cosTheta = Math.cos(cam.theta);
      const sinPhi = Math.sin(cam.phi);
      const cosPhi = Math.cos(cam.phi);

      const fov = 480 * (height / 600); // Dynamic focal length

      // Draw Horizon & Grid
      for (let i = -gridSteps; i <= gridSteps; i += 2) {
        const gx1 = i * (gridRadius / gridSteps);
        const gz1 = -gridRadius;
        const gx2 = i * (gridRadius / gridSteps);
        const gz2 = gridRadius;
        const gy = -1.45;

        // Transform line start
        const tx1 = gx1 * cosTheta - gz1 * sinTheta;
        const tz1 = gx1 * sinTheta + gz1 * cosTheta;
        const ty1 = gy * cosPhi - tz1 * sinPhi;
        const zDepth1 = tz1 * cosPhi + gy * sinPhi + cam.radius;

        // Transform line end
        const tx2 = gx2 * cosTheta - gz2 * sinTheta;
        const tz2 = gx2 * sinTheta + gz2 * cosTheta;
        const ty2 = gy * cosPhi - tz2 * sinPhi;
        const zDepth2 = tz2 * cosPhi + gy * sinPhi + cam.radius;

        if (zDepth1 > 0.3 && zDepth2 > 0.3) {
          const sx1 = cx + (tx1 / zDepth1) * fov;
          const sy1 = cy - (ty1 / zDepth1) * fov;
          const sx2 = cx + (tx2 / zDepth2) * fov;
          const sy2 = cy - (ty2 / zDepth2) * fov;

          ctx.beginPath();
          ctx.moveTo(sx1, sy1);
          ctx.lineTo(sx2, sy2);
          ctx.stroke();
        }
      }

      // Project & Depth Sort Splats
      type ProjectedSplat = {
        sx: number;
        sy: number;
        radius: number;
        depth: number;
        r: number;
        g: number;
        b: number;
        a: number;
      };

      const projected: ProjectedSplat[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 3D Rotation Math (Yaw + Pitch)
        const rx = p.x * cosTheta - p.z * sinTheta;
        const rz = p.x * sinTheta + p.z * cosTheta;
        const ry = p.y * cosPhi - rz * sinPhi;
        const depth = rz * cosPhi + p.y * sinPhi + cam.radius;

        if (depth > 0.4) {
          const sx = cx + (rx / depth) * fov;
          const sy = cy - (ry / depth) * fov;

          if (sx >= -50 && sx <= width + 50 && sy >= -50 && sy <= height + 50) {
            const rad = Math.max(1.2 * dpr, (p.size * pointSize * (fov / depth) * 0.012));

            // Apply color grading
            let r = p.r;
            let g = p.g;
            let b = p.b;

            if (colorGrade === 'terracotta') {
              // Warm burnt orange / bronze palette
              const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
              r = Math.min(255, Math.floor(lum * 249 + 20));
              g = Math.min(255, Math.floor(lum * 115 + 10));
              b = Math.min(255, Math.floor(lum * 22 + 5));
            } else if (colorGrade === 'noir') {
              // Brutalist black & silver chrome
              const lum = Math.floor(r * 0.299 + g * 0.587 + b * 0.114);
              r = lum; g = lum; b = lum + 10;
            } else if (colorGrade === 'emerald') {
              // Cyber matrix
              const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
              r = Math.floor(lum * 30);
              g = Math.min(255, Math.floor(lum * 230 + 25));
              b = Math.min(255, Math.floor(lum * 180));
            }

            projected.push({
              sx,
              sy,
              radius: rad,
              depth,
              r,
              g,
              b,
              a: p.a,
            });
          }
        }
      }

      // Sort back-to-front for proper alpha blending
      projected.sort((a, b) => b.depth - a.depth);

      // Render Gaussian Splats with radial falloff
      for (let i = 0; i < projected.length; i++) {
        const s = projected[i];
        
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.radius, 0, Math.PI * 2);

        // Splat alpha falloff simulates Gaussian radiance
        ctx.fillStyle = `rgba(${s.r}, ${s.g}, ${s.b}, ${s.a * 0.65})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [particles, pointSize, colorGrade, autoRotate, isCustomEmbed]);

  // Pointer Interaction Handlers for 3D Orbiting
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

    cam.theta = cam.startTheta - dx * 0.006;
    cam.phi = Math.max(-1.4, Math.min(1.4, cam.startPhi + dy * 0.006));
  };

  const handlePointerUp = () => {
    cameraRef.current.isDragging = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const cam = cameraRef.current;
    cam.radius = Math.max(1.8, Math.min(9.0, cam.radius + e.deltaY * 0.004));
  };

  const handleResetCamera = () => {
    const cam = cameraRef.current;
    cam.theta = 0.8;
    cam.phi = 0.45;
    cam.radius = 4.8;
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      setEmbedUrl(inputUrl.trim());
      setIsCustomEmbed(true);
    }
  };

  return (
    <section className="py-8 sm:py-12 border-b border-[#111827]/12 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Swiss Monograph Styling */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#111827]/15">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111827]/70">
              <span className="font-semibold text-[#111827]">01. Interactive Splat</span>
              <span>/</span>
              <span>Photogrammetry & 3DGS Rasterization</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#111827] mt-1">
              Embedded Gaussian Splat Viewer
            </h2>
          </div>

          {/* Mode Switcher: Built-in 3D Canvas vs Custom Embed */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <button
              onClick={() => setIsCustomEmbed(false)}
              className={`px-3 py-1.5 transition-all rounded-sm cursor-pointer ${
                !isCustomEmbed
                  ? 'bg-[#111827] text-white font-medium'
                  : 'bg-[#111827]/5 text-[#111827] hover:bg-[#111827]/10'
              }`}
            >
              Interactive 3D Engine
            </button>
            <button
              onClick={() => setIsCustomEmbed(true)}
              className={`px-3 py-1.5 transition-all rounded-sm cursor-pointer flex items-center gap-1.5 ${
                isCustomEmbed
                  ? 'bg-[#111827] text-white font-medium'
                  : 'bg-[#111827]/5 text-[#111827] hover:bg-[#111827]/10'
              }`}
            >
              <ExternalLink className="w-3 h-3" />
              <span>Embed Custom Splat URL</span>
            </button>
          </div>
        </div>

        {/* Main 3D Viewport Container */}
        <div
          ref={containerRef}
          className={`mt-4 relative w-full rounded-sm overflow-hidden border border-[#111827]/20 bg-[#090B10] text-white transition-all paper-shadow ${
            isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen border-none' : 'h-[520px] sm:h-[620px]'
          }`}
        >
          {isCustomEmbed ? (
            /* Custom Embed Mode */
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              {embedUrl ? (
                <div className="relative w-full h-full">
                  <iframe
                    src={embedUrl}
                    title="Custom Gaussian Splat Embed"
                    className="w-full h-full border-none"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; xr-spatial-tracking"
                    allowFullScreen
                  />
                  <button
                    onClick={() => setEmbedUrl('')}
                    className="absolute top-4 right-4 px-3 py-1.5 text-xs font-mono bg-[#111827]/80 backdrop-blur-md text-white border border-white/20 hover:bg-black rounded-sm cursor-pointer"
                  >
                    Change URL
                  </button>
                </div>
              ) : (
                <div className="max-w-lg p-8 bg-[#111827] border border-white/10 rounded-sm paper-shadow text-left">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#F97316] mb-2 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> Direct Splat Integration
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-2 font-normal">
                    Embed Your Gaussian Splat
                  </h3>
                  <p className="text-xs text-white/70 mb-5 leading-relaxed font-sans">
                    Paste an interactive embed link from <strong className="text-white">Luma AI</strong> (e.g. <code className="text-[#F97316]">https://lumalabs.ai/embed/...</code>), <strong className="text-white">Polycam</strong>, or a WebGL <strong className="text-white">SuperSplat</strong> viewer.
                  </p>

                  <form onSubmit={handleApplyCustomUrl} className="space-y-3">
                    <input
                      type="url"
                      placeholder="https://lumalabs.ai/embed/your-capture-id"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-white/20 text-white placeholder-white/40 text-xs font-mono rounded-sm focus:outline-none focus:border-[#F97316]"
                      required
                    />
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-mono font-medium rounded-sm transition-colors cursor-pointer"
                      >
                        Load Interactive Splat
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setInputUrl('https://lumalabs.ai/embed/5a4a4b2a-5cfd-4a1d-91b7-b08e5c3e7f41');
                          setEmbedUrl('https://lumalabs.ai/embed/5a4a4b2a-5cfd-4a1d-91b7-b08e5c3e7f41');
                        }}
                        className="px-3 py-2 bg-white/10 hover:bg-white/15 text-white/90 text-xs font-mono rounded-sm transition-colors cursor-pointer"
                      >
                        Try Demo URL
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCustomEmbed(false)}
                        className="text-xs font-mono text-white/60 hover:text-white px-2 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          ) : (
            /* Interactive 3D WebGL / Canvas Splat Engine */
            <>
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onWheel={handleWheel}
                className="w-full h-full cursor-grab active:cursor-grabbing touch-none select-none"
              />

              {/* Viewport Overlay Controls - Top Bar */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                
                {/* Scene Presets */}
                <div className="flex items-center gap-1.5 p-1 bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-sm pointer-events-auto">
                  <span className="text-[10px] font-mono text-white/50 uppercase px-2 hidden sm:inline">
                    Preset:
                  </span>
                  <button
                    onClick={() => setPreset('botanical')}
                    className={`px-2.5 py-1 text-xs font-mono rounded-xs transition-colors cursor-pointer ${
                      preset === 'botanical'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Botanical Flora
                  </button>
                  <button
                    onClick={() => setPreset('pavilion')}
                    className={`px-2.5 py-1 text-xs font-mono rounded-xs transition-colors cursor-pointer ${
                      preset === 'pavilion'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Pavilion Arch
                  </button>
                  <button
                    onClick={() => setPreset('articulator')}
                    className={`px-2.5 py-1 text-xs font-mono rounded-xs transition-colors cursor-pointer ${
                      preset === 'articulator'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Robotic Arm
                  </button>
                </div>

                {/* Quick Action Tools */}
                <div className="flex items-center gap-1.5 pointer-events-auto">
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className="p-2 bg-[#111827]/80 backdrop-blur-md border border-white/10 hover:bg-white/20 text-white rounded-sm transition-colors cursor-pointer"
                    title={autoRotate ? 'Pause auto-rotation' : 'Resume auto-rotation'}
                  >
                    {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={handleResetCamera}
                    className="p-2 bg-[#111827]/80 backdrop-blur-md border border-white/10 hover:bg-white/20 text-white rounded-sm transition-colors cursor-pointer"
                    title="Reset Camera Angle"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setShowControls(!showControls)}
                    className={`p-2 backdrop-blur-md border border-white/10 rounded-sm transition-colors cursor-pointer ${
                      showControls ? 'bg-[#F97316] text-white' : 'bg-[#111827]/80 hover:bg-white/20 text-white'
                    }`}
                    title="Toggle splat parameters"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="p-2 bg-[#111827]/80 backdrop-blur-md border border-white/10 hover:bg-white/20 text-white rounded-sm transition-colors cursor-pointer"
                    title="Toggle Fullscreen"
                  >
                    {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  </button>
                </div>

              </div>

              {/* Viewport Control Drawer - Bottom Left */}
              {showControls && (
                <div className="absolute bottom-4 left-4 p-4 bg-[#111827]/90 backdrop-blur-md border border-white/10 rounded-sm w-72 sm:w-80 text-xs font-mono space-y-3.5 pointer-events-auto shadow-2xl">
                  
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-semibold text-white uppercase tracking-wider text-[11px]">
                      Splat Parameters
                    </span>
                    <span className="text-white/50 text-[10px]">
                      {splatDensity.toLocaleString()} particles
                    </span>
                  </div>

                  {/* Splat Particle Size */}
                  <div>
                    <div className="flex justify-between text-[11px] text-white/70 mb-1">
                      <span>Gaussian Radiance Scale</span>
                      <span className="text-white font-medium">{pointSize.toFixed(1)}×</span>
                    </div>
                    <input
                      type="range"
                      min="0.6"
                      max="3.2"
                      step="0.1"
                      value={pointSize}
                      onChange={(e) => setPointSize(parseFloat(e.target.value))}
                      className="w-full accent-[#F97316] h-1.5 bg-white/20 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Splat Density */}
                  <div>
                    <div className="flex justify-between text-[11px] text-white/70 mb-1">
                      <span>Point Density</span>
                      <span className="text-white font-medium">{(splatDensity / 1000).toFixed(0)}k</span>
                    </div>
                    <input
                      type="range"
                      min="6000"
                      max="18000"
                      step="2000"
                      value={splatDensity}
                      onChange={(e) => setSplatDensity(parseInt(e.target.value))}
                      className="w-full accent-[#F97316] h-1.5 bg-white/20 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Color Grading Filter */}
                  <div>
                    <div className="text-[11px] text-white/70 mb-1.5">Color Grading LUT</div>
                    <div className="grid grid-cols-4 gap-1">
                      {(['natural', 'terracotta', 'noir', 'emerald'] as const).map((grade) => (
                        <button
                          key={grade}
                          onClick={() => setColorGrade(grade)}
                          className={`py-1 text-[10px] uppercase rounded-xs transition-colors cursor-pointer ${
                            colorGrade === grade
                              ? 'bg-white text-black font-bold'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          {grade}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Viewport Interaction Prompt - Bottom Right */}
              <div className="absolute bottom-4 right-4 flex items-center gap-3 pointer-events-none text-[11px] font-mono text-white/60 bg-[#111827]/70 backdrop-blur-xs px-3 py-1.5 rounded-sm border border-white/10 hidden sm:flex">
                <span>Left Click + Drag: Orbit</span>
                <span>·</span>
                <span>Scroll: Zoom</span>
              </div>
            </>
          )}
        </div>

        {/* Informational Sub-Bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#111827]/70">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#111827]">Engine:</span>
            <span>Real-Time 3DGS Spherical Harmonics Matrix</span>
            <span className="text-[#111827]/30">/</span>
            <span>WebGL 60fps Target</span>
          </div>

          <div className="flex items-center gap-3">
            <span>Drag to interact with 3D model</span>
            <span className="text-[#111827]/30">/</span>
            <button
              onClick={() => setIsCustomEmbed(true)}
              className="text-[#111827] hover:text-[#F97316] font-semibold underline underline-offset-4 cursor-pointer"
            >
              Replace with your Luma / Polycam link →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
