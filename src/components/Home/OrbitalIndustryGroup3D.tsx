import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  ShoppingCart,
  Scale,
  Landmark,
  Home as HomeIcon,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Truck,
  Building,
  Hotel,
  Zap,
  LucideIcon
} from 'lucide-react';

export interface IndustryItem {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  radius: number;      // Distance from center
  speed: number;       // Orbital speed modifier
  initialAngle: number; // In radians
  yOffset: number;     // Vertical variance in 3D space
  color: string;       // Primary color hex or CSS
  glowColor: string;   // Hex glow
}

const DEFAULT_INDUSTRIES: IndustryItem[] = [
  // --- ORBIT 1: INNER RING (Radius 2.7, 3 Industries @ 0°, 120°, 240°) ---
  {
    id: 'saas',
    name: 'SaaS & Tech',
    icon: Cpu,
    description: 'Multi-tenant cloud architecture, subscription engines, and developer SDKs.',
    radius: 2.7,
    speed: 0.10,
    initialAngle: 0,
    yOffset: 0,
    color: '#06B6D4',
    glowColor: '#22D3EE'
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: Landmark,
    description: 'Neobanking infrastructure, fraud prevention ML, and PCI-DSS compliance.',
    radius: 2.7,
    speed: 0.10,
    initialAngle: (2 * Math.PI) / 3, // 120°
    yOffset: 0,
    color: '#10B981',
    glowColor: '#34D399'
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: HeartPulse,
    description: 'HIPAA-compliant EHR systems, telemedicine portals, and patient analytics.',
    radius: 2.7,
    speed: 0.10,
    initialAngle: (4 * Math.PI) / 3, // 240°
    yOffset: 0,
    color: '#F43F5E',
    glowColor: '#FB7185'
  },

  // --- ORBIT 2: MID-INNER RING (Radius 3.9, 3 Industries @ 30°, 150°, 270°) ---
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    icon: ShoppingCart,
    description: 'Omnichannel platforms, headless commerce, inventory AI, and payment gateways.',
    radius: 3.9,
    speed: 0.10,
    initialAngle: (30 * Math.PI) / 180, // 30°
    yOffset: 0,
    color: '#3B82F6',
    glowColor: '#60A5FA'
  },
  {
    id: 'edtech',
    name: 'EdTech',
    icon: GraduationCap,
    description: 'LMS platforms, virtual classrooms, gamified modules, and AI grading tools.',
    radius: 3.9,
    speed: 0.10,
    initialAngle: (150 * Math.PI) / 180, // 150°
    yOffset: 0,
    color: '#A855F7',
    glowColor: '#C084FC'
  },
  {
    id: 'government',
    name: 'Government',
    icon: Building,
    description: 'E-governance portals, citizen service apps, and high-security data vaults.',
    radius: 3.9,
    speed: 0.10,
    initialAngle: (270 * Math.PI) / 180, // 270°
    yOffset: 0,
    color: '#3B82F6',
    glowColor: '#93C5FD'
  },

  // --- ORBIT 3: MID-OUTER RING (Radius 5.1, 3 Industries @ 60°, 180°, 300°) ---
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    description: 'IoT telemetry dashboards, predictive maintenance, and supply chain tracking.',
    radius: 5.1,
    speed: 0.10,
    initialAngle: (60 * Math.PI) / 180, // 60°
    yOffset: 0,
    color: '#F97316',
    glowColor: '#FB923C'
  },
  {
    id: 'legal',
    name: 'Legal & Consulting',
    icon: Scale,
    description: 'Document automation, client portals, AI contract analysis, and compliance engines.',
    radius: 5.1,
    speed: 0.10,
    initialAngle: (180 * Math.PI) / 180, // 180°
    yOffset: 0,
    color: '#F59E0B',
    glowColor: '#FBBF24'
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    icon: Hotel,
    description: 'Booking engines, GDS integrations, and personalized itinerary platforms.',
    radius: 5.1,
    speed: 0.10,
    initialAngle: (300 * Math.PI) / 180, // 300°
    yOffset: 0,
    color: '#38BDF8',
    glowColor: '#7DD3FC'
  },

  // --- ORBIT 4: OUTER RING (Radius 6.3, 3 Industries @ 90°, 210°, 330°) ---
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    icon: Truck,
    description: 'Fleet tracking, route optimization, real-time dispatching, and warehouse AI.',
    radius: 6.3,
    speed: 0.10,
    initialAngle: (90 * Math.PI) / 180, // 90°
    yOffset: 0,
    color: '#8B5CF6',
    glowColor: '#A78BFA'
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    icon: HomeIcon,
    description: 'PropTech platforms, 3D virtual tours, tenant portals, and MLS integrations.',
    radius: 6.3,
    speed: 0.10,
    initialAngle: (210 * Math.PI) / 180, // 210°
    yOffset: 0,
    color: '#EF4444',
    glowColor: '#F87171'
  },
  {
    id: 'energy',
    name: 'Energy & Utilities',
    icon: Zap,
    description: 'Smart grid management, renewable energy dashboards, and utility telemetry.',
    radius: 6.3,
    speed: 0.10,
    initialAngle: (330 * Math.PI) / 180, // 330°
    yOffset: 0,
    color: '#EAB308',
    glowColor: '#FDE047'
  }
];

// Single Orbital Node Component
interface OrbitalNodeProps {
  item: IndustryItem;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  onSelect: (item: IndustryItem) => void;
  isAnyHovered: boolean;
}

function OrbitalNode({ item, hoveredId, setHoveredId, onSelect, isAnyHovered }: OrbitalNodeProps) {
  const meshRef = useRef<THREE.Group>(null!);
  const currentAngle = useRef(item.initialAngle);
  const currentScale = useRef(1);

  const isHovered = hoveredId === item.id;
  const Icon = item.icon;

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth, gentle orbital rotation. Slows down uniformly on hover for easy clicking
    const speedFactor = isAnyHovered ? 0.25 : 1.0;
    currentAngle.current += delta * item.speed * speedFactor;

    // Calculate exact orbital coordinates on the ring plane
    const x = Math.cos(currentAngle.current) * item.radius;
    const z = Math.sin(currentAngle.current) * item.radius;
    const y = 0; // Pure, clean orbit along the ring line!

    meshRef.current.position.set(x, y, z);

    // Target scale calculation on hover
    const targetScale = isHovered ? 1.35 : isAnyHovered ? 0.9 : 1.0;
    currentScale.current = THREE.MathUtils.lerp(currentScale.current, targetScale, delta * 8);
    meshRef.current.scale.setScalar(currentScale.current);
  });

  return (
    <group ref={meshRef}>
      {/* 3D Glowing Sphere Base */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId(item.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredId(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(item);
        }}
      >
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color={isHovered ? item.glowColor : item.color}
          emissive={isHovered ? item.glowColor : item.color}
          emissiveIntensity={isHovered ? 2.2 : 0.7}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Pulsing Aura Ring on Hover */}
      {isHovered && (
        <mesh>
          <ringGeometry args={[0.3, 0.36, 32]} />
          <meshBasicMaterial
            color={item.glowColor}
            side={THREE.DoubleSide}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}

      {/* HTML Icon & Badge Overlay */}
      <Html
        position={[0, 0, 0]}
        center
        distanceFactor={10}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: 'auto' }}
      >
        <div
          onMouseEnter={() => setHoveredId(item.id)}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => onSelect(item)}
          className={`flex flex-col items-center cursor-pointer select-none transition-all duration-300 ${
            isHovered ? 'scale-125 z-50' : 'scale-100 hover:scale-110'
          }`}
        >
          {/* Icon Orb */}
          <div
            className={`w-8 h-8 sm:w-10 sm:h-11 rounded-full flex items-center justify-center border shadow-lg transition-all duration-300 ${
              isHovered
                ? 'bg-blue-600 text-white border-blue-300 shadow-blue-500/50 ring-4 ring-blue-400/30'
                : 'bg-slate-900/85 backdrop-blur-md text-slate-100 border-slate-700 hover:border-slate-500'
            }`}
            style={{
              boxShadow: isHovered ? `0 0 20px ${item.glowColor}` : '0 4px 12px rgba(0,0,0,0.3)'
            }}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md" />
          </div>

          {/* Industry Name Pill */}
          <div
            className={`mt-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-tight whitespace-nowrap transition-all duration-300 shadow-md border ${
              isHovered
                ? 'bg-blue-600 text-white border-blue-400 scale-105'
                : 'bg-slate-900/90 text-slate-200 border-slate-700/80'
            }`}
          >
            {item.name}
          </div>
        </div>
      </Html>
    </group>
  );
}

// Concentric Orbital Ring Planes (Radii: 2.7, 3.9, 5.1, 6.3 matching the 4 orbits)
function OrbitalRings() {
  return (
    <group>
      {/* Orbit 1: Inner Ring (Radius 2.7) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.68, 2.72, 128]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Orbit 2: Mid-Inner Ring (Radius 3.9) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.88, 3.92, 128]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Orbit 3: Mid-Outer Ring (Radius 5.1) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.08, 5.12, 128]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Orbit 4: Outer Ring (Radius 6.3) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[6.28, 6.32, 128]} />
        <meshBasicMaterial color="#EAB308" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Central 3D Core Sphere with SMANV Brand
function CentralCore({ hoveredItem }: { hoveredItem: IndustryItem | null }) {
  const coreRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={coreRef}>
      {/* Central Core Glowing Mesh */}
      <mesh>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial
          color={hoveredItem ? hoveredItem.glowColor : '#2563EB'}
          emissive={hoveredItem ? hoveredItem.color : '#1D4ED8'}
          emissiveIntensity={hoveredItem ? 1.8 : 1.0}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Outer Glass Shell */}
      <mesh scale={1.15}>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshPhysicalMaterial
          color="#60A5FA"
          transparent
          opacity={0.25}
          roughness={0.1}
          transmission={0.8}
          thickness={0.5}
        />
      </mesh>

      {/* Central HTML Logo Badge */}
      <Html center position={[0, 0, 0]} distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center border-2 border-blue-400 select-none">
          <span className="text-2xl font-black text-blue-700 tracking-tighter leading-none">
            S
          </span>
          <span className="text-[8px] font-extrabold text-slate-600 tracking-widest uppercase mt-0.5">
            SMANV
          </span>
        </div>
      </Html>
    </group>
  );
}

// Dynamic Responsive Camera Rig for Mobile Optimization
function ResponsiveCameraRig() {
  const { camera, size } = useThree();

  useFrame(() => {
    const isMobile = size.width < 640;
    const isTablet = size.width >= 640 && size.width < 1024;

    // Adjust camera distance z and elevation y based on screen width
    const targetZ = isMobile ? 14.5 : isTablet ? 11.5 : 9.5;
    const targetY = isMobile ? 3.5 : isTablet ? 2.5 : 2.0;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.updateProjectionMatrix();
  });

  return null;
}

// Main Orbital Scene inside Canvas
interface SceneProps {
  industries: IndustryItem[];
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  onSelect: (item: IndustryItem) => void;
}

function Scene({ industries, hoveredId, setHoveredId, onSelect }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const hoveredItem = useMemo(() => industries.find((i) => i.id === hoveredId) || null, [industries, hoveredId]);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle parallax tilt
    const { x, y } = state.pointer;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.2, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.15, 0.05);
  });

  return (
    <group ref={groupRef}>
      <ResponsiveCameraRig />
      <ambientLight intensity={0.9} />
      <directionalLight position={[10, 15, 10]} intensity={1.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#3B82F6" />

      <Sparkles count={50} scale={12} size={2.2} speed={0.3} color="#60A5FA" opacity={0.5} />

      <CentralCore hoveredItem={hoveredItem} />

      {/* Shared Orbital Plane tilted at a comfortable 3D angle */}
      <group rotation={[Math.PI / 6, 0, 0]}>
        <OrbitalRings />

        {/* Render Dynamic Industry Nodes */}
        {industries.map((item) => (
          <OrbitalNode
            key={item.id}
            item={item}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            onSelect={onSelect}
            isAnyHovered={hoveredId !== null}
          />
        ))}
      </group>
    </group>
  );
}

// React Class Error Boundary for 3D Canvas Safety
class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('3D Orbital Canvas encountered an error, rendering fallback:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
export interface OrbitalIndustryGroupProps {
  industries?: IndustryItem[];
  onSelectIndustry?: (industry: IndustryItem) => void;
  className?: string;
}

export default function OrbitalIndustryGroup({
  industries = DEFAULT_INDUSTRIES,
  onSelectIndustry,
  className = ''
}: OrbitalIndustryGroupProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem>(industries[0]);

  const handleSelect = (item: IndustryItem) => {
    setSelectedIndustry(item);
    if (onSelectIndustry) {
      onSelectIndustry(item);
    }
  };

  const activeDisplay = useMemo(
    () => industries.find((i) => i.id === hoveredId) || selectedIndustry,
    [industries, hoveredId, selectedIndustry]
  );

  return (
    <div className={`w-full relative bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl p-4 sm:p-8 text-white ${className}`}>
      {/* Background Ambient Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-4">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-widest inline-block mb-3">
          3D Interactive Industry Orbit
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          Solutions Across Every Industry
        </h2>
        <p className="mt-2 text-slate-400 text-xs sm:text-sm leading-relaxed">
          Hover or tap on any orbital sector node to explore specialized capabilities and architecture.
        </p>
      </div>

      {/* Quick Mobile Sector Selector Bar */}
      <div className="relative z-10 flex sm:hidden overflow-x-auto gap-2 pb-2 mb-2 no-scrollbar">
        {industries.map((ind) => {
          const Icon = ind.icon;
          const isActive = activeDisplay.id === ind.id;
          return (
            <button
              key={ind.id}
              onClick={() => handleSelect(ind)}
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 shrink-0 border transition-all ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                  : 'bg-slate-900/90 text-slate-300 border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{ind.name}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Canvas Container */}
      <div className="relative w-full h-[380px] xs:h-[420px] sm:h-[500px]">
        <CanvasErrorBoundary
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl w-full">
                {industries.map((ind) => {
                  const Icon = ind.icon;
                  const isActive = activeDisplay.id === ind.id;
                  return (
                    <button
                      key={ind.id}
                      onClick={() => handleSelect(ind)}
                      onMouseEnter={() => setHoveredId(ind.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-blue-600/30 border-blue-400 text-white scale-105 shadow-lg'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <Icon className="w-6 h-6 text-blue-400" />
                      <span className="text-xs font-semibold">{ind.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 2, 9.5], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
              <Scene
                industries={industries}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
                onSelect={handleSelect}
              />
            </Float>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 3}
              rotateSpeed={0.5}
            />
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      {/* Active Industry Detail Card Drawer */}
      {activeDisplay && (
        <div className="relative z-10 mt-2 p-4 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg"
              style={{ backgroundColor: activeDisplay.color }}
            >
              <activeDisplay.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{activeDisplay.name}</h3>
                {hoveredId === activeDisplay.id && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    Hovered
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-snug">
                {activeDisplay.description}
              </p>
            </div>
          </div>

          <button
            onClick={() => handleSelect(activeDisplay)}
            className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 shrink-0 cursor-pointer"
          >
            Explore {activeDisplay.name} →
          </button>
        </div>
      )}
    </div>
  );
}
