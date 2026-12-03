"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { scenes, type SceneDef } from "./scenes";
import { measure } from "./progress";

const smooth = (current: number, target: number, dt: number, speed: number) =>
  current + (target - current) * (1 - Math.exp(-dt * speed));

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

function SceneModel({ def, reduced }: { def: SceneDef; reduced: boolean }) {
  const gltf = useLoader(GLTFLoader, def.model);
  const group = useRef<THREE.Group>(null);
  const el = useRef<HTMLElement | null>(null);
  const state = useRef({ time: 0, presence: 0, progress: 0 });
  const { viewport, gl, scene, camera } = useThree();

  const materials = useMemo(() => {
    const set = new Set<THREE.Material>();
    gltf.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) set.add(m);
    });
    return [...set];
  }, [gltf]);

  const { mixer, duration } = useMemo(() => {
    const m = new THREE.AnimationMixer(gltf.scene);
    let d = 0;
    for (const clip of gltf.animations) {
      const action = m.clipAction(clip);
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
      action.play();
      d = Math.max(d, clip.duration);
    }
    return { mixer: m, duration: d };
  }, [gltf]);

  // Compile les shaders dès le chargement, pour éviter un à-coup à la première apparition en plein scroll.
  useEffect(() => {
    // transparent avant compilation : sinon le programme est opaque et le fondu ne marche plus.
    for (const m of materials) m.transparent = true;
    void gl.compileAsync(gltf.scene, camera, scene);
  }, [gltf, materials, gl, camera, scene]);

  useEffect(() => {
    el.current = document.getElementById(`scene-${def.id}`);
  }, [def.id]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g || !el.current) return;
    const dt = Math.min(delta, 0.05);
    const { progress, presence } = measure(el.current);
    const s = state.current;

    // L'animation Blender avance avec le scroll (jusqu'à 85 % du trajet), lissée pour rester fluide.
    const target = reduced ? duration : Math.min(1, progress / 0.85) * duration;

    // Hors écran : aucun calcul d'animation (important sur téléphone), le temps se cale sur la position.
    if (presence <= 0 && s.presence < 0.002) {
      s.time = target;
      s.progress = progress;
      g.visible = false;
      return;
    }

    s.time = reduced ? target : smooth(s.time, target, dt, 6);
    s.presence = reduced ? presence : smooth(s.presence, presence, dt, 8);
    s.progress = reduced ? progress : smooth(s.progress, progress, dt, 6);
    mixer.setTime(Math.min(s.time, duration - 1e-4));

    const visible = s.presence > 0.002;
    g.visible = visible;
    if (!visible) return;

    const fit = Math.min(1, viewport.width / (def.width ?? 3.6), viewport.height / 4.2);
    const p = easeOut(s.presence);
    g.scale.setScalar(fit * (0.7 + 0.3 * p));
    g.position.y = -0.38 * fit + (1 - p) * -0.6;
    g.rotation.y = reduced ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.12 + (s.progress - 0.5) * 0.5;
    const fading = p < 0.999;
    for (const m of materials) {
      m.transparent = fading;
      m.opacity = fading ? p : 1;
    }
  });

  return (
    <group ref={group} visible={false}>
      <primitive object={gltf.scene} />
    </group>
  );
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 1.15;
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

// Ne charge et ne monte un modèle que lorsque son intermède approche (économise données et mémoire sur téléphone).
function useNearScenes() {
  const [near, setNear] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const els = scenes.map((s) => document.getElementById(`scene-${s.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const add = entries.filter((e) => e.isIntersecting).map((e) => e.target.id.replace("scene-", ""));
        if (add.length) setNear((prev) => (add.every((id) => prev.has(id)) ? prev : new Set([...prev, ...add])));
      },
      { rootMargin: "250% 0px 250% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return near;
}

export function ScrollStage() {
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const coarse = useMemo(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches, []);
  const near = useNearScenes();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh">
      <Canvas
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.15, 6], fov: 35 }}
        // Le canvas est fixe : le remesurer au scroll le redimensionne pour rien sur téléphone (barre d'adresse).
        resize={{ scroll: false }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <hemisphereLight args={["#ffffff", "#c9d6c6", 0.5]} />
        <directionalLight position={[-3, 5, 5]} intensity={2.4} color="#fff6ee" />
        <directionalLight position={[4, 1, 3]} intensity={0.9} color="#e4eadf" />
        <directionalLight position={[0, 3, -5]} intensity={1.4} color="#ffffff" />
        <Environment />
        {/* Un Suspense par modèle : le chargement du suivant ne doit pas masquer celui affiché. */}
        {scenes
          .filter((def) => near.has(def.id))
          .map((def) => (
            <Suspense key={def.id} fallback={null}>
              <SceneModel def={def} reduced={reduced} />
            </Suspense>
          ))}
      </Canvas>
    </div>
  );
}
