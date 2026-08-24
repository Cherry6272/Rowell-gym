import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export const WeightPlate3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 300;
    const height = currentMount.clientHeight || 300;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Create Weight Plate Torus/Cylinder Geometry
    const group = new THREE.Group();

    // Outer Plate Ring
    const plateGeometry = new THREE.CylinderGeometry(1.8, 1.8, 0.3, 48);
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: 0x2455FF, // Cobalt Blue
      metalness: 0.8,
      roughness: 0.2,
      wireframe: false,
    });
    const plateMesh = new THREE.Mesh(plateGeometry, plateMaterial);
    group.add(plateMesh);

    // Inner Hole Cutout Ring
    const holeGeometry = new THREE.TorusGeometry(0.6, 0.1, 16, 48);
    const holeMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF5A1F, // Signal Orange
      metalness: 0.9,
      roughness: 0.1,
    });
    const holeMesh = new THREE.Mesh(holeGeometry, holeMaterial);
    holeMesh.rotation.x = Math.PI / 2;
    group.add(holeMesh);

    // Calibrated Edge Bevel Ring
    const edgeGeometry = new THREE.TorusGeometry(1.75, 0.05, 16, 48);
    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: 0xF2F0E8, // Paper White
      metalness: 0.5,
      roughness: 0.3,
    });
    const edgeMesh = new THREE.Mesh(edgeGeometry, edgeMaterial);
    edgeMesh.rotation.x = Math.PI / 2;
    group.add(edgeMesh);

    scene.add(group);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0x2455FF, 2);
    directionalLight1.position.set(5, 5, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xFF5A1F, 1.5);
    directionalLight2.position.set(-5, -5, 2);
    scene.add(directionalLight2);

    // Animation Loop
    let animationFrameId: number;
    let targetRotationX = 0.5;
    let targetRotationY = 0.5;

    const onMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetRotationY = ((event.clientX / innerWidth) - 0.5) * 1.5;
      targetRotationX = ((event.clientY / innerHeight) - 0.5) * 1.5;
    };

    window.addEventListener('mousemove', onMouseMove);

    const renderScene = () => {
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.05 + 0.005;
      group.rotation.y += (targetRotationY - group.rotation.y) * 0.05 + 0.008;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(renderScene);
    };

    renderScene();

    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="py-12 bg-[#111111] text-[#F2F0E8] border-y-2 border-[#111111] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center font-grotesk">
        <div className="md:col-span-6 space-y-4">
          <span className="text-xs text-[#FF5A1F] tracking-widest font-mono uppercase block">
            [ 3D ATHLETIC HARDWARE OBJECT ]
          </span>
          <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
            CALIBRATED STEEL ARCHITECTURE
          </h3>
          <p className="text-sm font-sans text-[#F2F0E8]/70 leading-relaxed max-w-md">
            Every plate on the Rowell training floor is weight-calibrated within 10 grams of precision specification. Solid steel, double-vulcanized rubber.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono text-[#2455FF]">
            <span>ELEIKO SWEDEN SPEC</span>
            <span>//</span>
            <span>20KG BARBELL PLATFORM</span>
          </div>
        </div>

        {/* 3D Interactive Canvas Container */}
        <div className="md:col-span-6 flex items-center justify-center">
          <div
            ref={mountRef}
            className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] cursor-pointer"
            data-cursor="ROTATE 3D"
          />
        </div>
      </div>
    </div>
  );
};
