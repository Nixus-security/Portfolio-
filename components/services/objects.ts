// Objets 3D procéduraux de la page Services : une scène par emplacement [data-scene].
// Tout est généré en code (aucun modèle à télécharger), aux couleurs du site :
// porcelaine, sauge, encre et un seul accent vert forêt laqué.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export type Pointer = { x: number; y: number };
export type Built = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  /** t : secondes (figé à 0 si mouvement réduit), p : progression de l'emplacement dans l'écran (0 à 1) */
  update: (t: number, p: number, pointer: Pointer) => void;
};

const TAU = Math.PI * 2;
const ACCENT = new THREE.Color("#2f4a3a");
const MOSS = new THREE.Color("#557060");
const SAGE = new THREE.Color("#c9d6c6");
const PORCELAIN = new THREE.Color("#f3f5f0");
// Teinte intermédiaire entre sauge et mousse : lisible sur le fond clair du site.
const MID = new THREE.Color("#8fa596");
const INK = new THREE.Color("#1c2a22");
const UP = new THREE.Vector3(0, 1, 0);

const hash = (i: number, salt = 1) => (((Math.imul(i + 1, 2654435761) ^ Math.imul(salt, 40503)) >>> 0) % 1000) / 1000;
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

function materials() {
  return {
    accent: new THREE.MeshPhysicalMaterial({ color: ACCENT, metalness: 0.25, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }),
    porcelain: new THREE.MeshPhysicalMaterial({ color: PORCELAIN, metalness: 0, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    sage: new THREE.MeshStandardMaterial({ color: SAGE, metalness: 0.05, roughness: 0.5 }),
    moss: new THREE.MeshStandardMaterial({ color: MOSS, metalness: 0.2, roughness: 0.42 }),
    mid: new THREE.MeshStandardMaterial({ color: MID, metalness: 0.15, roughness: 0.4 }),
    ink: new THREE.MeshStandardMaterial({ color: INK, metalness: 0.45, roughness: 0.38 }),
    steel: new THREE.MeshStandardMaterial({ color: "#c3ccc5", metalness: 1, roughness: 0.26 }),
    tinted: new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0.1, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
    line: new THREE.LineBasicMaterial({ color: MOSS, transparent: true, opacity: 0.45 }),
  };
}

function base(eye: [number, number, number], look: [number, number, number] = [0, 0, 0], fov = 30) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 60);
  camera.position.set(...eye);
  camera.lookAt(...look);
  scene.add(new THREE.HemisphereLight("#ffffff", "#c9d6c6", 0.45));
  const key = new THREE.DirectionalLight("#fff8f0", 2.4);
  key.position.set(-3, 5, 5);
  const rim = new THREE.DirectionalLight("#e4eadf", 1.2);
  rim.position.set(4, 1, -4);
  const fill = new THREE.DirectionalLight("#ffffff", 0.7);
  fill.position.set(3, -2, 4);
  const root = new THREE.Group();
  scene.add(key, rim, fill, root);
  return { scene, camera, root };
}

/** Roue dentée extrudée : dents trapézoïdales (ou en scie), alésage, ajours ronds ou rayons. */
function gear(teeth: number, module: number, thickness: number, opts: { bore?: number; windows?: number; spokes?: number; saw?: boolean } = {}) {
  const pitch = (module * teeth) / 2;
  const tip = pitch + module;
  const root = pitch - 1.25 * module;
  const step = TAU / teeth;
  const profile = opts.saw
    ? [[-0.5, root], [0.3, tip], [0.38, root + (tip - root) * 0.35]]
    : [[-0.5, root], [-0.27, root], [-0.13, tip], [0.13, tip], [0.27, root]];
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++)
    for (const [f, r] of profile) {
      const a = (i + f) * step;
      if (i === 0 && f === profile[0][0]) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
  shape.closePath();
  const bore = opts.bore ?? module * 1.2;
  const hole = new THREE.Path();
  hole.absarc(0, 0, bore, 0, TAU, true);
  shape.holes.push(hole);

  const rimIn = root - module * 1.4;
  const hub = bore + module * 1.6;
  if (opts.spokes && rimIn - hub > module) {
    // Ajours en secteur entre les rayons : jante, rayons et moyeu restent pleins.
    const n = opts.spokes;
    const half = Math.asin(Math.min(0.9, (module * 0.9) / hub));
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * TAU;
      const a1 = ((k + 1) / n) * TAU;
      const w = new THREE.Path();
      w.absarc(0, 0, rimIn, a1 - (module * 0.9) / rimIn, a0 + (module * 0.9) / rimIn, true);
      w.absarc(0, 0, hub, a0 + half, a1 - half, false);
      w.closePath();
      shape.holes.push(w);
    }
  } else if (opts.windows) {
    const n = opts.windows;
    const ring = (bore + root) / 2;
    const wr = Math.min((root - bore) * 0.3, (Math.PI * ring) / n - module * 0.6);
    for (let k = 0; k < n && wr > 0.02; k++) {
      const a = (k / n) * TAU;
      const w = new THREE.Path();
      w.absarc(Math.cos(a) * ring, Math.sin(a) * ring, wr, 0, TAU, true);
      shape.holes.push(w);
    }
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.2,
    bevelSize: module * 0.14,
    bevelSegments: 2,
    curveSegments: 48,
  });
  geo.translate(0, 0, -thickness / 2);
  return { geo, pitch, teeth };
}

/** Graduations en cercle dans le plan XY (une sur cinq plus longue). */
function ticks(count: number, radius: number, size: [number, number, number], mat: THREE.Material) {
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(...size), mat, count);
  const q = new THREE.Quaternion();
  const z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const long = i % 5 === 0 ? 1.9 : 1;
    const r = radius + (long - 1) * size[0] * 0.5;
    mesh.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0), q.setFromAxisAngle(z, a), new THREE.Vector3(long, 1, 1)));
  }
  return mesh;
}

/** Barres cylindriques entre des paires de points (arêtes, échelons, haubans). */
function struts(pairs: [THREE.Vector3, THREE.Vector3][], radius: number, mat: THREE.Material) {
  const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(radius, radius, 1, 8, 1), mat, pairs.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  pairs.forEach(([a, b], i) => {
    const d = b.clone().sub(a);
    mesh.setMatrixAt(i, m.compose(a.clone().add(b).multiplyScalar(0.5), q.setFromUnitVectors(UP, d.clone().normalize()), new THREE.Vector3(1, d.length(), 1)));
  });
  return mesh;
}

/** Points uniques d'une géométrie (les polyèdres de three ne sont pas indexés) et arêtes qui les relient. */
function graph(geo: THREE.BufferGeometry) {
  const pos = geo.getAttribute("position");
  const index = new Map<string, number>();
  const verts: THREE.Vector3[] = [];
  const ids: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    const k = v.toArray().map((n) => n.toFixed(4)).join();
    if (!index.has(k)) {
      index.set(k, verts.length);
      verts.push(v);
    }
    ids.push(index.get(k)!);
  }
  const edges = new Map<string, [number, number]>();
  for (let f = 0; f < ids.length; f += 3)
    for (let k = 0; k < 3; k++) {
      const a = ids[f + k];
      const b = ids[f + ((k + 1) % 3)];
      edges.set(a < b ? `${a}-${b}` : `${b}-${a}`, [Math.min(a, b), Math.max(a, b)]);
    }
  geo.dispose();
  return { verts, edges: [...edges.values()] };
}

/** Pièce tournée (tour à bois) à partir d'un profil [rayon, hauteur]. */
const lathe = (profile: [number, number][], segments = 128) => new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments);

/* ================================================================ Noyau (ouverture) */
function noyau(lite: boolean): Built {
  const { scene, camera, root } = base([0, 0.4, 10.2]);
  const M = materials();

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.58, 0.11, lite ? 300 : 560, lite ? 18 : 28, 3, 5), M.accent);
  root.add(knot);
  // Résille en lignes (et non en maillage fil de fer) : ignorée par l'occlusion ambiante.
  const shellGeo = new THREE.TorusKnotGeometry(0.58, 0.13, lite ? 150 : 280, 6, 3, 5);
  const knotShell = new THREE.LineSegments(new THREE.WireframeGeometry(shellGeo), new THREE.LineBasicMaterial({ color: MOSS, transparent: true, opacity: 0.18 }));
  shellGeo.dispose();
  root.add(knotShell);

  // Double hélice enroulée sur un tore : perles et échelons.
  const helix = new THREE.Group();
  const H = lite ? 90 : 150;
  const turns = 21;
  const at = (u: number, s: number) => {
    const v = u * turns + s * Math.PI;
    const R = 1.02;
    const a = 0.13;
    return new THREE.Vector3((R + a * Math.cos(v)) * Math.cos(u), a * Math.sin(v), (R + a * Math.cos(v)) * Math.sin(u));
  };
  const beads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 1), M.tinted, H * 2);
  const rungs: [THREE.Vector3, THREE.Vector3][] = [];
  for (let k = 0; k < H; k++) {
    const u = (k / H) * TAU;
    const a = at(u, 0);
    const b = at(u, 1);
    beads.setMatrixAt(k * 2, new THREE.Matrix4().makeTranslation(a));
    beads.setMatrixAt(k * 2 + 1, new THREE.Matrix4().makeTranslation(b));
    beads.setColorAt(k * 2, k % 6 === 0 ? ACCENT : PORCELAIN);
    beads.setColorAt(k * 2 + 1, k % 6 === 3 ? ACCENT : SAGE);
    if (k % 2 === 0) rungs.push([a, b]);
  }
  helix.add(beads, struts(rungs, 0.007, M.moss));
  helix.rotation.x = 0.35;
  root.add(helix);

  // Cardan : trois anneaux gradués imbriqués, avec pivots tournés.
  const pivotGeo = lathe([[0, -0.08], [0.05, -0.08], [0.06, -0.05], [0.035, 0], [0.06, 0.05], [0.05, 0.08], [0, 0.08]], 24);
  const gimbal = [1.34, 1.56, 1.78].map((r, i) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 14, lite ? 120 : 220), i === 1 ? M.sage : M.moss));
    g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 6, 160), M.ink).translateZ(0.03));
    g.add(ticks(60 + i * 12, r + 0.075, [0.07, 0.012, 0.026], i === 1 ? M.accent : M.ink));
    for (const s of [-1, 1]) {
      const pivot = new THREE.Mesh(pivotGeo, M.accent);
      pivot.position.set(s * r, 0, 0);
      pivot.rotation.z = Math.PI / 2;
      g.add(pivot);
    }
    root.add(g);
    return g;
  });

  // Cage géodésique en tubes, nœuds, et dodécaèdre intérieur en fil.
  const cage = new THREE.Group();
  const G = graph(new THREE.IcosahedronGeometry(2.3, 1));
  cage.add(struts(G.edges.map(([a, b]) => [G.verts[a], G.verts[b]]), 0.006, M.sage));
  const nodes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.045, 1), M.tinted, G.verts.length);
  G.verts.forEach((v, i) => {
    nodes.setMatrixAt(i, new THREE.Matrix4().makeTranslation(v));
    nodes.setColorAt(i, i % 7 === 0 ? ACCENT : PORCELAIN);
  });
  cage.add(nodes);
  
  root.add(cage);

  // Outils en orbite, reliés au noyau.
  const orbit = Array.from({ length: 6 }, (_, i) => {
    const geo = i % 2 ? new THREE.OctahedronGeometry(0.09, 0) : new RoundedBoxGeometry(0.13, 0.13, 0.13, 2, 0.03);
    const m = new THREE.Mesh(geo, i === 0 ? M.accent : i % 2 ? M.porcelain : M.sage);
    root.add(m);
    return { m, r: 2.05, incl: 0.4 + i * 0.5, speed: 0.3 + hash(i) * 0.25, phase: i * 1.05 };
  });
  const linkPos = new Float32Array(orbit.length * 6);
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3));
  root.add(new THREE.LineSegments(linkGeo, new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.5 })));
  const e = new THREE.Euler();
  const v = new THREE.Vector3();

  return {
    scene,
    camera,
    root,
    update(t, p, ptr) {
      knot.rotation.set(t * 0.2, t * 0.34 + p * 2.2, 0);
      knotShell.rotation.copy(knot.rotation);
      helix.rotation.y = -t * 0.25;
      gimbal[0].rotation.set(t * 0.42, 0.6, 0);
      gimbal[1].rotation.set(1.2, t * 0.28 + p * 1.4, 0);
      gimbal[2].rotation.set(0.3 + Math.sin(t * 0.3) * 0.25, 0, t * 0.16);
      cage.rotation.set(t * 0.03, -t * 0.05 - p * 0.9, 0);
      orbit.forEach((o, i) => {
        const a = t * o.speed + o.phase;
        v.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r).applyEuler(e.set(o.incl, o.phase, 0));
        o.m.position.copy(v);
        o.m.rotation.set(t, t * 0.7, 0);
        linkPos.set([v.x * 0.45, v.y * 0.45, v.z * 0.45, v.x, v.y, v.z], i * 6);
      });
      linkGeo.attributes.position.needsUpdate = true;
      root.rotation.set(ptr.y * 0.18, ptr.x * 0.28, 0);
    },
  };
}

/* ================================================================ Diagnostic : globe sur pied, balayé, trois cibles */
function scan(lite: boolean): Built {
  const { scene, camera, root } = base([0, 1.6, 7.6], [0, -0.25, 0]);
  const M = materials();
  const R = 1.05;

  // Pied tourné, bras en arc gradué, axe incliné.
  const foot = new THREE.Mesh(
    lathe([[0, 0], [0.78, 0], [0.8, 0.04], [0.74, 0.1], [0.5, 0.14], [0.32, 0.2], [0.2, 0.34], [0.14, 0.52], [0.18, 0.58], [0.12, 0.64], [0, 0.66]], lite ? 40 : 72),
    M.porcelain,
  );
  foot.position.y = -2.0;
  root.add(foot);
  const ringFoot = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.018, 8, 96), M.accent);
  ringFoot.rotation.x = Math.PI / 2;
  ringFoot.position.y = -1.97;
  root.add(ringFoot);

  const mount = new THREE.Group();
  mount.rotation.z = 0.4;
  root.add(mount);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(R * 1.22, 0.035, 10, 120, Math.PI * 1.25), M.sage);
  arc.rotation.set(0, Math.PI / 2, -Math.PI * 0.125 - Math.PI / 2);
  mount.add(arc);
  const arcTicks = ticks(90, R * 1.22 + 0.05, [0.05, 0.01, 0.02], M.moss);
  arcTicks.rotation.y = Math.PI / 2;
  mount.add(arcTicks);
  mount.add(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, R * 2.6, 12), M.steel));
  for (const s of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), M.accent);
    cap.position.y = s * R * 1.3;
    mount.add(cap);
  }

  const globe = new THREE.Group();
  mount.add(globe);
  const N = lite ? 18 : 28;
  const rings = Array.from({ length: N }, (_, i) => {
    const y = -R + ((i + 0.5) * 2 * R) / N;
    const mat = new THREE.MeshStandardMaterial({ color: SAGE.clone(), metalness: 0.1, roughness: 0.4 });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(Math.sqrt(R * R - y * y), 0.013, 8, lite ? 72 : 128), mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = y;
    globe.add(mesh);
    return { y, mat };
  });
  for (let k = 0; k < 8; k++) {
    const mer = new THREE.Mesh(new THREE.TorusGeometry(R, 0.005, 6, 128), M.moss);
    mer.rotation.y = (k / 8) * Math.PI;
    globe.add(mer);
  }
  // Nuage de points (spirale de Fibonacci) à la surface.
  const D = lite ? 200 : 340;
  const dots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.014, 0), M.ink, D);
  for (let i = 0; i < D; i++) {
    const y = 1 - (2 * (i + 0.5)) / D;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    dots.setMatrixAt(i, new THREE.Matrix4().makeTranslation(Math.cos(a) * r * R * 1.03, y * R * 1.03, Math.sin(a) * r * R * 1.03));
  }
  globe.add(dots);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), new THREE.MeshStandardMaterial({ color: ACCENT, roughness: 0.35, flatShading: true }));
  globe.add(core);

  // Trois cibles, de taille décroissante : les trois tâches classées.
  const pins = [
    { lat: 0.55, lon: 0.4, s: 1 },
    { lat: -0.25, lon: 2.3, s: 0.8 },
    { lat: 0.2, lon: 4.3, s: 0.64 },
  ].map(({ lat, lon, s }) => {
    const dir = new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
    const g = new THREE.Group();
    const h = 0.46 * s;
    g.add(new THREE.Mesh(lathe([[0, 0], [0.012 * s, 0.02], [0.02 * s, h * 0.7], [0.05 * s, h * 0.78], [0.02 * s, h * 0.86], [0, h]], 20), M.ink));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.085 * s, 28, 18), M.accent);
    head.position.y = h;
    g.add(head);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.15 * s, 0.009, 6, 48), M.accent);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.02;
    g.add(halo);
    g.position.copy(dir.clone().multiplyScalar(R));
    g.quaternion.setFromUnitVectors(UP, dir);
    globe.add(g);
    return { head, halo };
  });

  // Plan de balayage : anneau, voile, mâchoires de pied à coulisse.
  const scanner = new THREE.Group();
  const band = new THREE.Mesh(new THREE.TorusGeometry(R * 1.36, 0.022, 10, 160), M.accent);
  band.rotation.x = Math.PI / 2;
  scanner.add(band);
  const jawShape = new THREE.Shape(
    [[0, -0.05], [0.24, -0.05], [0.24, 0.05], [0.06, 0.05], [0.02, 0.12], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)),
  );
  const jawGeo = new THREE.ExtrudeGeometry(jawShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 });
  for (let k = 0; k < 4; k++) {
    const jaw = new THREE.Mesh(jawGeo, M.ink);
    const a = (k / 4) * TAU + Math.PI / 4;
    jaw.position.set(Math.cos(a) * R * 1.36, 0, Math.sin(a) * R * 1.36);
    jaw.rotation.y = -a;
    scanner.add(jaw);
  }
  mount.add(scanner);

  return {
    scene,
    camera,
    root,
    update(t, p) {
      globe.rotation.y = t * 0.22 + p * 1.8;
      const sy = Math.sin(t * 0.8) * R * 0.92;
      scanner.position.y = sy;
      scanner.rotation.y = -t * 0.3;
      for (const r of rings) r.mat.color.lerpColors(SAGE, ACCENT, Math.max(0, 1 - Math.abs(r.y - sy) / 0.26));
      pins.forEach(({ head, halo }, i) => {
        head.scale.setScalar(1 + Math.sin(t * 2.4 + i * 1.7) * 0.1);
        halo.scale.setScalar(1 + ((t * 0.6 + i / 3) % 1) * 0.9);
      });
      core.rotation.set(t * 0.4, t * 0.5, 0);
      root.rotation.y = (p - 0.5) * 0.5;
    },
  };
}

/* ================================================================ Automatisation : mouvement d'horlogerie à roues composées */
function gears(lite: boolean): Built {
  const { scene, camera, root } = base([-0.6, 1.8, 10.6], [0.35, 0.1, 0]);
  const M = materials();
  const mod = 0.075;
  // Chaque étage : une roue menée et, parfois, un pignon solidaire devant elle sur le même axe.
  type Stage = { wheel: ReturnType<typeof gear>; mat: THREE.Material; pinion?: ReturnType<typeof gear>; angle: number; z: number };
  const stages: Stage[] = [
    { wheel: gear(32, mod, 0.16, { spokes: 5, bore: 0.07 }), mat: M.accent, angle: 0, z: 0 },
    { wheel: gear(16, mod, 0.16, { windows: 5, bore: 0.06 }), mat: M.moss, pinion: gear(9, mod, 0.2, { bore: 0.05 }), angle: 0.3, z: 0 },
    { wheel: gear(24, mod, 0.14, { spokes: 4, bore: 0.06 }), mat: M.mid, pinion: gear(10, mod, 0.2, { bore: 0.05 }), angle: 1.9, z: 0.26 },
    { wheel: gear(18, mod, 0.14, { spokes: 3, bore: 0.06 }), mat: M.ink, angle: 0.2, z: 0.52 },
  ];
  const centers = [new THREE.Vector2()];
  for (let i = 1; i < stages.length; i++) {
    const driver = stages[i - 1].pinion ?? stages[i - 1].wheel;
    const d = driver.pitch + stages[i].wheel.pitch;
    centers.push(centers[i - 1].clone().add(new THREE.Vector2(Math.cos(stages[i].angle), Math.sin(stages[i].angle)).multiplyScalar(d)));
  }
  const box = new THREE.Box2().setFromPoints(centers);
  const mid = box.getCenter(new THREE.Vector2());
  const train = new THREE.Group();
  root.add(train);

  const axleGeo = lathe([[0, -0.95], [0.05, -0.95], [0.05, 0.4], [0.075, 0.42], [0.075, 0.5], [0.045, 0.54], [0, 0.56]], 20);
  const arbors = stages.map((s, i) => {
    const g = new THREE.Group();
    g.position.set(centers[i].x - mid.x, centers[i].y - mid.y, s.z);
    g.add(new THREE.Mesh(s.wheel.geo, s.mat));
    if (s.pinion) {
      const pin = new THREE.Mesh(s.pinion.geo, M.steel);
      pin.position.z = 0.26;
      g.add(pin);
    }
    train.add(g);
    const axle = new THREE.Mesh(axleGeo, M.steel);
    axle.rotation.x = Math.PI / 2;
    axle.position.set(g.position.x, g.position.y, 0);
    train.add(axle);
    const jewel = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.03, 12, 32), M.accent);
    jewel.position.set(g.position.x, g.position.y, -0.5);
    train.add(jewel);
    return g;
  });

  // Platine avec vis à tête fendue, et pont avant.
  const size = box.getSize(new THREE.Vector2());
  const w = size.x + 2.3;
  const h = size.y + 2.3;
  const plateShape = new THREE.Shape();
  const r = 0.4;
  plateShape.moveTo(-w / 2 + r, -h / 2);
  plateShape.lineTo(w / 2 - r, -h / 2);
  plateShape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  plateShape.lineTo(w / 2, h / 2 - r);
  plateShape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  plateShape.lineTo(-w / 2 + r, h / 2);
  plateShape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  plateShape.lineTo(-w / 2, -h / 2 + r);
  plateShape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const plate = new THREE.Mesh(
    new THREE.ExtrudeGeometry(plateShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: lite ? 6 : 14 }),
    M.sage,
  );
  plate.position.z = -0.62;
  train.add(plate);
  const screwGeo = lathe([[0, 0], [0.11, 0], [0.11, 0.03], [0.09, 0.07], [0, 0.075]], 24);
  [-1, 1].forEach((sx) =>
    [-1, 1].forEach((sy) => {
      const x = sx * (w / 2 - 0.32);
      const y = sy * (h / 2 - 0.32);
      const screw = new THREE.Mesh(screwGeo, M.steel);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(x, y, -0.52);
      train.add(screw);
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), M.ink);
      slot.position.set(x, y, -0.45);
      slot.rotation.z = (sx + 2 * sy) * 0.7;
      train.add(slot);
    }),
  );
  // Pont : barre arrondie qui tient les deux derniers axes par l'avant.
  const a = arbors[2].position;
  const b = arbors[3].position;
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const bridgeShape = new THREE.Shape();
  bridgeShape.absarc(0, 0, 0.22, Math.PI / 2, (3 * Math.PI) / 2, false);
  bridgeShape.absarc(len, 0, 0.22, -Math.PI / 2, Math.PI / 2, false);
  bridgeShape.closePath();
  const bridge = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bridgeShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 20 }),
    M.sage,
  );
  bridge.position.set(a.x, a.y, 0.92);
  bridge.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
  train.add(bridge);
  for (const pt of [a, b]) {
    const jewel = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.028, 12, 32), M.accent);
    jewel.position.set(pt.x, pt.y, 1.02);
    train.add(jewel);
  }

  train.rotation.set(-0.5, 0.42, 0.04);

  return {
    scene,
    camera,
    root,
    update(t, p) {
      // Engrènement exact : rapport des dents, un creux de la roue menée face à la dent menante.
      let phi = t * 0.4 + p * 2.5;
      arbors[0].rotation.z = phi;
      for (let i = 1; i < stages.length; i++) {
        const t1 = (stages[i - 1].pinion ?? stages[i - 1].wheel).teeth;
        const t2 = stages[i].wheel.teeth;
        const th = stages[i].angle;
        phi = -(t1 / t2) * (phi - th) + th + Math.PI + Math.PI / t2;
        arbors[i].rotation.z = phi;
      }
      root.rotation.y = Math.sin(t * 0.25) * 0.1 + (p - 0.5) * 0.4;
    },
  };
}

/* ================================================================ Agent de code : éponge de Menger posée sur une puce */
function sponge(lite: boolean): Built {
  const { scene, camera, root } = base([0, 2.6, 9.8], [0, -0.05, 0]);
  const M = materials();
  const cell = 1.9 / 9;
  const cells: THREE.Vector3[] = [];
  const keep = (a: number, b: number, c: number) => [a, b, c].filter((d) => d === 1).length < 2;
  for (let x = 0; x < 9; x++)
    for (let y = 0; y < 9; y++)
      for (let z = 0; z < 9; z++)
        if (keep(x % 3, y % 3, z % 3) && keep(Math.floor(x / 3), Math.floor(y / 3), Math.floor(z / 3)))
          cells.push(new THREE.Vector3(x - 4, y - 4, z - 4).multiplyScalar(cell));

  const cube = new THREE.Group();
  cube.position.y = 0.15;
  root.add(cube);
  const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(cell * 0.86, cell * 0.86, cell * 0.86, lite ? 1 : 2, cell * 0.16), M.tinted, cells.length);
  const outer = 4 * cell - 1e-3;
  cells.forEach((c, i) => {
    const onSurface = Math.max(Math.abs(c.x), Math.abs(c.y), Math.abs(c.z)) > outer;
    mesh.setColorAt(i, hash(i, 7) < 0.1 ? ACCENT : onSurface ? MID : SAGE);
  });
  cube.add(mesh);

  // Équerres d'angle : trois barres par sommet du cube.
  const S = 1.15;
  const brackets: [THREE.Vector3, THREE.Vector3][] = [];
  const corners: THREE.Vector3[] = [];
  for (const sx of [-1, 1])
    for (const sy of [-1, 1])
      for (const sz of [-1, 1]) {
        const c = new THREE.Vector3(sx * S, sy * S, sz * S);
        corners.push(c);
        brackets.push([c, c.clone().setX(sx * S * 0.6)], [c, c.clone().setY(sy * S * 0.6)], [c, c.clone().setZ(sz * S * 0.6)]);
      }
  cube.add(struts(brackets, 0.018, M.moss));
  const knobs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 16, 10), M.accent, corners.length);
  corners.forEach((c, i) => knobs.setMatrixAt(i, new THREE.Matrix4().makeTranslation(c)));
  cube.add(knobs);

  // Puce : boîtier arrondi, broches pliées sur les quatre côtés, repère.
  const chip = new THREE.Group();
  chip.position.y = -1.42;
  root.add(chip);
  chip.add(new THREE.Mesh(new RoundedBoxGeometry(2.7, 0.2, 2.7, 3, 0.06), M.ink));
  const die = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.04, 2.2, 2, 0.015), M.moss);
  die.position.y = 0.11;
  chip.add(die);
  const PINS = 14;
  const pinsTop = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.03, 0.3), M.steel, PINS * 4);
  const pinsLeg = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.22, 0.03), M.steel, PINS * 4);
  const q = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  for (let side = 0; side < 4; side++) {
    q.setFromAxisAngle(UP, (side * Math.PI) / 2);
    for (let k = 0; k < PINS; k++) {
      const x = (k - (PINS - 1) / 2) * 0.17;
      pinsTop.setMatrixAt(side * PINS + k, new THREE.Matrix4().compose(new THREE.Vector3(x, 0, 1.48).applyQuaternion(q), q, one));
      pinsLeg.setMatrixAt(side * PINS + k, new THREE.Matrix4().compose(new THREE.Vector3(x, -0.1, 1.62).applyQuaternion(q), q, one));
    }
  }
  chip.add(pinsTop, pinsLeg);
  const mark = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 24), M.accent);
  mark.position.set(-0.9, 0.14, 0.9);
  chip.add(mark);

  // Modules en orbite (skills, hooks, sous-agents, MCP).
  const tags = Array.from({ length: 4 }, (_, i) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.1, 0.22, 2, 0.04), i === 0 ? M.accent : M.porcelain);
    root.add(m);
    return m;
  });

  const m = new THREE.Matrix4();
  const iq = new THREE.Quaternion();
  const pos = new THREE.Vector3();

  return {
    scene,
    camera,
    root,
    update(t, p) {
      cells.forEach((c, i) => {
        const wave = Math.max(0, Math.sin(t * 1.3 - c.length() * 3.4));
        pos.copy(c).addScaledVector(c, wave * wave * wave * 0.14);
        mesh.setMatrixAt(i, m.compose(pos, iq, one));
      });
      mesh.instanceMatrix.needsUpdate = true;
      cube.rotation.y = t * 0.16 + p * 1.2 + 0.6;
      tags.forEach((tag, i) => {
        const a = t * 0.45 + (i / 4) * TAU;
        tag.position.set(Math.cos(a) * 2.05, 0.15 + Math.sin(t * 1.1 + i) * 0.25, Math.sin(a) * 2.05);
        tag.rotation.y = -a;
      });
      root.rotation.y = (p - 0.5) * 0.35;
    },
  };
}

/* ================================================================ Revue de sécurité : bouclier de tuiles, failles réparées */
function shield(lite: boolean): Built {
  const { scene, camera, root } = base([0, 0.9, 8.8], [0, -0.2, 0]);
  const M = materials();
  const R = 1.25;

  // Polyèdre de Goldberg : une tuile hexagonale par sommet de la sphère géodésique.
  const G = graph(new THREE.IcosahedronGeometry(R, lite ? 2 : 3));
  const dirs = G.verts.map((v) => v.clone().normalize());
  const neighbor: number[] = [];
  for (const [a, b] of G.edges) {
    neighbor[a] ??= b;
    neighbor[b] ??= a;
  }
  const edge = dirs[0].distanceTo(dirs[neighbor[0]]) * R;
  const tile = (edge / Math.sqrt(3)) * 0.93;
  const tiles = new THREE.InstancedMesh(new THREE.CylinderGeometry(tile, tile * 0.88, 0.07, 6), M.tinted, dirs.length);
  const turn = new THREE.Quaternion().setFromAxisAngle(UP, Math.PI / 6);
  const baseQ = dirs.map((d, i) => {
    const z = dirs[neighbor[i]].clone().addScaledVector(d, -d.dot(dirs[neighbor[i]])).normalize();
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(d, z), d, z)).multiply(turn);
  });
  const faults = dirs
    .map((d, i) => (hash(i, 3) < 0.06 ? { i, lon: (Math.atan2(d.x, d.z) + TAU) % TAU, axis: new THREE.Vector3(-d.z, 0, d.x).normalize() } : null))
    .filter((f): f is { i: number; lon: number; axis: THREE.Vector3 } => f !== null);
  const shade = (i: number) => ((i * 7) % 11 === 0 ? SAGE : MID);
  dirs.forEach((_, i) => tiles.setColorAt(i, shade(i)));
  root.add(tiles);

  // Treillis extérieur en tubes, et noyau intérieur.
  const L = graph(new THREE.IcosahedronGeometry(R * 1.3, 1));
  const lattice = new THREE.Group();
  lattice.add(struts(L.edges.map(([a, b]) => [L.verts[a], L.verts[b]]), 0.005, M.sage));
  const lnodes = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.04), M.ink, L.verts.length);
  L.verts.forEach((v, i) => lnodes.setMatrixAt(i, new THREE.Matrix4().makeTranslation(v)));
  lattice.add(lnodes);
  root.add(lattice);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 0), new THREE.MeshPhysicalMaterial({ color: ACCENT, roughness: 0.25, clearcoat: 1, flatShading: true }));
  root.add(core);
  const inner = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(0.78)), M.line);
  root.add(inner);

  // Socle : anneau tourné et trois haubans.
  const baseRing = new THREE.Mesh(lathe([[1.0, 0], [1.25, 0], [1.28, 0.05], [1.2, 0.12], [1.05, 0.12], [1.0, 0.06]], lite ? 48 : 96), M.porcelain);
  baseRing.position.y = -R * 1.55;
  root.add(baseRing);
  const legs: [THREE.Vector3, THREE.Vector3][] = [0, 1, 2].map((k) => {
    const a = (k / 3) * TAU + 0.3;
    return [new THREE.Vector3(Math.cos(a) * 1.12, -R * 1.55 + 0.12, Math.sin(a) * 1.12), new THREE.Vector3(Math.cos(a) * 0.55, -R * 1.05, Math.sin(a) * 0.55)];
  });
  root.add(struts(legs, 0.022, M.ink));

  // Méridien de contrôle qui fait le tour et répare les failles à son passage.
  const sweep = new THREE.Group();
  const arcGeo = new THREE.TorusGeometry(R * 1.13, 0.022, 8, 120, Math.PI);
  arcGeo.rotateZ(-Math.PI / 2);
  sweep.add(new THREE.Mesh(arcGeo, M.accent));
  for (const y of [-1, 1]) {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 18, 12), M.accent);
    knob.position.y = y * R * 1.13;
    sweep.add(knob);
  }
  root.add(sweep);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const tilt = new THREE.Quaternion();
  const p3 = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  const col = new THREE.Color();
  const PERIOD = 9;
  dirs.forEach((d, i) => tiles.setMatrixAt(i, m.compose(p3.copy(d).multiplyScalar(R), baseQ[i], one)));

  return {
    scene,
    camera,
    root,
    update(t, p) {
      const ct = t % PERIOD;
      sweep.rotation.y = (ct / PERIOD) * TAU;
      for (const f of faults) {
        const fixAt = (((((f.lon - Math.PI / 2) % TAU) + TAU) % TAU) / TAU) * PERIOD;
        const b = (1 - ease((ct - fixAt) / 0.6)) * Math.min(1, ct / 0.8);
        q.copy(baseQ[f.i]).premultiply(tilt.setFromAxisAngle(f.axis, b * 0.7));
        tiles.setMatrixAt(f.i, m.compose(p3.copy(dirs[f.i]).multiplyScalar(R + b * 0.22), q, one));
        tiles.setColorAt(f.i, col.copy(shade(f.i)).lerp(ACCENT, b));
      }
      tiles.instanceMatrix.needsUpdate = true;
      if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
      core.rotation.set(t * 0.5, t * 0.35, 0);
      inner.rotation.set(-t * 0.2, t * 0.15, 0);
      lattice.rotation.y = -t * 0.04;
      root.rotation.set(0.1, t * 0.08 + (p - 0.5) * 1.2, 0);
    },
  };
}

/* ================================================================ Maintenance : cadran de douze mois, échappement et balancier spiral */
class Spiral extends THREE.Curve<THREE.Vector3> {
  constructor(
    private r0: number,
    private r1: number,
    private turns: number,
  ) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const a = u * this.turns * TAU;
    const r = this.r0 + (this.r1 - this.r0) * u;
    return target.set(Math.cos(a) * r, Math.sin(a) * r, 0);
  }
}

function cycle(lite: boolean): Built {
  const { scene, camera, root } = base([0, 1.2, 8.4]);
  const M = materials();
  const seg = TAU / 12;
  const dial = new THREE.Group();
  root.add(dial);
  const months = Array.from({ length: 12 }, (_, i) => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.11, 16, lite ? 16 : 32, seg - 0.07), M.mid);
    mesh.rotation.z = i * seg + 0.035;
    dial.add(mesh);
    return { mesh, mid: i * seg + seg / 2 };
  });
  dial.add(ticks(60, 1.92, [0.07, 0.014, 0.026], M.moss));
  dial.add(new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.035, 12, 200), M.sage));

  // Roue d'échappement et son pignon, roue moyenne qui engrène le pignon.
  const escape = gear(15, 0.075, 0.1, { saw: true, bore: 0.06, spokes: 5 });
  const escPinion = gear(8, 0.05, 0.22, { bore: 0.04 });
  const third = gear(30, 0.05, 0.1, { spokes: 4, bore: 0.05 });
  const escArbor = new THREE.Group();
  escArbor.position.set(0, -0.35, 0.1);
  escArbor.add(new THREE.Mesh(escape.geo, M.accent));
  const ep = new THREE.Mesh(escPinion.geo, M.steel);
  ep.position.z = -0.18;
  escArbor.add(ep);
  root.add(escArbor);
  const thirdAngle = -2.5;
  const thirdArbor = new THREE.Group();
  const dist = escPinion.pitch + third.pitch;
  thirdArbor.position.set(Math.cos(thirdAngle) * dist, -0.35 + Math.sin(thirdAngle) * dist, -0.08);
  thirdArbor.add(new THREE.Mesh(third.geo, M.mid));
  root.add(thirdArbor);

  // Ancre qui bascule à chaque tic.
  const anchor = new THREE.Group();
  const armShape = new THREE.Shape(
    [[-0.55, -0.05], [0, 0.1], [0.55, -0.05], [0.55, -0.16], [0, -0.03], [-0.55, -0.16]].map(([x, y]) => new THREE.Vector2(x, y)),
  );
  anchor.add(new THREE.Mesh(new THREE.ExtrudeGeometry(armShape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), M.ink));
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.05), M.ink);
  fork.position.set(0, 0.3, 0.03);
  anchor.add(fork);
  for (const s of [-1, 1]) {
    const pallet = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.09), M.accent);
    pallet.position.set(s * 0.52, -0.18, 0.04);
    anchor.add(pallet);
  }
  anchor.position.set(0, 0.48, 0.14);
  root.add(anchor);

  // Balancier : serge, trois bras, vis de réglage, et spiral.
  const balance = new THREE.Group();
  balance.position.set(0, 0.95, 0.42);
  balance.add(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 12, 96), M.steel));
  for (let k = 0; k < 3; k++) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, 0.03), M.steel);
    const a = (k / 3) * TAU;
    arm.position.set(Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0);
    arm.rotation.z = a - Math.PI / 2;
    balance.add(arm);
  }
  const studs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 12, 8), M.accent, 12);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * TAU;
    studs.setMatrixAt(k, new THREE.Matrix4().makeTranslation(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0));
  }
  balance.add(studs);
  root.add(balance);
  const hairspring = new THREE.Mesh(new THREE.TubeGeometry(new Spiral(0.05, 0.3, 9), lite ? 260 : 520, 0.006, 5), M.accent);
  hairspring.position.set(balance.position.x, balance.position.y, balance.position.z + 0.06);
  root.add(hairspring);

  root.rotation.set(-0.55, 0.3, 0);

  return {
    scene,
    camera,
    root,
    update(t, p) {
      const T = t / 1.5;
      const current = Math.floor(T) % 12;
      const frac = T % 1;
      months.forEach(({ mesh, mid }, i) => {
        const lift = i === current ? Math.sin(frac * Math.PI) * 0.22 : 0;
        mesh.position.set(Math.cos(mid) * lift, Math.sin(mid) * lift, lift * 0.8);
        mesh.material = i === current ? M.accent : i < current ? M.moss : M.mid;
      });
      const tick = t * 2;
      const angle = -(Math.floor(tick) + ease((tick % 1) * 4)) * (TAU / 15);
      escArbor.rotation.z = angle;
      thirdArbor.rotation.z = -(escPinion.teeth / third.teeth) * (angle - thirdAngle) + thirdAngle + Math.PI + Math.PI / third.teeth;
      const swing = Math.sin(tick * Math.PI);
      anchor.rotation.z = swing * 0.12;
      balance.rotation.z = swing * 1.6;
      hairspring.rotation.z = swing * 1.6;
      hairspring.scale.setScalar(1 + swing * 0.06);
      dial.rotation.z = (p - 0.5) * 0.4;
    },
  };
}

/* ================================================================ Démo : documents piégés arrêtés par un filet, les autres atteignent l'assistant */
function demo(lite: boolean): Built {
  const { scene, camera, root } = base([-4.4, 2.1, 7.8], [0.7, -0.1, 0], 32);
  const M = materials();
  const r = 0.21;
  const cols = 9;
  const rows = 7;
  const cellsYZ: THREE.Vector2[] = [];
  for (let c = 0; c < cols; c++)
    for (let row = 0; row < rows; row++) cellsYZ.push(new THREE.Vector2((row - (rows - 1) / 2 + (c % 2 ? 0.5 : 0)) * Math.sqrt(3) * r, (c - (cols - 1) / 2) * 1.5 * r));
  const ringGeo = new THREE.TorusGeometry(r * 0.92, 0.024, 6, 6);
  ringGeo.rotateY(Math.PI / 2);
  const net = new THREE.InstancedMesh(ringGeo, M.tinted, cellsYZ.length);
  cellsYZ.forEach((c, i) => {
    net.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, c.x, c.y));
    net.setColorAt(i, SAGE);
  });
  root.add(net);
  const span = (cols / 2) * 1.5 * r + 0.08;
  const postGeo = lathe([[0.1, -1.6], [0.1, -1.5], [0.05, -1.45], [0.05, 1.35], [0.08, 1.4], [0.06, 1.48], [0, 1.5]], 24);
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, M.ink);
    post.position.set(0, 0, s * span);
    root.add(post);
  }
  for (const y of [-1.38, 1.32]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, span * 2, 12), M.steel);
    rail.rotation.x = Math.PI / 2;
    rail.position.y = y;
    root.add(rail);
  }

  // L'assistant : une tour à baies, voyants qui s'allument à chaque document reçu.
  const tower = new THREE.Group();
  tower.position.set(2.1, -0.2, 0);
  tower.add(new THREE.Mesh(new RoundedBoxGeometry(0.9, 2.6, 1.6, 3, 0.08), M.porcelain));
  const bays = 8;
  const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.05, 0.08), M.tinted, bays * 6);
  const bayGeo = new RoundedBoxGeometry(0.04, 0.22, 1.36, 2, 0.015);
  for (let b = 0; b < bays; b++) {
    const y = 1.05 - b * 0.3;
    const bay = new THREE.Mesh(bayGeo, M.sage);
    bay.position.set(-0.45, y, 0);
    tower.add(bay);
    for (let k = 0; k < 6; k++) {
      leds.setMatrixAt(b * 6 + k, new THREE.Matrix4().makeTranslation(-0.48, y, -0.55 + k * 0.1));
      leds.setColorAt(b * 6 + k, SAGE);
    }
  }
  tower.add(leds);
  root.add(tower);

  // Documents : feuille à coin corné, extrudée finement.
  const sheetShape = new THREE.Shape([[-0.08, -0.11], [0.08, -0.11], [0.08, 0.06], [0.03, 0.11], [-0.08, 0.11]].map(([x, y]) => new THREE.Vector2(x, y)));
  const sheet = new THREE.ExtrudeGeometry(sheetShape, { depth: 0.008, bevelEnabled: false });
  sheet.rotateY(Math.PI / 2);
  const N = lite ? 28 : 46;
  const docs = Array.from({ length: N }, (_, i) => ({
    cell: Math.floor(hash(i, 11) * cellsYZ.length),
    bay: Math.floor(hash(i, 4) * bays),
    speed: 0.08 + hash(i, 5) * 0.06,
    phase: hash(i, 9),
    bad: i % 3 === 0,
  }));
  const flock = new THREE.InstancedMesh(sheet, M.tinted, N);
  docs.forEach((d, i) => flock.setColorAt(i, d.bad ? ACCENT : MID));
  root.add(flock);

  const grid = new THREE.GridHelper(8, 32, "#c9d6c6", "#dfe6dc");
  grid.position.y = -1.62;
  root.add(grid);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p3 = new THREE.Vector3();
  const s3 = new THREE.Vector3();
  const glow = new Float32Array(cellsYZ.length);
  const ledGlow = new Float32Array(bays);
  const col = new THREE.Color();
  const WALL = -0.12;
  const START = -2.9;
  const END = 1.65;

  return {
    scene,
    camera,
    root,
    update(t, p) {
      glow.fill(0);
      ledGlow.fill(0);
      docs.forEach((d, i) => {
        const x = START + ((t * d.speed + d.phase) % 1) * (END - START);
        const c = cellsYZ[d.cell];
        let k = 1;
        let px = x;
        let y = c.x;
        let z = c.y;
        if (d.bad && x > WALL) {
          const over = (x - WALL) / 0.45;
          k = Math.max(0, 1 - over);
          px = WALL - 0.03;
          glow[d.cell] = Math.max(glow[d.cell], k);
        } else if (x > 0.6) {
          // Après le filet, le document rejoint une baie de la tour.
          const u = (x - 0.6) / (END - 0.6);
          y += (1.05 - d.bay * 0.3 - 0.2 - y) * ease(u);
          z *= 1 - ease(u) * 0.8;
          k = 1 - Math.max(0, (u - 0.75) / 0.25);
          if (u > 0.7) ledGlow[d.bay] = Math.max(ledGlow[d.bay], 1 - Math.abs(u - 0.9) * 4);
        }
        e.set(Math.sin(t * 2 + i) * 0.35, 0, Math.sin(t * 1.3 + i * 2) * 0.2);
        flock.setMatrixAt(i, m.compose(p3.set(px, y + Math.sin(t * 1.7 + i) * 0.03, z), q.setFromEuler(e), s3.setScalar(k)));
      });
      flock.instanceMatrix.needsUpdate = true;
      glow.forEach((g, i) => net.setColorAt(i, col.copy(SAGE).lerp(ACCENT, g)));
      if (net.instanceColor) net.instanceColor.needsUpdate = true;
      const frame = Math.floor(t * 4);
      for (let b = 0; b < bays; b++)
        for (let k = 0; k < 6; k++) {
          const blink = hash(b * 6 + k + frame * 97, 2) > 0.75 ? 0.45 : 0;
          leds.setColorAt(b * 6 + k, col.copy(SAGE).lerp(ACCENT, Math.min(1, Math.max(ledGlow[b], blink))));
        }
      if (leds.instanceColor) leds.instanceColor.needsUpdate = true;
      root.rotation.y = (p - 0.5) * 0.5;
    },
  };
}

/* ================================================================ IA locale : tour serveur ouverte et NAS dans un périmètre clôturé
   Source : assets/blender/modele-serveur.py. Animation : hélices, voyants, et des documents qui tournent
   à l'intérieur de la clôture sans jamais la franchir. */
function serveur(lite: boolean): Built {
  const { scene, camera, root } = base([0, 2.8, 6.9], [0, -0.3, 0]);
  const M = materials();
  const model = new THREE.Group();
  root.add(model);
  const fans: THREE.Object3D[] = [];
  const leds: THREE.MeshPhysicalMaterial[] = [];

  loadModel("/models/modele-serveur.glb", M, model, 5.6, (g) => {
    g.traverse((o) => {
      if (/^fan_\d+$/.test(o.name)) fans.push(o);
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh && /^led_\d+$/.test(mesh.name)) {
        const mat = M.tinted.clone();
        mesh.material = mat;
        leds.push(mat);
      }
    });
    // Orbite centrée sur le socle, à son échelle : l'origine Blender est le centre du dessus du socle.
    flock.position.copy(g.position);
    flock.scale.copy(g.scale);
  });

  // Documents en orbite entre la tour et la clôture.
  const sheetShape = new THREE.Shape([[-0.09, -0.12], [0.09, -0.12], [0.09, 0.06], [0.03, 0.12], [-0.09, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)));
  const sheet = new THREE.ExtrudeGeometry(sheetShape, { depth: 0.01, bevelEnabled: false });
  const N = lite ? 12 : 22;
  // Au-dessus du NAS (0,7) et en deçà de la clôture (rayon 2,58).
  const docs = Array.from({ length: N }, (_, i) => ({ r: 1.8 + hash(i, 3) * 0.5, y: 0.9 + hash(i, 6) * 1.4, a: hash(i, 8) * TAU, s: 0.18 + hash(i, 2) * 0.16 }));
  const flock = new THREE.InstancedMesh(sheet, M.tinted, N);
  docs.forEach((_, i) => flock.setColorAt(i, i % 4 === 0 ? ACCENT : MID));
  root.add(flock);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p3 = new THREE.Vector3();
  const s3 = new THREE.Vector3(1, 1, 1);
  let last = 0;
  root.rotation.set(0, 0, 0);

  return {
    scene,
    camera,
    root,
    update(t, p) {
      const dt = Math.min(0.1, Math.max(0, t - last));
      last = t;
      fans.forEach((f, i) => f.rotateY(dt * (7 + (i % 3))));
      const frame = Math.floor(t * 6);
      leds.forEach((mat, i) => mat.color.copy(PORCELAIN).lerp(ACCENT, t === 0 || hash(i + frame * 17, 4) > 0.45 ? 1 : 0.15));
      docs.forEach((d, i) => {
        const a = d.a + t * d.s;
        e.set(0, -a + Math.PI / 2, Math.sin(t + i) * 0.15);
        flock.setMatrixAt(i, m.compose(p3.set(Math.cos(a) * d.r, d.y + Math.sin(t * 1.3 + i) * 0.06, Math.sin(a) * d.r), q.setFromEuler(e), s3));
      });
      flock.instanceMatrix.needsUpdate = true;
      root.rotation.y = (p - 0.5) * 0.5;
    },
  };
}

/* ================================================================ Modèles Blender (GLB compressé Draco)
   Les matériaux du GLB portent les noms de ceux du site (accent, porcelain…) et sont remplacés par les siens.
   Le modèle est centré et mis à la largeur `width`, puis `ready` reçoit la scène pour brancher l'animation. */
function loadModel(url: string, M: ReturnType<typeof materials>, parent: THREE.Group, width: number, ready: (g: THREE.Group) => void) {
  const swap: Record<string, THREE.Material> = { accent: M.accent, porcelain: M.porcelain, sage: M.sage, moss: M.moss, mid: M.mid, ink: M.ink, steel: M.steel, tinted: M.tinted };
  const draco = new DRACOLoader().setDecoderPath("/draco/");
  new GLTFLoader().setDRACOLoader(draco).load(
    url,
    (gltf) => {
      draco.dispose();
      const g = gltf.scene;
      g.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const name = (mesh.material as THREE.Material).name;
        (mesh.material as THREE.Material).dispose();
        mesh.material = swap[name] ?? M.porcelain;
      });
      const box = new THREE.Box3().setFromObject(g);
      const k = width / box.getSize(new THREE.Vector3()).x;
      g.scale.setScalar(k);
      g.position.copy(box.getCenter(new THREE.Vector3()).multiplyScalar(-k));
      parent.add(g);
      g.updateMatrixWorld(true);
      ready(g);
      // Mouvement réduit : la scène ne se redessine qu'au défilement, on en demande un.
      window.dispatchEvent(new Event("scroll"));
    },
    undefined,
    () => draco.dispose(),
  );
}

/* ================================================================ Modèle entraîné : banc d'entraînement modélisé dans Blender
   Source : assets/blender/modele-entraine.py (régénère le .blend et le GLB). Les matériaux du GLB portent les noms
   de ceux du site et sont remplacés ici. Animation : les documents quittent le bac, l'activation traverse les couches,
   la courbe d'erreur se trace sur le pupitre et l'aiguille de précision monte. */
function reseau(): Built {
  const { scene, camera, root } = base([0, 1.2, 9.2], [0, -0.2, 0]);
  const M = materials();
  const nodes: { mesh: THREE.Mesh; layer: number; mat: THREE.MeshPhysicalMaterial }[] = [];
  // Chaque document part du bac et entre par l'avant dans un neurone d'entrée, sans traverser les colonnes.
  const docs: { mesh: THREE.Object3D; path: THREE.CubicBezierCurve3 }[] = [];
  const clip = new THREE.Plane();
  let loss: THREE.Object3D | null = null;
  let needle: THREE.Object3D | null = null;
  let needle0 = 0;
  const model = new THREE.Group();
  root.add(model);

  loadModel("/models/modele-entraine.glb", M, model, 6.4, (g) => {
      g.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        // Les 78 liens restent clairs : le trait d'encre suffit à les dessiner.
        if (mesh.name === "liens") mesh.material = M.sage;
        const node = /^node_(\d)_/.exec(mesh.name);
        if (node) {
          const mat = M.tinted.clone();
          mesh.material = mat;
          nodes.push({ mesh, layer: Number(node[1]), mat });
        }
      });

      const found: THREE.Object3D[] = [];
      g.traverse((o) => /^doc_\d$/.test(o.name) && found.push(o));
      const at = (o: THREE.Object3D) => model.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
      found.forEach((o, i) => {
        const node = g.getObjectByName(`node_0_${i}`);
        if (!node) return;
        const from = at(o);
        const end = at(node).add(new THREE.Vector3(0, 0, 0.42));
        const path = new THREE.CubicBezierCurve3(from, from.clone().add(new THREE.Vector3(0.2, 1.1, 0.9)), end.clone().add(new THREE.Vector3(-0.8, 0.1, 0.5)), end);
        docs.push({ mesh: o, path });
        model.attach(o);
      });
      loss = g.getObjectByName("loss") ?? null;
      if (loss) {
        const lossMat = M.porcelain.clone();
        lossMat.clippingPlanes = [clip];
        (loss as THREE.Mesh).material = lossMat;
      }
      needle = g.getObjectByName("aiguille") ?? null;
      needle0 = needle?.rotation.z ?? 0;
  });

  const ax = new THREE.Vector3();
  const pt = new THREE.Vector3();
  root.rotation.set(0.06, -0.18, 0);

  return {
    scene,
    camera,
    root,
    update(t, p) {
      // Un cycle d'entraînement toutes les 9 s ; à t = 0 (mouvement réduit), l'état final.
      const u = t === 0 ? 1 : (t / 9) % 1;
      const wave = (t * 1.4) % 5;
      for (const n of nodes) {
        const g = Math.max(0, 1 - Math.abs(wave - n.layer - 0.5) * 1.3);
        n.mat.color.copy(PORCELAIN).lerp(ACCENT, g * (0.35 + 0.65 * u));
      }
      docs.forEach((d, i) => {
        // Départ décalé ; une pause dans le bac entre deux vols. Mouvement réduit : tous dans le bac.
        const k = t === 0 ? 0 : Math.max(0, ((t * 0.32 + i * 0.25) % 1) * 1.35 - 0.35);
        d.path.getPoint(ease(k), d.mesh.position);
        d.mesh.rotation.set((Math.PI / 2) * ease(Math.min(1, k * 1.6)), 0, Math.sin(k * Math.PI) * 0.25);
        d.mesh.scale.setScalar(1 - Math.max(0, (k - 0.75) / 0.25));
      });
      if (loss) {
        // Plan de découpe qui avance le long du pupitre (axe X local de la courbe).
        const geo = (loss as THREE.Mesh).geometry;
        if (!geo.boundingBox) geo.computeBoundingBox();
        const box = geo.boundingBox!;
        loss.updateWorldMatrix(true, false);
        ax.setFromMatrixColumn(loss.matrixWorld, 0).normalize();
        pt.set(box.min.x + (box.max.x - box.min.x) * ease(Math.min(1, u * 1.15)), 0, 0).applyMatrix4(loss.matrixWorld);
        clip.setFromNormalAndCoplanarPoint(ax.negate(), pt);
      }
      if (needle) needle.rotation.z = needle0 - THREE.MathUtils.degToRad(150) * ease(Math.min(1, u * 1.15));
      root.rotation.y = -0.18 + (p - 0.5) * 0.3;
    },
  };
}

export const builders: Record<string, (lite: boolean) => Built> = { noyau, scan, gears, sponge, shield, cycle, demo, serveur, reseau };
