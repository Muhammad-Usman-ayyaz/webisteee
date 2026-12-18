"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Abstract "connected business" object: a sphere of nodes linked to their nearest neighbours,
 * an inner wireframe core and an orbiting ring. three.js is loaded only on the client, after
 * first paint, and rendering pauses whenever the canvas is off-screen or the tab is hidden.
 */
export default function HeroScene({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [light, setLight] = useState(false);

  // Rebuild the scene when the visitor switches between the dark and light theme.
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setLight(root.classList.contains("theme-light"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    // Skip WebGL entirely where it isn't available; the CSS glow behind stays as a fallback.
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;

    import("three").then((THREE) => {
      if (disposed || !host) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 768px)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0, 9.5);

      const group = new THREE.Group();
      scene.add(group);

      // Soft round sprite for points.
      const sprite = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d")!;
        const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grd.addColorStop(0, "rgba(255,255,255,1)");
        grd.addColorStop(0.35, "rgba(255,255,255,0.55)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 64, 64);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();

      // Colours follow the site theme: bright lime and white on dark, deep green and ink on light.
      const isLight = () => light;
      const blend = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      const blue = new THREE.Color(isLight() ? "#2F6B00" : "#5C7A00");
      const cyan = new THREE.Color(isLight() ? "#3A7300" : "#C5F02C");
      const white = new THREE.Color(isLight() ? "#0A0C0F" : "#F2F4EF");

      // 1. Node sphere (Fibonacci distribution) with a little organic displacement.
      const N = small ? 260 : 420;
      const R = 2.6;
      const nodes: InstanceType<typeof THREE.Vector3>[] = [];
      const pos = new Float32Array(N * 3);
      const col = new Float32Array(N * 3);
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const th = golden * i;
        const wobble = 1 + 0.06 * Math.sin(i * 12.9898) * Math.cos(i * 4.1414);
        const v = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(R * wobble);
        nodes.push(v);
        pos.set([v.x, v.y, v.z], i * 3);
        const c = blue.clone().lerp(cyan, (y + 1) / 2).lerp(white, Math.random() < 0.06 ? 0.7 : 0);
        col.set([c.r, c.g, c.b], i * 3);
      }
      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      nodeGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const nodeMat = new THREE.PointsMaterial({
        size: small ? 0.11 : 0.095,
        map: sprite,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: blend,
        opacity: 0,
      });
      group.add(new THREE.Points(nodeGeo, nodeMat));

      // 2. Links between near neighbours.
      const linkPos: number[] = [];
      const linkCol: number[] = [];
      const maxD = R * (small ? 0.36 : 0.3);
      for (let i = 0; i < N; i++) {
        let links = 0;
        for (let j = i + 1; j < N && links < 3; j++) {
          const d = nodes[i].distanceTo(nodes[j]);
          if (d < maxD) {
            links++;
            linkPos.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
            const a = 1 - d / maxD;
            const c = blue.clone().lerp(cyan, (nodes[i].y / R + 1) / 2).multiplyScalar(0.35 + a * 0.65);
            linkCol.push(c.r, c.g, c.b, c.r, c.g, c.b);
          }
        }
      }
      const linkGeo = new THREE.BufferGeometry();
      linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(linkPos, 3));
      linkGeo.setAttribute("color", new THREE.Float32BufferAttribute(linkCol, 3));
      const linkMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: blend,
        depthWrite: false,
      });
      group.add(new THREE.LineSegments(linkGeo, linkMat));

      // 3. Inner wireframe core.
      const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: cyan,
        wireframe: true,
        transparent: true,
        opacity: 0,
        blending: blend,
        depthWrite: false,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      // 4. Orbit ring of fine particles.
      const ringCount = small ? 380 : 700;
      const ringPos = new Float32Array(ringCount * 3);
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const rr = 3.55 + (Math.random() - 0.5) * 0.35;
        ringPos.set([Math.cos(a) * rr, (Math.random() - 0.5) * 0.08, Math.sin(a) * rr], i * 3);
      }
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPos, 3));
      const ringMat = new THREE.PointsMaterial({
        size: 0.03,
        map: sprite,
        color: new THREE.Color("#DDF49A"),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: blend,
      });
      const ring = new THREE.Points(ringGeo, ringMat);
      ring.rotation.set(1.15, 0, 0.35);
      group.add(ring);

      // Sizing.
      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // Pointer-reactive tilt (window-level so it responds anywhere in the hero).
      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        target.x = (e.clientX / window.innerWidth - 0.5) * 2;
        target.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

      // Render loop, paused when not visible.
      let visible = true;
      let raf = 0;
      const start = performance.now();
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf && !reduced) loop();
      });
      io.observe(host);
      const onVis = () => {
        if (document.hidden) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (visible && !raf && !reduced) loop();
      };
      document.addEventListener("visibilitychange", onVis);

      const fade = (t: number) => Math.min(1, t / 1.6);
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);

      const draw = (t: number) => {
        const intro = ease(fade(t));
        nodeMat.opacity = 0.95 * intro;
        linkMat.opacity = 0.42 * intro;
        coreMat.opacity = 0.16 * intro;
        ringMat.opacity = 0.55 * intro;
        const s = 0.82 + 0.18 * intro + Math.sin(t * 0.8) * 0.012;
        group.scale.setScalar(s);

        group.rotation.y += ((t * 0.08 + target.x * 0.45) - group.rotation.y) * 0.05;
        group.rotation.x += ((target.y * 0.3 + 0.12) - group.rotation.x) * 0.05;
        core.rotation.y = -t * 0.25;
        core.rotation.z = t * 0.12;
        ring.rotation.z = 0.35 + t * 0.05;
        renderer.render(scene, camera);
      };

      function loop() {
        raf = requestAnimationFrame(loop);
        draw((performance.now() - start) / 1000);
      }

      if (reduced) draw(10);
      else loop();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVis);
        [nodeGeo, linkGeo, coreGeo, ringGeo].forEach((g) => g.dispose());
        [nodeMat, linkMat, coreMat, ringMat].forEach((m) => m.dispose());
        sprite.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [light]);

  return (
    <div className={`relative ${className}`}>
      {/* CSS glow: visible immediately, and the fallback when WebGL is unavailable. */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(197,240,44,0.55),rgba(197,240,44,0.12)_60%,transparent)] blur-2xl"
      />
      <div
        ref={hostRef}
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
