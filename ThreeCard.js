import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, meshBounds, OrbitControls } from '@react-three/drei';

function InteractiveCard() {
  const group = useRef();

  useFrame((state) => {
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
  });

  return (
    <group ref={group}>
      <mesh scale={[3.6, 2.2, 0.25]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.7} />
      </mesh>
      <Html center position={[0, 0, 0.55]}>
        <div className="rounded-3xl border border-white/10 bg-white/10 px-8 py-6 shadow-glass backdrop-blur-xl text-left text-white max-w-xs">
          <h3 className="text-xl font-semibold">Interactive Product</h3>
          <p className="mt-3 text-sm text-slate-200">Hover over the hero card to see magnetic motion and animated 3D product previews.</p>
        </div>
      </Html>
    </group>
  );
}

export default function ThreeCard() {
  return (
    <div className="w-full h-[420px] sm:h-[520px] rounded-[40px] overflow-hidden shadow-glass border border-white/10 bg-slate-950/70">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <InteractiveCard />
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
      </Canvas>
    </div>
  );
}
