import React, { useRef, Component, ErrorInfo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Sparkles, Line } from '@react-three/drei';
import * as THREE from 'three';
import {
  Smartphone,
  Cloud,
  ShieldCheck,
  Cpu,
  TrendingUp,
  Code,
  Laptop,
  FileText
} from 'lucide-react';

// Error Boundary for WebGL canvas
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('WebGL Hero3D Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface ServiceNode {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  glowColor: string;
}

export const HERO_SERVICES: ServiceNode[] = [
  {
    id: 'ai-core',
    name: 'AI & Machine Learning',
    icon: Cpu,
    color: '#00E5FF',
    glowColor: 'rgba(0, 229, 255, 0.85)'
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    icon: ShieldCheck,
    color: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.85)'
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    icon: TrendingUp,
    color: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.85)'
  },
  {
    id: 'software-qa',
    name: 'Software QA',
    icon: Laptop,
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.85)'
  },
  {
    id: 'mobile-dev',
    name: 'Mobile Development',
    icon: Smartphone,
    color: '#6366F1',
    glowColor: 'rgba(99, 102, 241, 0.85)'
  },
  {
    id: 'gcc-services',
    name: 'GCC Services',
    icon: FileText,
    color: '#8B5CF6',
    glowColor: 'rgba(139, 92, 246, 0.85)'
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    icon: Code,
    color: '#00E5FF',
    glowColor: 'rgba(0, 229, 255, 0.85)'
  },
  {
    id: 'cloud-solutions',
    name: 'Cloud Solutions',
    icon: Cloud,
    color: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.85)'
  }
];

// Center Glass AI Core Sphere with SMANV Logo inside
function AICore() {
  const coreGroupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y = time * 0.2;
      coreGroupRef.current.position.y = Math.sin(time * 1.5) * 0.08;
    }

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.x = time * 0.25;
      outerSphereRef.current.rotation.z = time * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.6;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = time * 0.8;
    }
  });

  return (
    <group ref={coreGroupRef}>
      {/* Outer Glass Orb Sphere */}
      <mesh ref={outerSphereRef}>
        <sphereGeometry args={[1.15, 64, 64]} />
        <meshPhysicalMaterial
          color="#00E5FF"
          transmission={0.92}
          roughness={0.08}
          thickness={1.3}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Center SMANV Logo */}
      <Html center transform={false} zIndexRange={[100, 0]}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center p-2 bg-slate-950/70 border border-cyan-400/60 backdrop-blur-md shadow-[0_0_30px_rgba(0,229,255,0.8)] pointer-events-none">
          <img
            src="/logo.png"
            alt="SMANV IT"
            className="w-full h-auto object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
            draggable={false}
          />
        </div>
      </Html>

      {/* Center Point Lights */}
      <pointLight color="#00E5FF" intensity={4} distance={6} />
      <pointLight color="#8B5CF6" intensity={2.5} distance={4} />

      {/* Concentric Holographic Circles */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.35, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.8} />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.55, 0.012, 16, 64]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.65} />
      </mesh>

      <mesh ref={ring3Ref}>
        <torusGeometry args={[1.75, 0.01, 16, 64]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.5} />
      </mesh>

      {/* Center Cosmic Sparkles */}
      <Sparkles count={35} scale={2.5} size={2.5} speed={0.8} opacity={0.85} color="#00E5FF" />
    </group>
  );
}

// Glowing Connection Line from Center Core to Node
interface ConnectionLineProps {
  service: ServiceNode;
  nodePosition: [number, number, number];
  index: number;
}

function ConnectionLine({ service, nodePosition, index }: ConnectionLineProps) {
  const pulseMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pulseMeshRef.current) {
      const progress = (time * 1.4 + index * 0.35) % 1.0;
      const x = nodePosition[0] * progress;
      const y = nodePosition[1] * progress;
      const z = nodePosition[2] * progress;
      pulseMeshRef.current.position.set(x, y, z);
    }
  });

  return (
    <group>
      <Line
        points={[[0, 0, 0], nodePosition]}
        color="#00E5FF"
        lineWidth={1.6}
        transparent
        opacity={0.5}
      />
      <mesh ref={pulseMeshRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={service.color} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

// Orbiting Node Component
interface OrbitNodeProps {
  service: ServiceNode;
  index: number;
  total: number;
  orbitRadius: number;
}

function OrbitNode({
  service,
  index,
  total,
  orbitRadius
}: OrbitNodeProps) {
  const nodeGroupRef = useRef<THREE.Group>(null);
  const currentPos = useRef<[number, number, number]>([0, 0, 0]);

  const IconComponent = service.icon;

  // Equal distribution around orbit
  const baseAngle = Math.PI / 2 - (index / total) * Math.PI * 2;

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Continuous smooth rotation around the orbit
    const speed = 0.22;
    const angle = baseAngle + time * speed;

    const x = Math.cos(angle) * orbitRadius;
    const y = Math.sin(angle) * orbitRadius;
    const z = Math.sin(time * 2 + index) * 0.08;

    if (nodeGroupRef.current) {
      nodeGroupRef.current.position.set(x, y, z);
    }

    currentPos.current = [x, y, z];
  });

  return (
    <group>
      <ConnectionLine
        service={service}
        nodePosition={currentPos.current}
        index={index}
      />

      <group ref={nodeGroupRef}>
        <Html center transform={false} zIndexRange={[100, 0]}>
          <div className="pointer-events-none select-none relative">
            {/* Circular Glass Icon Badge matching uploaded reference */}
            <div
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 backdrop-blur-xl transition-all relative bg-slate-950/80 border-cyan-500/70"
              style={{
                boxShadow: `0 0 20px ${service.glowColor}, inset 0 0 10px rgba(255,255,255,0.2)`
              }}
            >
              {/* Pulsing Outer Glow */}
              <div
                className="absolute -inset-1 rounded-full opacity-40 blur-sm animate-pulse"
                style={{ backgroundColor: service.color }}
              />

              {/* Icon */}
              <IconComponent
                className="w-5 h-5 sm:w-7 sm:h-7 relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] text-white"
              />
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

// Main 3D Canvas Scene
function MainScene() {
  const { size } = useThree();
  const isMobile = size.width < 640;
  const isTablet = size.width >= 640 && size.width < 1024;

  const orbitRadius = isMobile ? 2.3 : isTablet ? 2.9 : 3.4;

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[10, 10, 10]} intensity={2.2} color="#FFFFFF" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#00E5FF" />
      <pointLight position={[10, -10, 10]} intensity={1.2} color="#A855F7" />

      {/* Main Facing Circular Orbit Ring (XY Plane) */}
      <mesh position={[0, 0, 0]}>
        <ringGeometry args={[orbitRadius - 0.025, orbitRadius + 0.025, 128]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer Subtle Orbit Guide Ring */}
      <mesh position={[0, 0, -0.05]}>
        <ringGeometry args={[orbitRadius * 1.22 - 0.015, orbitRadius * 1.22 + 0.015, 128]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Center AI Core with SMANV Logo */}
      <AICore />

      {/* 8 Orbiting Circular Icon Nodes */}
      {HERO_SERVICES.map((service, index) => (
        <OrbitNode
          key={service.id}
          service={service}
          index={index}
          total={HERO_SERVICES.length}
          orbitRadius={orbitRadius}
        />
      ))}

      {/* Ambient Cosmic Sparkles */}
      <Sparkles
        count={isMobile ? 35 : 70}
        scale={8}
        size={2.2}
        speed={0.5}
        opacity={0.7}
        color="#00E5FF"
      />
    </>
  );
}

// Main Component Export - Borderless & Seamless Overlay Sticking Directly to Hero Background
export default function Hero3DAnimation() {
  return (
    <div className="relative w-full h-[420px] xs:h-[480px] sm:h-[540px] lg:h-[600px] flex items-center justify-center bg-transparent border-0 shadow-none pointer-events-none select-none">
      {/* 3D R3F Canvas Container */}
      <div className="relative w-full h-full bg-transparent">
        <CanvasErrorBoundary
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300 pointer-events-none bg-transparent">
              <div className="w-16 h-16 rounded-full bg-slate-900 border border-cyan-400 p-2 flex items-center justify-center">
                <img src="/logo.png" alt="SMANV IT" className="w-full h-auto" />
              </div>
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 0, 6.8], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            className="w-full h-full pointer-events-none bg-transparent"
          >
            <MainScene />
          </Canvas>
        </CanvasErrorBoundary>
      </div>
    </div>
  );
}
