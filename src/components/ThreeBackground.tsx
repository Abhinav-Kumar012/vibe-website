import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 4000);
    camera.position.set(0, 0, 900);

    /* ── Floating data-stream particles ── */
    const streamCount = 800;
    const sPos = new Float32Array(streamCount * 3);
    const sVel = new Float32Array(streamCount * 3);
    const sColors = new Float32Array(streamCount * 3);

    for (let i = 0; i < streamCount; i++) {
      sPos[i * 3]     = (Math.random() - 0.5) * 2400;
      sPos[i * 3 + 1] = (Math.random() - 0.5) * 1600;
      sPos[i * 3 + 2] = (Math.random() - 0.5) * 1200;
      sVel[i * 3]     = (Math.random() - 0.5) * 0.15;
      sVel[i * 3 + 1] = -(0.2 + Math.random() * 0.5);
      sVel[i * 3 + 2] = 0;
      // Colors: mix of indigo, cyan, violet
      const pick = Math.random();
      if (pick < 0.33) { sColors[i*3]=0.38; sColors[i*3+1]=0.40; sColors[i*3+2]=0.98; }
      else if (pick < 0.66) { sColors[i*3]=0.02; sColors[i*3+1]=0.71; sColors[i*3+2]=0.83; }
      else { sColors[i*3]=0.65; sColors[i*3+1]=0.55; sColors[i*3+2]=0.98; }
    }
    const sGeo = new THREE.BufferGeometry();
    const sBuf = new THREE.BufferAttribute(sPos, 3); sBuf.setUsage(THREE.DynamicDrawUsage);
    const sCBuf = new THREE.BufferAttribute(sColors, 3);
    sGeo.setAttribute("position", sBuf);
    sGeo.setAttribute("color", sCBuf);
    const sMat = new THREE.PointsMaterial({ size: 2.8, vertexColors: true, transparent: true, opacity: 0.7 });
    const streamPoints = new THREE.Points(sGeo, sMat);
    scene.add(streamPoints);

    /* ── Neural network nodes ── */
    const nodeCount = 120;
    const nPos: THREE.Vector3[] = [];
    const nVel: THREE.Vector3[] = [];
    const nMeshes: THREE.Mesh[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const p = new THREE.Vector3(
        (Math.random() - 0.5) * 1800,
        (Math.random() - 0.5) * 1100,
        (Math.random() - 0.5) * 800
      );
      nPos.push(p);
      nVel.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.35,
        (Math.random() - 0.5) * 0.35,
        (Math.random() - 0.5) * 0.15
      ));
      const hue = Math.random() > 0.5 ? 0.63 : 0.75;
      const col = new THREE.Color().setHSL(hue, 1, 0.6);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(3.5, 6, 6),
        new THREE.MeshBasicMaterial({ color: col })
      );
      mesh.position.copy(p);
      scene.add(mesh);
      nMeshes.push(mesh);
    }

    /* ── Edge lines between nodes ── */
    const MAX_EDGES = 500;
    const ePos = new Float32Array(MAX_EDGES * 6);
    const eGeo = new THREE.BufferGeometry();
    const eBuf = new THREE.BufferAttribute(ePos, 3); eBuf.setUsage(THREE.DynamicDrawUsage);
    eGeo.setAttribute("position", eBuf);
    eGeo.setDrawRange(0, 0);
    const eLines = new THREE.LineSegments(
      eGeo,
      new THREE.LineBasicMaterial({ color: 0x4f46e5, transparent: true, opacity: 0.14 })
    );
    scene.add(eLines);

    /* ── Central "AI core" – nested icosahedra ── */
    const core1 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(110, 5),
      new THREE.MeshBasicMaterial({ color: 0x4f46e5, wireframe: true, transparent: true, opacity: 0.18 })
    );
    const core2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(72, 3),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.12 })
    );
    const core3 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(40, 2),
      new THREE.MeshBasicMaterial({ color: 0xc084fc, wireframe: true, transparent: true, opacity: 0.22 })
    );
    scene.add(core1, core2, core3);

    /* ── Orbital rings ── */
    const ringData = [
      { r: 160, tube: 0.7, color: 0x4f46e5, rotX: Math.PI / 2 },
      { r: 230, tube: 0.5, color: 0x06b6d4, rotX: Math.PI / 3 },
      { r: 300, tube: 0.4, color: 0xa78bfa, rotX: Math.PI / 5 },
    ];
    const rings = ringData.map(d => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(d.r, d.tube, 6, 120),
        new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.15 })
      );
      m.rotation.x = d.rotX;
      scene.add(m);
      return m;
    });

    /* ── Scroll / mouse state ── */
    let scrollY = 0, targetScrollY = 0;
    let mouseX = 0, mouseY = 0;

    const onScroll = () => { targetScrollY = window.scrollY; };
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    /* ── Animation loop ── */
    let frameId: number;
    const clock = new THREE.Clock();
    const MAX_DIST = 320;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth scroll lerp
      scrollY += (targetScrollY - scrollY) * 0.06;
      const docH = document.body.scrollHeight - window.innerHeight || 1;
      const sf = Math.min(scrollY / docH, 1); // 0 → 1

      /* Camera scroll path – orbits and dives */
      const angle  = sf * Math.PI * 3;
      const radius = 900 - sf * 500;
      const tx = Math.sin(angle) * radius * 0.25 + mouseX * 90;
      const ty = -sf * 600 - mouseY * 60;
      const tz = Math.cos(angle * 0.35) * radius + 200;
      camera.position.x += (tx - camera.position.x) * 0.045;
      camera.position.y += (ty - camera.position.y) * 0.045;
      camera.position.z += (tz - camera.position.z) * 0.045;
      camera.lookAt(0, ty * 0.2, 0);

      /* Core rotations */
      core1.rotation.x = t * 0.06 + sf * Math.PI * 1.4;
      core1.rotation.y = t * 0.10 + sf * Math.PI * 2;
      core2.rotation.x = -t * 0.09 - sf * Math.PI;
      core2.rotation.y = t * 0.13 + sf * Math.PI * 1.8;
      core3.rotation.x = t * 0.14;
      core3.rotation.y = -t * 0.17 + sf * Math.PI * 3;
      const pulse = 1 + 0.06 * Math.sin(t * 3.2);
      core1.scale.setScalar(pulse);

      /* Rings */
      rings.forEach((ring, ri) => {
        ring.rotation.z = t * (0.07 + ri * 0.04) + sf * Math.PI * (ri + 1) * 0.7;
        ring.rotation.x = ringData[ri].rotX + t * 0.03 + sf * 0.9 * (ri + 1);
        ring.scale.setScalar(1 + sf * 0.5);
      });

      /* Node drift */
      for (let i = 0; i < nodeCount; i++) {
        nPos[i].addScaledVector(nVel[i], 1);
        if (Math.abs(nPos[i].x) > 900) nVel[i].x *= -1;
        if (Math.abs(nPos[i].y) > 550) nVel[i].y *= -1;
        if (Math.abs(nPos[i].z) > 400) nVel[i].z *= -1;
        nMeshes[i].position.copy(nPos[i]);
      }

      /* Edges */
      let ec = 0;
      for (let i = 0; i < nodeCount && ec < MAX_EDGES; i++) {
        for (let j = i + 1; j < nodeCount && ec < MAX_EDGES; j++) {
          if (nPos[i].distanceTo(nPos[j]) < MAX_DIST) {
            ePos[ec*6]   = nPos[i].x; ePos[ec*6+1] = nPos[i].y; ePos[ec*6+2] = nPos[i].z;
            ePos[ec*6+3] = nPos[j].x; ePos[ec*6+4] = nPos[j].y; ePos[ec*6+5] = nPos[j].z;
            ec++;
          }
        }
      }
      (eLines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      eLines.geometry.setDrawRange(0, ec * 2);

      /* Data streams: fall downward, accelerate with scroll */
      const fallSpeed = 0.6 + sf * 2.5;
      for (let i = 0; i < streamCount; i++) {
        sPos[i*3]     += sVel[i*3];
        sPos[i*3 + 1] += sVel[i*3 + 1] * fallSpeed;
        if (sPos[i*3+1] < -800) { sPos[i*3+1] = 800; sPos[i*3] = (Math.random()-0.5)*2400; }
        if (sPos[i*3+1] >  800) sPos[i*3+1] = -800;
      }
      sBuf.needsUpdate = true;

      /* Particle color shift: indigo → red-orange as we approach 2027 */
      const r = 0.38 + sf * 0.55;
      const g = 0.40 - sf * 0.35;
      const b = 0.98 - sf * 0.5;
      sMat.color.setRGB(r, g, b);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" />;
}
