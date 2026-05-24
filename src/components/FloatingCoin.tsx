"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function FloatingCoin() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get current container size
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Load the user's custom coin logo image as a texture
    const textureLoader = new THREE.TextureLoader();
    const logoTexture = textureLoader.load(
      "/images/logo.jpg",
      () => {
        setLoading(false);
      },
      undefined,
      (err) => {
        console.error("Failed to load logo texture:", err);
        setLoading(false);
      }
    );
    logoTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    const tex = logoTexture as unknown as { encoding?: number };
    if (tex.encoding !== undefined) {
      tex.encoding = 3001; // THREE.sRGBEncoding
    }

    // Material definitions for high-end metal reflections using the logo image
    const faceMaterial = new THREE.MeshStandardMaterial({
      map: logoTexture,
      metalness: 0.45,
      roughness: 0.12,
      bumpMap: logoTexture,
      bumpScale: 0.08,
      envMapIntensity: 1.5,
      emissiveMap: logoTexture,
      emissive: 0xff1493, // Neon pink emissive highlight
      emissiveIntensity: 1.2, // Boost neon-pink glows with high saturation
    });

    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: 0x222222, // Dark metallic edge to match logo's black background
      metalness: 0.95,
      roughness: 0.25,
    });

    // Create Coin Mesh (using a Cylinder) - reduced radial segments from 120 to 64 for performance
    const geometry = new THREE.CylinderGeometry(2.3, 2.3, 0.16, 64, 2);
    
    // Apply different materials to face caps (index 1 & 2) vs edge (index 0)
    const materials = [edgeMaterial, faceMaterial, faceMaterial];
    const coin = new THREE.Mesh(geometry, materials);

    // Rotate the coin so its flat face faces the camera
    coin.rotation.x = Math.PI / 2;
    scene.add(coin);

    // Add Lights (Cyberpunk studio lighting setup)
    // 1. Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // 2. White Key Light (from top front)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(5, 5, 4);
    scene.add(keyLight);

    // 3. Cyberpunk Neon Pink Fill Light (from left back)
    const pinkLight = new THREE.PointLight(0xff1493, 15, 12);
    pinkLight.position.set(-3, 1.5, 3); // moved closer to front-left
    scene.add(pinkLight);

    // 4. Cyberpunk Purple Glow Fill Light (from right front)
    const purpleLight = new THREE.PointLight(0xc000ff, 15, 12);
    purpleLight.position.set(3, -1.5, 3); // moved closer to front-right
    scene.add(purpleLight);

    // 5. Subtle White Backlight for rim glow
    const backLight = new THREE.DirectionalLight(0xffffff, 0.8);
    backLight.position.set(0, 0, -5);
    scene.add(backLight);

    // Hide loader once setup completes
    setLoading(false);

    // Interaction tracking (Mouse movement)
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to -1 to +1
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Visibility observers to pause rendering when scrolled out of view or tab is hidden
    let isVisible = true;
    let isTabActive = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Animation Loop
    const clock = new THREE.Clock();
    let reqId: number;

    const animate = () => {
      reqId = requestAnimationFrame(animate);

      // Only perform drawing/updates if visible and active
      if (!isVisible || !isTabActive) return;

      const elapsed = clock.getElapsedTime();

      // Smooth mouse follow (lerping)
      targetX += (mouseX - targetX) * 0.08;
      targetY += (mouseY - targetY) * 0.08;

      // Base auto-rotation + mouse tilt influence
      // Coin standard rotation facing camera is rotation.x = Math.PI / 2
      // Rotate on cylinder Y axis (which is spin)
      coin.rotation.y = elapsed * 0.35 + targetX * 0.4;
      
      // Tilt on cylinder X axis (corresponds to pitch)
      coin.rotation.x = (Math.PI / 2) + targetY * 0.4;
      
      // Pivot/roll slightly on cylinder Z axis based on mouse
      coin.rotation.z = targetX * 0.2;

      // Floating wave animation
      coin.position.y = Math.sin(elapsed * 1.5) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up resources on unmount
    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      faceMaterial.dispose();
      edgeMaterial.dispose();
      logoTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-neon-pink/20 border-t-neon-pink rounded-full animate-spin"></div>
        </div>
      )}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
