import { useMemo, useRef } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface Handshake3DProps {
  mousePos: { x: number; y: number };
}

function OrbitingParticle({ index, total, material }: { index: number; total: number; material: THREE.Material }) {
  const ref = useRef<THREE.Mesh>(null);
  const base = (index / total) * Math.PI * 2;
  const radius = 2.35 + (index % 5) * 0.11;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.42 + base;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t) * radius * 0.46;
    ref.current.position.z = Math.sin(t * 1.35) * 0.7;
    ref.current.scale.setScalar(0.65 + Math.sin(t * 2) * 0.28);
  });

  return (
    <mesh ref={ref} material={material}>
      <sphereGeometry args={[0.024, 12, 12]} />
    </mesh>
  );
}

function CopperRim({ material }: { material: THREE.Material }) {
  return (
    <group position={[0, 0, -0.055]}>
      <mesh material={material} position={[0, 1.24, 0]} castShadow>
        <boxGeometry args={[3.95, 0.045, 0.16]} />
      </mesh>
      <mesh material={material} position={[0, -1.24, 0]} castShadow>
        <boxGeometry args={[3.95, 0.045, 0.16]} />
      </mesh>
      <mesh material={material} position={[-1.98, 0, 0]} castShadow>
        <boxGeometry args={[0.045, 2.48, 0.16]} />
      </mesh>
      <mesh material={material} position={[1.98, 0, 0]} castShadow>
        <boxGeometry args={[0.045, 2.48, 0.16]} />
      </mesh>
    </group>
  );
}

export default function Handshake3D({ mousePos }: Handshake3DProps) {
  const sceneRef = useRef<THREE.Group>(null);
  const photoRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const texture = useLoader(THREE.TextureLoader, '/images/arca-real-handshake.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  useFrame((state, delta) => {
    if (sceneRef.current) {
      targetRotation.current.x = mousePos.y * 0.18;
      targetRotation.current.y = mousePos.x * 0.28;
      sceneRef.current.rotation.x += (targetRotation.current.x - sceneRef.current.rotation.x) * delta * 2.2;
      sceneRef.current.rotation.y += (targetRotation.current.y - sceneRef.current.rotation.y) * delta * 2.2;
      sceneRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
    }

    if (photoRef.current) {
      photoRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.42) * 0.012;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x += delta * 0.18;
      ringARef.current.rotation.y += delta * 0.3;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.15;
      ringBRef.current.rotation.z += delta * 0.22;
    }

    if (pulseRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.08;
      pulseRef.current.scale.setScalar(pulse);
      const material = pulseRef.current.material;
      if (material instanceof THREE.MeshBasicMaterial) {
        material.opacity = 0.14 + Math.sin(state.clock.elapsedTime * 2.2) * 0.06;
      }
    }
  });

  const photoMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.08,
    roughness: 0.32,
    emissive: new THREE.Color('#0a0e27'),
    emissiveIntensity: 0.06,
  }), [texture]);

  const copperMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#c87842',
    metalness: 0.82,
    roughness: 0.18,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    emissive: '#5f2d16',
    emissiveIntensity: 0.18,
  }), []);

  const backMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#0f1535',
    metalness: 0.38,
    roughness: 0.3,
    clearcoat: 0.4,
    emissive: '#0a0e27',
    emissiveIntensity: 0.16,
  }), []);

  const ringMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#d4a053',
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  }), []);

  const pulseMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#e8c56d',
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
  }), []);

  const particleMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#e8c56d',
    transparent: true,
    opacity: 0.82,
  }), []);

  const scale = Math.min(viewport.width, viewport.height) * 0.34;

  return (
    <group scale={[scale, scale, scale]}>
      <mesh ref={ringARef} material={ringMaterial} rotation={[Math.PI / 2.8, 0.1, -0.2]}>
        <torusGeometry args={[2.25, 0.006, 8, 150]} />
      </mesh>
      <mesh ref={ringBRef} material={ringMaterial} rotation={[Math.PI / 2.2, -0.5, 0.7]}>
        <torusGeometry args={[2.7, 0.005, 8, 150]} />
      </mesh>

      {[...Array(34)].map((_, index) => (
        <OrbitingParticle key={index} index={index} total={34} material={particleMaterial} />
      ))}

      <group ref={sceneRef} rotation={[0.04, -0.12, 0]}>
        <mesh position={[0.12, -0.12, -0.18]} scale={[1.04, 1.04, 1]} material={backMaterial} receiveShadow>
          <boxGeometry args={[4.05, 2.55, 0.16]} />
        </mesh>

        <CopperRim material={copperMaterial} />

        <mesh ref={photoRef} material={photoMaterial} position={[0, 0, 0.04]} castShadow receiveShadow>
          <planeGeometry args={[3.82, 2.34, 80, 48]} />
        </mesh>

        <mesh ref={pulseRef} material={pulseMaterial} position={[0.02, -0.1, 0.09]} rotation={[0, 0, 0.08]}>
          <torusGeometry args={[0.54, 0.012, 8, 120]} />
        </mesh>

        <mesh position={[0, -1.38, -0.22]} scale={[1.85, 0.16, 0.45]} material={copperMaterial} receiveShadow>
          <sphereGeometry args={[1, 36, 18]} />
        </mesh>
      </group>
    </group>
  );
}