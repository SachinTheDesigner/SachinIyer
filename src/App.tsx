/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { initialBioData, portfolioProjects } from './data/portfolioData';
import { BioData, CameraTelemetry, Project, ProjectCategory } from './types/portfolio';
import { FullscreenSplatBackground } from './components/FullscreenSplatBackground';
import { TopBar } from './components/TopBar';
import { HeroBio } from './components/HeroBio';
import { TabNav } from './components/TabNav';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectModal } from './components/ProjectModal';
import { BioEditorModal } from './components/BioEditorModal';
import { Footer } from './components/Footer';

export default function App() {
  // Bio Data with LocalStorage Persistence
  const [bio, setBio] = useState<BioData>(() => {
    try {
      const saved = localStorage.getItem('portfolio_user_bio');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return initialBioData;
  });

  // Real-Time Camera Telemetry synced with 3D Gaussian Splat
  const [telemetry, setTelemetry] = useState<CameraTelemetry>({
    x: 1.48,
    y: 0.52,
    z: 4.54,
    azimuthDeg: 48,
    elevationDeg: 18,
    distance: 4.8,
    normX: 0.3,
    normY: 0.1,
    normZ: 0.94,
  });

  // Tab State: '3d' vs 'visuals'
  const [activeTab, setActiveTab] = useState<ProjectCategory>('3d');

  // Modal States
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isBioEditorOpen, setIsBioEditorOpen] = useState<boolean>(false);

  const projectsSectionRef = useRef<HTMLDivElement>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  const handleSaveBio = (updatedBio: BioData) => {
    setBio(updatedBio);
    try {
      localStorage.setItem('portfolio_user_bio', JSON.stringify(updatedBio));
    } catch {
      // ignore
    }
  };

  const handleNavigateToTab = (tab: ProjectCategory) => {
    setActiveTab(tab);
    projectsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentProjects = portfolioProjects.filter((p) => p.category === activeTab);
  const count3D = portfolioProjects.filter((p) => p.category === '3d').length;
  const countVisuals = portfolioProjects.filter((p) => p.category === 'visuals').length;

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = currentProjects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex >= 0 && currentIndex < currentProjects.length - 1) {
      setSelectedProject(currentProjects[currentIndex + 1]);
    } else {
      setSelectedProject(currentProjects[0]);
    }
  };

  const handlePrevProject = () => {
    if (!selectedProject) return;
    const currentIndex = currentProjects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex > 0) {
      setSelectedProject(currentProjects[currentIndex - 1]);
    } else {
      setSelectedProject(currentProjects[currentProjects.length - 1]);
    }
  };

  const handleResetCamera = () => {
    if (resetCameraRef.current) {
      resetCameraRef.current();
    }
  };

  return (
    <div className="relative min-h-screen text-[#F3F4F6] flex flex-col font-sans bg-black selection:bg-[#F97316]/25 selection:text-white">
      
      {/* 1. Fullscreen Interactive 3D Gaussian Splat Background - Accessible & interactive on load */}
      <FullscreenSplatBackground
        onTelemetryChange={setTelemetry}
        onResetRef={resetCameraRef}
      />

      {/* 2. Top Bar - Strictly menu icon on the side */}
      <TopBar
        artistName={bio.artistName}
        onOpenBioEditor={() => setIsBioEditorOpen(true)}
        onNavigateToTab={handleNavigateToTab}
        currentTab={activeTab}
      />

      {/* 3. Floating Content Canvas */}
      <main className="flex-1 z-10 pointer-events-none">
        
        {/* Landing Hero (Image 2): Bottom-Left Bold Name + Live XYZ Axis Indicator + Intro Bio */}
        <div className="pointer-events-auto">
          <HeroBio
            bio={bio}
            telemetry={telemetry}
            onEditBio={() => setIsBioEditorOpen(true)}
            onResetView={handleResetCamera}
          />
        </div>

        {/* Project Section (Image 1): Section Headers + Minimalist Industrial Tabs + Grid */}
        <div ref={projectsSectionRef} className="max-w-7xl mx-auto px-6 sm:px-8 pointer-events-auto">
          
          {/* Tab 1: [01] 3D WORK  |  Tab 2: [02] VISUALS AND EXPERIENCE */}
          <TabNav
            activeTab={activeTab}
            onSelectTab={(tab) => setActiveTab(tab)}
            count3D={count3D}
            countVisuals={countVisuals}
          />

          {/* Grid of Photos with Information Below */}
          <ProjectGrid
            projects={currentProjects}
            onSelectProject={(project) => setSelectedProject(project)}
          />

        </div>
      </main>

      {/* 4. Minimalist Colophon Footer */}
      <div className="pointer-events-auto z-10">
        <Footer
          bio={bio}
          onOpenBioEditor={() => setIsBioEditorOpen(true)}
        />
      </div>

      {/* Fullscreen Media Inspection Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNext={handleNextProject}
        onPrev={handlePrevProject}
      />

      {/* Artist Bio Customizer Modal */}
      <BioEditorModal
        isOpen={isBioEditorOpen}
        currentBio={bio}
        onSave={handleSaveBio}
        onClose={() => setIsBioEditorOpen(false)}
      />

    </div>
  );
}
