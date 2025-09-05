"use client";
import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Icosahedron, TorusKnot, Dodecahedron } from "@react-three/drei";
import { canUseWebGL } from "@/lib/utils";

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} />
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
        <Icosahedron args={[1.2, 0]} position={[-1.6, 0.6, 0]}>
          <meshStandardMaterial color="#FF5A8E" metalness={0.1} roughness={0.2} />
        </Icosahedron>
      </Float>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.0}>
        <Dodecahedron args={[1.0, 0]} position={[1.8, -0.4, 0]}>
          <meshStandardMaterial color="#4694FF" metalness={0.15} roughness={0.25} />
        </Dodecahedron>
      </Float>
      <Float speed={1.3} rotationIntensity={0.7} floatIntensity={1.1}>
        <TorusKnot args={[0.6, 0.2, 220, 12]} position={[0, 0.8, -0.4]}>
          <meshStandardMaterial color="#30E584" metalness={0.2} roughness={0.25} />
        </TorusKnot>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </>
  );
}

export default function Hero3D() {
  const [webgl, setWebgl] = useState(false);
  useEffect(() => { setWebgl(canUseWebGL()); }, []);

  if (!webgl) {
    return (
      <div className="hero-fallback rounded-3xl w-full h-[420px] lg:h-[520px] surface shadow-soft flex items-center justify-center">
        <div className="text-center space-y-2">
          <p className="text-2xl font-semibold">Creative 3D Experience</p>
          <p className="muted">Your browser fallback is enabled — smooth gradient visual</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl overflow-hidden surface shadow-soft">
      <Canvas camera={{ position: [0, 0, 4] }} style={{ width: "100%", height: 520 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
