"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type FolderSceneProps = {
  active: number;
  className?: string;
};

export default function FolderScene({ active, className }: FolderSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 8;

    const geometry = new THREE.PlaneGeometry(4.3, 3.15);
    const shades = [0x292929, 0x777777, 0xe5e5e5];
    const sheets = shades.map((shade, index) => {
      const material = new THREE.MeshBasicMaterial({
        color: shade,
        side: THREE.DoubleSide,
      });
      const sheet = new THREE.Mesh(geometry, material);
      sheet.position.set(index * 0.15 - 0.15, index * 0.19 - 0.19, index * 0.22);
      sheet.rotation.y = -0.32;
      sheet.rotation.z = -0.08;
      scene.add(sheet);
      return sheet;
    });

    let renderer: THREE.WebGLRenderer | null = null;
    let unavailable = false;
    let running = false;
    let frame = 0;
    let animationFrame = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      if (!renderer) return;
      frame += 0.025;
      const target = activeRef.current * 0.08;
      sheets.forEach((sheet, index) => {
        sheet.rotation.y += (-0.32 + target - sheet.rotation.y) * 0.08;
        const targetY = index * 0.19 - 0.19 + Math.sin(frame) * 0.025;
        sheet.position.y += (targetY - sheet.position.y) * 0.08;
      });
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) {
        cancelAnimationFrame(animationFrame);
        running = false;
        return;
      }

      if (!renderer && !unavailable) {
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          container.appendChild(renderer.domElement);
        } catch {
          unavailable = true;
        }
      }

      if (!renderer) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      if (reduceMotion) {
        renderer.render(scene, camera);
      } else if (!running) {
        running = true;
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      sheets.forEach((sheet) => sheet.material.dispose());
      geometry.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return <div className={className} ref={containerRef} aria-hidden="true" />;
}
