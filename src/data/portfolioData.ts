import { BioData, Project } from '../types/portfolio';

export const initialBioData: BioData = {
  artistName: 'Alex Thorne',
  pronouns: 'they/he',
  roleTitle: 'Spatial Artist, 3D Designer & Creative Technologist',
  bioParagraph:
    'Working at the intersection of photogrammetric Gaussian splatting, brutalist spatial architecture, and generative computational simulations. Exploring how ephemeral physical artifacts translate into hyper-tangible virtual matter.',
  secondaryText:
    'Currently accepting select architectural commissions, interactive stage visual directions, and spatial computing research collaborations.',
  disciplines: ['Gaussian Splatting', 'Real-Time 3D', 'Spatial Environments', 'Generative Shaders', 'Creative Direction'],
  location: 'Zurich / London / Remote',
  email: 'studio@thorne-spatial.art',
  availability: 'Available Q3 2026',
};

export const portfolioProjects: Project[] = [
  // --- 3D WORK ---
  {
    id: 'calathea-splat',
    title: 'Botanical Radiance: Calathea Splat Archive',
    category: '3d',
    year: '2026',
    badge: '3D/CH',
    format: '3D Gaussian Splatting & Point Cloud Capture',
    context: 'Natural History Specimen Digitization Study',
    description:
      'High-fidelity 3D Gaussian Splat reconstruction of living tropical Calathea specimen captured with 180 multi-spectral exposures. Demonstrating sub-millimeter vein fidelity and translucent subsurface light scattering.',
    extendedNotes:
      'Trained using 3DGS pipeline with spherical harmonics order 3, pruned to 1.8M splats for 60fps WebGL real-time rasterization. Showcased at the Kunsthaus Zurich Spatial Archive.',
    specs: {
      software: ['3DGS', 'Nerfstudio', 'Blender', 'TouchDesigner'],
      role: 'Photogrammetry Lead & 3D Artist',
      resolution: '1.8M Gaussian Splats',
    },
    image: '/src/assets/images/project_3d_botanical_splat_1791641140667.jpg',
    stripColor: 'pink',
  },
  {
    id: 'monolith-pavilion',
    title: 'Cantilever Coastal Pavilion: Monolith 04',
    category: '3d',
    year: '2025',
    badge: 'ARCH/UK',
    format: 'Brutalist Concrete & Chrome Spatial Study',
    context: 'Architectural Monograph & CGI Film',
    description:
      'Monumental coastal pavilion suspended over Nordic basalt rock formations. Combines cast-in-place board-marked concrete with mirror-polished chrome columns reflecting sunset marine horizons.',
    extendedNotes:
      'Exploration of atmospheric horizon light and monumental scale. Shaded using anisotropic micro-surface metal roughness and procedural concrete weathering maps.',
    specs: {
      software: ['Unreal Engine 5.4', 'Houdini', 'Octane Render', 'Cinema 4D'],
      role: 'Environment Design & Lighting Artist',
      resolution: '8K Render Pipeline',
    },
    image: '/src/assets/images/project_3d_spatial_monolith_1791641126872.jpg',
    stripColor: 'concrete',
  },
  {
    id: 'mk-articulator',
    title: 'Aethereal Dynamics: MK-IV Articulated Joint',
    category: '3d',
    year: '2025',
    badge: 'IND/DE',
    format: 'Hard-Surface Mechanical Engineering Concept',
    context: 'Speculative Robotics & Kinetic Sculpture',
    description:
      'Precision robotic articulator sculpted with brushed aerospace titanium, carbon fiber hydraulic lines, and ceramic micro-bearings. Built for high-torque surgical teleoperation concepts.',
    extendedNotes:
      'Fully rigged kinematic hierarchy featuring dual-axis torque sensors, internally routed pressure lines, and high-tolerance bevel gears.',
    specs: {
      software: ['Plasticity CAD', 'Substance Painter', 'Blender Cycles', 'Marmoset Toolbag'],
      role: 'Industrial Concept & Hard-Surface Modeler',
      resolution: '4.2M Quads / SubD Topology',
    },
    image: '/src/assets/images/project_3d_cyber_mech_1791641154141.jpg',
    stripColor: 'orange',
  },

  // --- VISUALS AND EXPERIENCE ---
  {
    id: 'synaptic-ribbons',
    title: 'Volumetric Resonance: Tate Turbine Installation',
    category: 'visuals',
    year: '2026',
    badge: 'EXP/UK',
    format: 'Spatial Light Sculpture & Multi-Channel Laser Haze',
    context: 'Commissioned Public Gallery Exhibition',
    description:
      'Large-scale spatial light installation featuring thirty-two synchronized laser ribbon projectors casting mathematical interference patterns through volumetric atmospheric haze.',
    extendedNotes:
      'Driven by an interactive tracking matrix responding to visitor pedestrian movement and ambient architectural resonance. Over 140,000 visitors experienced across 6 weeks.',
    specs: {
      software: ['TouchDesigner', 'Pangolin Beyond', 'Ableton Live OSC', 'DMX / Art-Net'],
      role: 'Creative Technologist & Spatial Director',
      duration: 'Site-Specific / Continuous Runtime',
    },
    image: '/src/assets/images/project_exp_light_installation_1791641165379.jpg',
    stripColor: 'yellow',
  },
  {
    id: 'chromatic-collision',
    title: 'Iridescent Viscosity: Fluid Dynamics Suite',
    category: 'visuals',
    year: '2025',
    badge: 'VFX/JP',
    format: 'High-Viscosity Multiphase Fluid Simulation',
    context: 'Tokyo Media Arts Biennale / Audio-Reactive Reel',
    description:
      'Non-Newtonian fluid collision study exploring chromatic surface dispersion, turbulent surface tension folds, and micro-droplet detachment under acoustic pressure waves.',
    extendedNotes:
      'Simulated via customized FLIP solver in Houdini with 45 million voxel grid resolution. Materials render thin-film optical interference with wavelength-dependent index of refraction.',
    specs: {
      software: ['Houdini FLIP', 'Karma XPU', 'Redshift', 'Nuke'],
      role: 'Simulation TD & Shader Artist',
      resolution: '4K 120fps Master',
    },
    image: '/src/assets/images/project_exp_fluid_simulation_1791641175489.jpg',
    stripColor: 'pink',
  },
  {
    id: 'echo-chamber-pavilion',
    title: 'Interferometry 03: Sonic Membrane Projection',
    category: 'visuals',
    year: '2024',
    badge: 'LIVE/DE',
    format: 'Generative Real-Time Scenography & Projection Mapping',
    context: 'Berlin Atonal Performance Scenography',
    description:
      'Real-time generative projection array mapped across architectural brutalist planes, generating kinetic moiré topologies responsive to sub-bass low frequencies.',
    extendedNotes:
      'Custom HLSL and GLSL compute shaders running at 120fps with zero frame latency. Direct integration with modular synth CV-to-MIDI converters.',
    specs: {
      software: ['Notch', 'TouchDesigner', 'Resolume Arena', 'Disguise vx4'],
      role: 'Scenographer & Visual Director',
      duration: '75 min Live Performance',
    },
    image: '/src/assets/images/project_3d_spatial_monolith_1791641126872.jpg',
    stripColor: 'white',
  },
];
