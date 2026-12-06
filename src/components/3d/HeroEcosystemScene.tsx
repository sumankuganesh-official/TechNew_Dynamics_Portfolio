import { Component, Suspense, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function EcosystemCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const { camera, pointer } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollRatio =
      typeof window !== 'undefined'
        ? Math.min(1, window.scrollY / Math.max(window.innerHeight, 1))
        : 0;

    if (!reducedMotion) {
      if (groupRef.current) {
        groupRef.current.rotation.y += delta * 0.14;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          pointer.y * 0.18 + scrollRatio * 0.25,
          0.05,
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -pointer.x * 0.14,
          0.05,
        );
      }

      if (innerCoreRef.current) {
        innerCoreRef.current.rotation.y -= delta * 0.35;
        innerCoreRef.current.rotation.x += delta * 0.2;
      }

      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.28;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.22;
      if (ring3Ref.current) ring3Ref.current.rotation.z += delta * 0.18;

      // Smooth camera zoom-in on load + scroll-triggered zoom transition
      const targetZ = 6.2 - Math.min(0.6, t * 0.25) + scrollRatio * 2.2;
      const targetX = pointer.x * 0.38;
      const targetY = pointer.y * 0.28 - scrollRatio * 0.6;

      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.045);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.045);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.045);
      camera.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.4}
      >
        {/* Outer wireframe geodesic shell */}
        <mesh>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.65}
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Inner luminous tech core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.85}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>

        {/* Division 01 Orbit: Medical Hardware (Cyan) */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
          />
          <mesh position={[2.05, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={1.5}
            />
          </mesh>
        </mesh>

        {/* Division 02 Orbit: Agentic AI & AGI (Electric Violet) */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.5, 0.4]}>
          <torusGeometry args={[2.45, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.85}
            transparent
            opacity={0.68}
          />
          <mesh position={[-2.45, 0, 0]}>
            <sphereGeometry args={[0.085, 16, 16]} />
            <meshStandardMaterial
              color="#c4b5fd"
              emissive="#8b5cf6"
              emissiveIntensity={1.6}
            />
          </mesh>
        </mesh>

        {/* Division 03 Orbit: Software Engineering (Subtle Gold) */}
        <mesh ref={ring3Ref} rotation={[0.45, Math.PI / 2.3, -0.2]}>
          <torusGeometry args={[2.82, 0.014, 16, 100]} />
          <meshStandardMaterial
            color="#eab308"
            emissive="#ca8a04"
            emissiveIntensity={0.6}
            transparent
            opacity={0.55}
          />
          <mesh position={[0, 2.82, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#eab308"
              emissiveIntensity={1.4}
            />
          </mesh>
        </mesh>
      </Float>

      {!reducedMotion && (
        <Sparkles
          count={75}
          scale={7.5}
          size={1.6}
          speed={0.35}
          opacity={0.55}
          color="#a5f3fc"
        />
      )}
    </group>
  );
}

function Hero3DFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-violet-500/25 bg-gradient-to-br from-violet-500/10 via-cyan-500/5 to-transparent blur-[1px]">
        <div className="absolute inset-8 rounded-full border border-cyan-400/25" />
        <div className="absolute inset-16 rounded-full border border-amber-400/20" />
        <div className="absolute inset-24 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-400/20 blur-xl" />
      </div>
    </div>
  );
}

export function HeroEcosystemScene() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();

  if (!webglSupported) {
    return <Hero3DFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    >
      <WebGLErrorBoundary fallback={<Hero3DFallback />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 5, 5]} intensity={1.8} color="#8b5cf6" />
          <pointLight position={[-5, -3, 4]} intensity={1.5} color="#22d3ee" />
          <pointLight position={[0, 4, -4]} intensity={0.9} color="#eab308" />
          <Suspense fallback={null}>
            <EcosystemCore reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
