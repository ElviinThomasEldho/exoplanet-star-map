// src/components/StarMap.js

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const StarMap = () => {
  const starsRef = useRef();

  // Generate random star positions
  const stars = useMemo(() => {
    const starCount = 1000;
    const positions = [];
    const colors = [];
    const sizes = [];

    for (let i = 0; i < starCount; i++) {
      // Position stars in a spherical shell
      const radius = 500;
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);

      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(theta);

      positions.push(x, y, z);

      // Random colors (mostly white with slight variations)
      const color = new THREE.Color(
        THREE.MathUtils.randFloat(0.8, 1),
        THREE.MathUtils.randFloat(0.8, 1),
        THREE.MathUtils.randFloat(0.8, 1)
      );
      colors.push(color.r, color.g, color.b);

      // Random sizes
      sizes.push(THREE.MathUtils.randFloat(0.5, 1.5));
    }

    return { positions: new Float32Array(positions), colors: new Float32Array(colors), sizes: new Float32Array(sizes) };
  }, []);

  // Function to handle clicking on stars
  const handleClick = (event) => {
    console.log("Clicked")
    // Convert pointer position to normalized device coordinates (-1 to +1)
    pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Update the raycaster
    raycaster.current.setFromCamera(pointer.current, camera);

    // Check for intersections
    const intersects = raycaster.current.intersectObject(starsRef.current);

    if (intersects.length > 0) {
      const intersection = intersects[0];
      setTargetStar(new Vector3(intersection.point.x, intersection.point.y, intersection.point.z));
    }
  };

  // Zoom into the star (smooth camera movement)
  useFrame(() => {
    if (targetStar) {
      // Smoothly move the camera towards the clicked star
      camera.position.lerp(targetStar, 0.05);

      // Stop the camera movement when it's close enough
      if (camera.position.distanceTo(targetStar) < 1) {
        setTargetStar(null); // Stop zooming once close
      }
    }
  });

  return (
    <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }} >
      <color attach="background" args={['black']} />
      <points ref={starsRef} >
        <bufferGeometry onClick={handleClick}>
          <bufferAttribute
            attach="attributes-position"
            count={stars.positions.length / 3}
            array={stars.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={stars.colors.length / 3}
            array={stars.colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={stars.sizes.length}
            array={stars.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={1.5}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <OrbitControls enableZoom={true} />
    </Canvas>
  );
};

export default StarMap;
