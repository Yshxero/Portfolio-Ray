"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function CosmicCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Helper: Create a smooth, round, glowing star texture (NO square blocks!)
    const createStarTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.2, "rgba(220, 240, 255, 0.85)");
      grad.addColorStop(0.5, "rgba(56, 189, 248, 0.35)");
      grad.addColorStop(0.8, "rgba(139, 92, 246, 0.1)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    const starTexture = createStarTexture();

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 45;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Elegant Round Starfield (Soft Circular Points)
    const starCount = 900; // Balanced count so it feels like a clean night sky
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const colorCyan = new THREE.Color("#38bdf8");
    const colorViolet = new THREE.Color("#818cf8");
    const colorWhite = new THREE.Color("#ffffff");

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      const radius = 30 + Math.random() * 55;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPositions[idx] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[idx + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[idx + 2] = radius * Math.cos(phi);

      const mixVal = Math.random();
      let chosenColor = colorWhite;
      if (mixVal < 0.35) chosenColor = colorCyan;
      else if (mixVal < 0.65) chosenColor = colorViolet;

      starColors[idx] = chosenColor.r;
      starColors[idx + 1] = chosenColor.g;
      starColors[idx + 2] = chosenColor.b;
    }

    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.2,
      map: starTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    worldGroup.add(stars);

    // 2. Shooting Stars (Soft Streaks)
    const shootingStarMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const shootingStarPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-3.5, 2.5, -0.5),
    ];
    const shootingStarGeo = new THREE.BufferGeometry().setFromPoints(shootingStarPts);
    const shootingStar = new THREE.Line(shootingStarGeo, shootingStarMat);
    shootingStar.position.set(-80, 80, 0);
    worldGroup.add(shootingStar);

    let shootingActive = false;
    let shootProgress = 0;

    const triggerShootingStar = () => {
      const startX = (Math.random() - 0.5) * 40;
      const startY = 15 + Math.random() * 15;
      shootingStar.position.set(startX, startY, -5);
      shootingActive = true;
      shootProgress = 0;
    };

    // Mouse Tracking for subtle camera parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      mouseX = (e.clientX - halfW) * 0.0004;
      mouseY = (e.clientY - halfH) * 0.0004;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // Scroll parallax
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY * 0.003;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();
    let nextShootTime = 3;

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth mouse lerp
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      worldGroup.rotation.y = targetX + elapsed * 0.008;
      worldGroup.rotation.x = targetY + scrollY * 0.03;

      // Shooting star update
      if (!shootingActive && elapsed > nextShootTime) {
        triggerShootingStar();
        nextShootTime = elapsed + 4 + Math.random() * 4;
      }

      if (shootingActive) {
        shootProgress += delta * 2.0;
        shootingStar.position.x += 16 * delta;
        shootingStar.position.y -= 11 * delta;
        shootingStarMat.opacity = Math.max(0, (1 - shootProgress) * 0.7);
        if (shootProgress >= 1) {
          shootingActive = false;
        }
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      if (starTexture) starTexture.dispose();
      shootingStarGeo.dispose();
      shootingStarMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.9 }}
    />
  );
}
