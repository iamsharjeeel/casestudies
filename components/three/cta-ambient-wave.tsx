"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PRIMARY_HUE = 9 / 360;

function shouldSkipThree() {
  const lowEndDevice =
    typeof navigator !== "undefined" &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency < 4;

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return lowEndDevice || reducedMotion;
}

export function CtaAmbientWave() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [skipThree, setSkipThree] = useState(true);

  useEffect(() => {
    setSkipThree(shouldSkipThree());
  }, []);

  useEffect(() => {
    if (skipThree) {
      return;
    }

    const container = containerRef.current;
    if (!container) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const color = new THREE.Color();
    color.setHSL(PRIMARY_HUE, 0.95, 0.58);
    const geometry = new THREE.PlaneGeometry(9.5, 4.5, 38, 24);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.14,
      wireframe: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const basePositions = new Float32Array(
      (geometry.attributes.position.array as Float32Array).length,
    );
    basePositions.set(geometry.attributes.position.array as Float32Array);

    let rafId = 0;
    let lastFrameTime = 0;
    const frameIntervalMs = 1000 / 60;

    const animate = (time: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (time - lastFrameTime < frameIntervalMs) {
        return;
      }

      const deltaSeconds = Math.min((time - lastFrameTime) / 1000, 0.033);
      lastFrameTime = time;
      const t = time * 0.00042;

      const positions = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        const baseX = basePositions[i];
        const baseY = basePositions[i + 1];
        const waveA = Math.sin(baseX * 1.1 + t * 5.4);
        const waveB = Math.cos(baseY * 1.2 + t * 4.2);
        positions[i + 2] = (waveA + waveB) * 0.08;
      }

      geometry.attributes.position.needsUpdate = true;
      mesh.rotation.z += 0.0005 * deltaSeconds * 60;
      renderer.render(scene, camera);
    };

    const onResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);
    onResize();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(rafId);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [skipThree]);

  if (skipThree) {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(70% 60% at 78% 68%, hsl(var(--primary) / 0.1), transparent 76%)",
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
