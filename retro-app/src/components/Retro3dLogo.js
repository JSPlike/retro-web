import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Retro3dLogo({ onFpsUpdate }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1a0a);
    scene.fog = new THREE.Fog(0x0a1a0a, 10, 50);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    currentMount.appendChild(renderer.domElement);

    // Create pie shape (파이 모양)
    const pieShape = new THREE.Shape();
    const radius = 1.5;
    const startAngle = 0;
    const endAngle = Math.PI * 1.5; // 270도 (3/4 원)
    
    // 파이 중심점에서 시작
    pieShape.moveTo(0, 0);
    // 호를 그림
    pieShape.absarc(0, 0, radius, startAngle, endAngle, false);
    // 중심으로 돌아와서 닫기
    pieShape.lineTo(0, 0);
    pieShape.closePath();

    // Extrude settings
    const extrudeSettings = {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.1,
      bevelSegments: 3
    };

    const geometry = new THREE.ExtrudeGeometry(pieShape, extrudeSettings);
    
    // Material
    const material = new THREE.MeshPhongMaterial({
      color: 0x00ff00,
      emissive: 0x003300,
      shininess: 100,
      specular: 0x00ff00
    });

    const logo = new THREE.Mesh(geometry, material);
    scene.add(logo);

    // Edge lines
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x00ff00,
      linewidth: 2
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    logo.add(wireframe);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x002200, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ff00, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00ff00, 0.5, 100);
    pointLight2.position.set(-5, -5, 5);
    //scene.add(pointLight2);

    // Grid
    const gridHelper = new THREE.GridHelper(20, 20, 0x00ff00, 0x003300);
    gridHelper.position.y = -3;
    scene.add(gridHelper);

    // FPS tracking
    let lastTime = performance.now();
    let frames = 0;

    // Animation
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      logo.rotation.x += 0.005;
      logo.rotation.y += 0.01;
      logo.rotation.z += 0.003;

      renderer.render(scene, camera);

      // FPS calculation
      frames++;
      const currentTime = performance.now();
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frames * 1000) / (currentTime - lastTime));
        if (onFpsUpdate) onFpsUpdate(fps);
        frames = 0;
        lastTime = currentTime;
      }
    };

    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, [onFpsUpdate]);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}