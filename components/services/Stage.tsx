"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { builders, type Built, type Pointer } from "./objects";
import { createPost, disposePost, renderPost, type Post } from "./post";

// Un seul canvas WebGL, fixe, pour toutes les scènes de la page : chaque scène est dessinée
// dans le rectangle de son emplacement [data-scene] (découpe par scissor), et seulement s'il est à l'écran.
export function ServicesStage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // Pas de WebGL : les emplacements restent de simples panneaux.
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const lite = coarse || window.innerWidth < 768;
    // Résolution native de l'écran (4K compris), plafonnée à 3 sur ordinateur et 2 sur téléphone.
    renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 2 : 3));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    // Courbe d'erreur du modèle entraîné, révélée par un plan de découpe.
    renderer.localClippingEnabled = true;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // Post-traitement (occlusion ambiante + trait d'encre) sur toutes les scènes, allégé sur téléphone.
    type Slot = { el: HTMLElement; built: Built; born: number; post: Post };
    const slots: Slot[] = [];
    document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
      const make = builders[el.dataset.scene ?? ""];
      if (!make) return;
      const built = make(lite);
      built.scene.environment = env;
      built.scene.environmentIntensity = 0.6;
      slots.push({ el, built, born: -1, post: createPost(renderer, built.scene, built.camera, lite) });
    });

    const pointer: Pointer = { x: 0, y: 0 };
    const target: Pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!coarse && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let dirty = true;
    let painted = false;
    const draw = (now: number) => {
      const t = now / 1000;
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;

      const visible = slots.filter((s) => {
        const r = s.el.getBoundingClientRect();
        return r.bottom > 0 && r.top < h && r.width > 1;
      });
      if (!visible.length && !painted) return;
      renderer.setScissorTest(false);
      renderer.clear();
      renderer.setScissorTest(true);
      painted = visible.length > 0;

      for (const s of visible) {
        const r = s.el.getBoundingClientRect();
        if (s.born < 0) s.born = t;
        const enter = reduced ? 1 : 1 - Math.pow(1 - Math.min(1, (t - s.born) / 1.1), 3);
        const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
        const { camera, root, update } = s.built;
        update(reduced ? 0 : t, reduced ? 0.5 : p, pointer);
        root.scale.setScalar(0.86 + 0.14 * enter);
        camera.aspect = r.width / r.height;
        // Emplacement plus haut que large (téléphone) : on recule pour garder l'objet entier.
        camera.zoom = Math.min(1, camera.aspect * 1.05);
        camera.updateProjectionMatrix();
        renderer.setViewport(r.left, h - r.bottom, r.width, r.height);
        renderer.setScissor(r.left, h - r.bottom, r.width, r.height);
        renderPost(s.post, r.width, r.height, renderer.getPixelRatio());
      }
    };

    if (reduced) {
      // Mouvement réduit : images fixes, redessinées seulement au défilement ou au redimensionnement.
      const once = () => {
        if (!dirty) return;
        dirty = false;
        raf = requestAnimationFrame((n) => draw(n));
      };
      const mark = () => {
        dirty = true;
        once();
      };
      window.addEventListener("scroll", mark, { passive: true });
      ro.disconnect();
      const ro2 = new ResizeObserver(() => {
        resize();
        mark();
      });
      ro2.observe(canvas);
      once();
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", mark);
        ro2.disconnect();
        cleanup();
      };
    }

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    function cleanup() {
      window.removeEventListener("pointermove", onPointer);
      const geos = new Set<THREE.BufferGeometry>();
      const mats = new Set<THREE.Material>();
      for (const s of slots) disposePost(s.post);
      for (const s of slots)
        s.built.scene.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.geometry) geos.add(mesh.geometry);
          if (mesh.material) for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) mats.add(m);
          if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
        });
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      cleanup();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-20 h-lvh w-full" />;
}
