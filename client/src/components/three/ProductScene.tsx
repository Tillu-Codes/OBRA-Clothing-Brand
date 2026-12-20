import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { Box3, Group, Vector3 } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type ModelProps = { src: string; scale?: number };

function GarmentModel({ src, scale = 2.05 }: ModelProps) {
  const { scene } = useLoader(GLTFLoader, src);
  const model = useMemo(() => scene.clone(true), [scene]);
  const group = useRef<Group>(null);

  useLayoutEffect(() => {
    if (!group.current) return;
    const bounds = new Box3().setFromObject(model);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestSide = Math.max(size.x, size.y, size.z) || 1;
    const fit = scale / largestSide;
    group.current.scale.setScalar(fit);
    group.current.position.set(-center.x * fit, -center.y * fit, -center.z * fit);
  }, [model, scale]);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    const targetY = pointer.x * 0.48;
    const targetX = -pointer.y * 0.14;
    const ease = 1 - Math.exp(-delta * 3.5);
    group.current.rotation.y += (targetY - group.current.rotation.y) * ease;
    group.current.rotation.x += (targetX - group.current.rotation.x) * ease;
  });

  return <group ref={group}><primitive object={model} /></group>;
}

function LoadingMark() {
  return (
    <mesh>
      <icosahedronGeometry args={[0.62, 1]} />
      <meshStandardMaterial color="#9b503c" roughness={0.38} metalness={0.03} wireframe />
    </mesh>
  );
}

type ProductSceneProps = {
  src: string;
  className?: string;
  modelScale?: number;
  label?: string;
};

export default function ProductScene({ src, className = "", modelScale = 2.05, label = "Interactive 3D product view" }: ProductSceneProps) {
  return (
    <div className={`product-scene ${className}`} role="img" aria-label={label}>
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 37 }}
        dpr={[1, 1.45]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={1.05} />
        <hemisphereLight args={["#fff7ec", "#817164", 1.2]} />
        <directionalLight position={[3.5, 4, 4]} intensity={2.4} color="#fff8eb" />
        <directionalLight position={[-3, 1, -2]} intensity={1.15} color="#c77b5d" />
        <Suspense fallback={<LoadingMark />}>
          <GarmentModel src={src} scale={modelScale} />
        </Suspense>
      </Canvas>
    </div>
  );
}
