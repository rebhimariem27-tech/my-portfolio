import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, useAnimations } from "@react-three/drei";
import type { Group } from "three";

// Assure-toi que le fichier est bien dans /public/avatar.glb
const AVATAR_URL = "/avatar.glb";

function AvatarModel() {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(AVATAR_URL);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Lance l'animation
    const action = Object.values(actions)[0];
    if (action) action.fadeIn(0.5).play();
  }, [actions]);

  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.4 - group.current.rotation.y) * 0.05;
  });

  return (
    <group
      ref={group}
      // 1. POSITION Y : Ajuste cette valeur pour que les pieds touchent le bas
      // Si les pieds sont encore coupés, descends encore (ex: -3.2)
      position={[0, -2.8, 0]}
      // 2. SCALE : Augmente cette valeur pour agrandir l'avatar (ex: 2.5)
      scale={2}
    >
      <primitive object={scene} />
    </group>
  );
}

export default function Avatar3D() {
  return (
    <Canvas
      // 3. CAMERA : On remonte un peu la caméra (Y=0.8) et on recule (Z=4.5)
      // pour voir le corps en entier sans déformation.
      camera={{ position: [0, 0.8, 4.5], fov: 30 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <ambientLight intensity={1.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <Suspense fallback={null}>
        <AvatarModel />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(AVATAR_URL);
