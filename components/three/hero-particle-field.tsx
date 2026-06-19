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

export function HeroParticleField() {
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
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const particleCount = 96;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const drifts = new Float32Array(particleCount * 2);

    for (let i = 0; i < particleCount; i += 1) {
      const idx3 = i * 3;
      const idx2 = i * 2;
      positions[idx3] = (Math.random() - 0.5) * 16;
      positions[idx3 + 1] = (Math.random() - 0.5) * 10;
      positions[idx3 + 2] = (Math.random() - 0.5) * 5;
      drifts[idx2] = (Math.random() - 0.5) * 0.04;
      drifts[idx2 + 1] = (Math.random() - 0.5) * 0.035;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const color = new THREE.Color();
    color.setHSL(PRIMARY_HUE, 0.95, 0.58);
    const material = new THREE.PointsMaterial({
      color,
      size: 0.07,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const maxX = 8.2;
    const maxY = 5.2;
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

      const positionAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i += 1) {
        const idx3 = i * 3;
        const idx2 = i * 2;
        let x = positionAttr.array[idx3] as number;
        let y = positionAttr.array[idx3 + 1] as number;

        x += drifts[idx2] * deltaSeconds * 60;
        y += drifts[idx2 + 1] * deltaSeconds * 60;

        if (x > maxX) x = -maxX;
        if (x < -maxX) x = maxX;
        if (y > maxY) y = -maxY;
        if (y < -maxY) y = maxY;

        positionAttr.array[idx3] = x;
        positionAttr.array[idx3 + 1] = y;
      }

      positionAttr.needsUpdate = true;
      particles.rotation.z += 0.00035;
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
      scene.remove(particles);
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
            "radial-gradient(70% 65% at 30% 28%, hsl(var(--primary) / 0.12), transparent 72%)",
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
