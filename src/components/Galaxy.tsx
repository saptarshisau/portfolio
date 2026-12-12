"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  attribute vec3 p1;
  attribute vec3 p2;
  attribute vec3 p3;
  attribute vec3 p4;
  attribute vec3 aColor;
  attribute float aRand;
  uniform float uStage;
  uniform float uTime;
  uniform float uSize;
  uniform float uBurst;
  uniform vec2 uMouse;
  uniform float uPixel;
  varying vec3 vColor;
  varying float vAlpha;

  float st(float s, float i){
    return smoothstep(0.0, 1.0, clamp((s - i) * 1.35 - aRand * 0.35, 0.0, 1.0));
  }

  void main(){
    vec3 pos = position;
    pos = mix(pos, p1, st(uStage, 0.0));
    pos = mix(pos, p2, st(uStage, 1.0));
    pos = mix(pos, p3, st(uStage, 2.0));
    pos = mix(pos, p4, st(uStage, 3.0));

    float t = uTime * 0.6 + aRand * 6.2831;
    pos += vec3(sin(t), cos(t * 1.3), sin(t * 0.7)) * 0.035;
    pos *= 1.0 + uBurst * (0.4 + aRand * 0.9);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    vec2 d = ndc - uMouse;
    float len = length(d * vec2(1.6, 1.0));
    float force = smoothstep(0.32, 0.0, len);
    mv.xy += normalize(d + 0.0001) * force * 0.55 * (-mv.z) * 0.18;

    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.45 + aRand * 1.1) * (1.0 + force * 1.8);
    gl_PointSize = size * uPixel * (7.0 / -mv.z);
    vColor = mix(aColor, vec3(0.55, 0.91, 1.0), force * 0.9);
    vAlpha = 0.55 + 0.45 * sin(t * 2.0 + aRand * 10.0) * 0.5 + 0.25;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uOpacity;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(vColor, glow * vAlpha * uOpacity);
  }
`;

function rand(seed: { v: number }) {
  seed.v = (seed.v * 16807) % 2147483647;
  return (seed.v - 1) / 2147483646;
}

function build(count: number) {
  const s = { v: 1337 };
  const r = () => rand(s);
  const g = (n = 3) => {
    let x = 0;
    for (let i = 0; i < n; i++) x += r();
    return x / n - 0.5;
  };

  const p0 = new Float32Array(count * 3);
  const p1 = new Float32Array(count * 3);
  const p2 = new Float32Array(count * 3);
  const p3 = new Float32Array(count * 3);
  const p4 = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const rnd = new Float32Array(count);

  const coral = new THREE.Color("#7cc8ff");
  const bone = new THREE.Color("#f4f7ff");
  const sea = new THREE.Color("#ffb3d1");
  const sun = new THREE.Color("#ffe2a3");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const a = r();
    rnd[i] = a;

    // 0: spiral galaxy
    const arms = 3;
    const radius = Math.pow(r(), 1.6) * 5.2;
    const arm = ((i % arms) / arms) * Math.PI * 2;
    const spin = radius * 1.15;
    const spread = 0.38 * (1 - radius / 6.5) + 0.12;
    p0[i3] = Math.cos(arm + spin) * radius + g() * spread * 2.2;
    p0[i3 + 1] = g() * spread * 1.2 * (1.2 - radius / 6);
    p0[i3 + 2] = Math.sin(arm + spin) * radius + g() * spread * 2.2;

    // 1: sphere shell with jitter
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const rs = 2.6 + g() * 0.18;
    const sq = Math.sqrt(1 - u * u);
    p1[i3] = sq * Math.cos(th) * rs;
    p1[i3 + 1] = u * rs;
    p1[i3 + 2] = sq * Math.sin(th) * rs;

    // 2: double helix (agent trajectory)
    const tt = (r() - 0.5) * 9;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const rung = r() < 0.12;
    const hr = rung ? r() * 1.1 : 1.1 + g() * 0.08;
    p2[i3] = Math.cos(tt * 1.4 + strand) * hr * (rung ? (r() < 0.5 ? -1 : 1) : 1);
    p2[i3 + 1] = tt * 0.62;
    p2[i3 + 2] = Math.sin(tt * 1.4 + strand) * hr;

    // 3: torus ring
    const ta = r() * Math.PI * 2;
    const tb = r() * Math.PI * 2;
    const R = 3.0;
    const tr = 0.55 + g() * 0.25;
    p3[i3] = (R + tr * Math.cos(tb)) * Math.cos(ta);
    p3[i3 + 1] = tr * Math.sin(tb);
    p3[i3 + 2] = (R + tr * Math.cos(tb)) * Math.sin(ta);

    // 4: deep starfield
    p4[i3] = (r() - 0.5) * 22;
    p4[i3 + 1] = (r() - 0.5) * 14;
    p4[i3 + 2] = (r() - 0.5) * 16 - 2;

    const pick = r();
    const c = pick < 0.5 ? bone : pick < 0.78 ? coral : pick < 0.93 ? sea : sun;
    const core = Math.max(0, 1 - radius / 1.6);
    const mixed = c.clone().lerp(sun, core * 0.6);
    col[i3] = mixed.r;
    col[i3 + 1] = mixed.g;
    col[i3 + 2] = mixed.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(p0, 3));
  geo.setAttribute("p1", new THREE.BufferAttribute(p1, 3));
  geo.setAttribute("p2", new THREE.BufferAttribute(p2, 3));
  geo.setAttribute("p3", new THREE.BufferAttribute(p3, 3));
  geo.setAttribute("p4", new THREE.BufferAttribute(p4, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
  return geo;
}

export default function Galaxy() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 2.6, 9);
    camera.lookAt(0, 0, 0);

    const geo = build(small ? 9000 : 22000);
    const uniforms = {
      uStage: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: small ? 2.3 : 2.0 },
      uBurst: { value: 0 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uPixel: { value: dpr },
      uOpacity: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    group.rotation.x = 0.25;
    scene.add(group);

    // distant twinkling sky, always present
    const skyCount = small ? 900 : 2200;
    const skyPos = new Float32Array(skyCount * 3);
    const skyRnd = new Float32Array(skyCount);
    for (let i = 0; i < skyCount; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const r = 30 + Math.random() * 20;
      const sq = Math.sqrt(1 - u * u);
      skyPos[i * 3] = sq * Math.cos(th) * r;
      skyPos[i * 3 + 1] = u * r;
      skyPos[i * 3 + 2] = sq * Math.sin(th) * r;
      skyRnd[i] = Math.random();
    }
    const skyGeo = new THREE.BufferGeometry();
    skyGeo.setAttribute("position", new THREE.BufferAttribute(skyPos, 3));
    skyGeo.setAttribute("aRand", new THREE.BufferAttribute(skyRnd, 1));
    const skyMat = new THREE.ShaderMaterial({
      uniforms: { uTime: uniforms.uTime, uPixel: uniforms.uPixel, uOpacity: uniforms.uOpacity },
      vertexShader: `
        attribute float aRand;
        uniform float uTime; uniform float uPixel;
        varying float vTw; varying float vR;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          vTw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.8 + aRand * 2.5) + aRand * 40.0), 3.0);
          vR = aRand;
          gl_PointSize = (1.0 + aRand * aRand * 3.2) * uPixel * (1.0 + vTw * 0.6);
        }`,
      fragmentShader: `
        uniform float uOpacity; varying float vTw; varying float vR;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.5, 0.0, d);
          float cross = max(0.0, 1.0 - abs(c.x) * 14.0) * max(0.0, 1.0 - abs(c.y) * 2.2)
                      + max(0.0, 1.0 - abs(c.y) * 14.0) * max(0.0, 1.0 - abs(c.x) * 2.2);
          vec3 col = mix(vec3(0.75, 0.86, 1.0), vec3(1.0, 0.92, 0.8), step(0.8, vR));
          float a = (pow(core, 2.5) + cross * step(0.9, vR) * 0.6) * vTw * uOpacity;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sky = new THREE.Points(skyGeo, skyMat);
    scene.add(sky);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 760 ? 12.5 : 9;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = new THREE.Vector2(9, 9);
    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      target.x = mouse.x;
      target.y = mouse.y;
    };
    const onLeave = () => mouse.set(9, 9);
    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a,button,input,textarea")) return;
      uniforms.uBurst.value = 0.55;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);

    let stageTarget = 0;
    const onStage = (e: Event) => {
      stageTarget = (e as CustomEvent<number>).detail;
    };
    window.addEventListener("galaxy:stage", onStage);

    let visible = true;
    const onVis = () => (visible = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    const timer = new THREE.Timer();
    const offsets = [2.4, 3.1, 2.6, 0, 0];
    let elapsed = 0;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      elapsed += dt;
      const t = elapsed;
      const ox = window.innerWidth < 900 ? 0 : offsets[stageTarget] ?? 0;
      group.position.x += (ox - group.position.x) * Math.min(1, dt * 1.8);
      uniforms.uTime.value = reduce ? 0 : t;
      uniforms.uStage.value += (stageTarget - uniforms.uStage.value) * Math.min(1, dt * 2.2);
      uniforms.uBurst.value *= Math.pow(0.04, dt);
      uniforms.uOpacity.value += (1 - uniforms.uOpacity.value) * dt * 1.2;
      uniforms.uMouse.value.lerp(mouse, Math.min(1, dt * 8));
      if (!reduce) group.rotation.y += dt * (0.06 + (stageTarget === 3 ? 0.08 : 0));
      group.rotation.x += (0.25 + target.y * 0.18 - group.rotation.x) * dt * 2;
      group.rotation.z += (-target.x * 0.12 - group.rotation.z) * dt * 2;
      sky.rotation.y += dt * 0.004;
      sky.rotation.x = group.rotation.x * 0.15;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("galaxy:stage", onStage);
      document.removeEventListener("visibilitychange", onVis);
      timer.dispose();
      geo.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="galaxy" aria-hidden="true" />;
}
