import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment } from '@react-three/drei';

function ProductCard({ hover }) {
  const mesh = useRef();
  const color = useMemo(() => (hover ? '#ff7f50' : '#29b6f6'), [hover]);

  useFrame((state) => {
    mesh.current.rotation.y = state.clock.elapsedTime * 0.25;
  });

  return (
    <mesh ref={mesh} position={[0, 0.4, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.8, 1.5, 0.2]} />
      <meshStandardMaterial color={color} metalness={0.75} roughness={0.2} />
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#ffffff" emissive="#36ffce" emissiveIntensity={0.4} roughness={0.1} metalness={1} />
      </mesh>
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="h-[90vh] w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, position: [0, 1.5, 7] }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 10, 5]} intensity={1.1} castShadow />
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={2} floatIntensity={0.9}>
            <ProductCard />
          </Float>
          <ContactShadows position={[0, -1.4, 0]} opacity={0.7} scale={8} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
