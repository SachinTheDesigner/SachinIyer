export type ProjectCategory = '3d' | 'visuals';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  badge: string; // Bold reference tag e.g. "UK", "DE/IT", "JP", "3D", "EXP"
  format: string; // e.g. "Photogrammetry & Splat", "Octane Cinema 4D", "Spatial Installation"
  context: string; // e.g. "Solo Exhibition", "Commissioned", "Research Lab"
  description: string;
  extendedNotes: string;
  specs: {
    software: string[];
    role: string;
    duration?: string;
    resolution?: string;
  };
  image: string;
  stripColor: 'pink' | 'orange' | 'yellow' | 'concrete' | 'white';
}

export interface BioData {
  artistName: string;
  pronouns: string;
  roleTitle: string;
  bioParagraph: string;
  secondaryText: string;
  disciplines: string[];
  location: string;
  email: string;
  availability: string;
}

export type SplatPresetId = 'botanical' | 'pavilion' | 'articulator';

export interface CameraTelemetry {
  x: number;
  y: number;
  z: number;
  azimuthDeg: number;
  elevationDeg: number;
  distance: number;
  normX: number;
  normY: number;
  normZ: number;
}

export interface SplatConfig {
  preset: SplatPresetId;
  pointSize: number;
  density: number;
  colorGrade: 'natural' | 'noir' | 'terracotta' | 'emerald';
  autoRotate: boolean;
  isCustomEmbed: boolean;
  customEmbedUrl: string;
}
