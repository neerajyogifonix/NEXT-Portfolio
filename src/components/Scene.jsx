"use client"
import { useTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

const Scene = () => {
    const texture = useTexture("/image.png");
    const meshRef = useRef(null);
    const groupRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    // Memoize particle positions to prevent recalculation
    const particlePositions = useMemo(() => {
        return [...Array(8)].map((_, i) => [
            Math.sin((i / 8) * Math.PI * 2) * 3,
            (i % 3) - 1, // Deterministic height instead of random
            Math.cos((i / 8) * Math.PI * 2) * 3
        ]);
    }, []);

    // Shared geometry and material for particles (massive performance gain)
    const particleGeometry = useMemo(() => new THREE.SphereGeometry(0.05, 4, 4), []);
    const particleMaterial = useMemo(() => new THREE.MeshBasicMaterial({ 
        color: "#a855f7",
        transparent: true,
        opacity: 0.8
    }), []);

    // Optimized cylinder geometry - reduced segments
    const cylinderGeometry = useMemo(() => new THREE.CylinderGeometry(2, 2, 2, 16, 8, true), []);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.4;
            // Simplified floating - less computation
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
        }
        if (groupRef.current) {
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
        }
    });

    return (
        <group ref={groupRef} rotation={[0, 1.4, 0.5]}>
            <mesh 
                ref={meshRef}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                scale={hovered ? 1.03 : 1}
                geometry={cylinderGeometry}
            >
                <meshStandardMaterial 
                    map={texture} 
                    transparent 
                    side={THREE.DoubleSide}
                    emissive="#6366f1"
                    emissiveIntensity={hovered ? 0.2 : 0.08}
                    metalness={0.6}
                    roughness={0.3}
                />
            </mesh>
            {/* Optimized particles - fewer count, shared geometry/material */}
            {particlePositions.map((pos, i) => (
                <mesh
                    key={i}
                    position={pos}
                    geometry={particleGeometry}
                    material={particleMaterial}
                />
            ))}
        </group>
    );
}

export default Scene