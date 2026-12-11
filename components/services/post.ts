// Post-traitement des scènes Services : occlusion ambiante (GTAO) pour les ombres de contact,
// puis un trait d'encre sur les silhouettes et les arêtes vives, façon dessin technique.
// Une chaîne par emplacement, dimensionnée à son rectangle. La transparence est conservée
// pour que l'objet se pose sur le panneau HTML.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const InkShader = {
  name: "InkShader",
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    tDepth: { value: null as THREE.Texture | null },
    tNormal: { value: null as THREE.Texture | null },
    resolution: { value: new THREE.Vector2(1, 1) },
    cameraNear: { value: 0.1 },
    cameraFar: { value: 60 },
    strength: { value: 0.5 },
    // Vert forêt du site (#2f4a3a), en linéaire.
    ink: { value: new THREE.Color("#2f4a3a") },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform sampler2D tNormal;
    uniform vec2 resolution;
    uniform float cameraNear;
    uniform float cameraFar;
    uniform float strength;
    uniform vec3 ink;
    varying vec2 vUv;

    float viewZ(vec2 uv) {
      return perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar);
    }

    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 px = 1.0 / resolution;
      float z = viewZ(vUv);
      vec3 n = unpackRGBToNormal(texture2D(tNormal, vUv).rgb);
      float dEdge = 0.0;
      float nEdge = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = i == 0 ? vec2(px.x, 0.0) : i == 1 ? vec2(-px.x, 0.0) : i == 2 ? vec2(0.0, px.y) : vec2(0.0, -px.y);
        float zi = viewZ(vUv + o);
        dEdge = max(dEdge, abs(zi - z) / max(min(abs(z), abs(zi)), 1e-3));
        vec3 ni = unpackRGBToNormal(texture2D(tNormal, vUv + o).rgb);
        nEdge = max(nEdge, 1.0 - dot(n, ni));
      }
      float e = max(smoothstep(0.02, 0.08, dEdge), smoothstep(0.4, 0.85, nEdge)) * strength;
      // Encre posée « par-dessus » (couleurs prémultipliées) : la silhouette déborde aussi sur le fond transparent.
      gl_FragColor = vec4(c.rgb * (1.0 - e) + ink * e, c.a * (1.0 - e) + e);
    }`,
};

export type Post = { composer: EffectComposer; ink: ShaderPass; w: number; h: number };

/** `lite` (téléphone) : même chaîne, avec moins d'échantillons pour tenir la cadence. */
export function createPost(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, lite = false): Post {
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: lite ? 4 : 8 });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(renderer.getPixelRatio());

  composer.addPass(new RenderPass(scene, camera));

  const ao = new GTAOPass(scene, camera, 1, 1);
  ao.blendIntensity = 0.85;
  ao.updateGtaoMaterial({ radius: 0.4, distanceExponent: 1.5, thickness: 1, scale: 1.2, samples: lite ? 8 : 16 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: lite ? 8 : 16 });
  composer.addPass(ao);

  const ink = new ShaderPass(InkShader);
  ink.uniforms.tDepth.value = ao.depthTexture;
  ink.uniforms.tNormal.value = ao.normalTexture;
  ink.uniforms.cameraNear.value = camera.near;
  ink.uniforms.cameraFar.value = camera.far;
  composer.addPass(ink);

  composer.addPass(new OutputPass());
  return { composer, ink, w: 0, h: 0 };
}

/** Rendu d'une scène par sa chaîne, dans le viewport et le scissor déjà réglés sur l'emplacement. */
export function renderPost(post: Post, width: number, height: number, pixelRatio: number) {
  const w = Math.round(width);
  const h = Math.round(height);
  if (w !== post.w || h !== post.h) {
    post.w = w;
    post.h = h;
    post.composer.setSize(w, h);
    post.ink.uniforms.resolution.value.set(w * pixelRatio, h * pixelRatio);
  }
  post.composer.render();
}

export function disposePost(post: Post) {
  for (const pass of post.composer.passes) pass.dispose();
  post.composer.dispose();
}
