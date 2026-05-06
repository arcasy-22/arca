import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface PartnershipAura3DProps {
  mousePos: { x: number; y: number };
}

function Connector({ material }: { material: THREE.Material }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.35, -0.12, 0.12),
    new THREE.Vector3(-0.62, 0.22, 0.24),
    new THREE.Vector3(0.12, -0.08, 0.18),
    new THREE.Vector3(0.84, 0.2, 0.28),
    new THREE.Vector3(1.44, -0.08, 0.14),
  ]), []);

  return (
    <mesh material={material}>
      <tubeGeometry args={[curve, 96, 0.014, 10, false]} />
    </mesh>
  );
}

function Particle({ index, total, material }: { index: number; total: number; material: THREE.Material }) {
  const ref = useRef<THREE.Mesh>(null);
  const base = (index / total) * Math.PI * 2;
  const radius = 1.75 + (index % 5) * 0.18;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.38 + base;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t) * radius * 0.42;
    ref.current.position.z = Math.sin(t * 1.25) * 0.56;
    ref.current.scale.setScalar(0.7 + Math.sin(t * 2.2) * 0.28);
  });

  return (
    <mesh ref={ref} material={material}>
      <sphereGeometry args={[0.018, 10, 10]} />
    </mesh>
  );
}

export default function PartnershipAura3D({ mousePos }: PartnershipAura3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (groupRef.current) {
      targetRotation.current.x = mousePos.y * 0.16;
      targetRotation.current.y = mousePos.x * 0.24;
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * delta * 2;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * delta * 2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.x += delta * 0.18;
      ringOneRef.current.rotation.z += delta * 0.16;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= delta * 0.16;
      ringTwoRef.current.rotation.z += delta * 0.22;
    }

    if (pulseRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.08;
      pulseRef.current.scale.setScalar(pulse);
    }
  });

  const copperMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#d4a053',
    transparent: true,
    opacity: 0.38,
  }), []);

  const goldMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#e8c56d',
    transparent: true,
    opacity: 0.65,
  }), []);

  const ringMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#d4a053',
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  }), []);

  const scale = Math.min(viewport.width, viewport.height) * 0.34;

  return (
    <group ref={groupRef} scale={[scale, scale, scale]} position={[0.7, -0.08, 0]}>
      <mesh ref={ringOneRef} material={ringMaterial} rotation={[Math.PI / 2.7, -0.35, 0.12]}>
        <torusGeometry args={[1.65, 0.006, 8, 150]} />
      </mesh>
      <mesh ref={ringTwoRef} material={ringMaterial} rotation={[Math.PI / 2.25, 0.55, -0.2]}>
        <torusGeometry args={[2.12, 0.005, 8, 150]} />
      </mesh>
      <mesh ref={pulseRef} material={ringMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.009, 8, 120]} />
      </mesh>

      <Connector material={goldMaterial} />
      <mesh material={copperMaterial} position={[-1.42, -0.1, 0.12]}>
        <sphereGeometry args={[0.11, 24, 24]} />
      </mesh>
      <mesh material={copperMaterial} position={[1.48, -0.08, 0.14]}>
        <sphereGeometry args={[0.11, 24, 24]} />
      </mesh>

      {[...Array(34)].map((_, index) => (
        <Particle key={index} index={index} total={34} material={goldMaterial} />
      ))}
    </group>
  );
}