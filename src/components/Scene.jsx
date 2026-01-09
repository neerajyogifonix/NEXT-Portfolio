"use client"
import { useTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

const Scene = () => {
    const texture = useTexture("/image.png");
    const meshRef = useRef(null);
    const groupRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.5;
            // Add floating animation
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
        }
        if (groupRef.current) {
            // Slight rotation of the group
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
        }
    });

    return (
        <group ref={groupRef} rotation={[0, 1.4, 0.5]}>
            <mesh 
                ref={meshRef}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                scale={hovered ? 1.05 : 1}
            >
                <cylinderGeometry args={[2, 2, 2, 30, 30, true]} />
                <meshStandardMaterial 
                    map={texture} 
                    transparent 
                    side={THREE.DoubleSide}
                    emissive="#6366f1"
                    emissiveIntensity={hovered ? 0.3 : 0.1}
                    metalness={0.8}
                    roughness={0.2}
                />
            </mesh>
            {/* Add particle effect */}
            {[...Array(20)].map((_, i) => (
                <mesh
                    key={i}
                    position={[
                        Math.sin((i / 20) * Math.PI * 2) * 3,
                        Math.random() * 4 - 2,
                        Math.cos((i / 20) * Math.PI * 2) * 3
                    ]}
                >
                    <sphereGeometry args={[0.05, 8, 8]} />
                    <meshStandardMaterial 
                        color="#a855f7" 
                        emissive="#a855f7"
                        emissiveIntensity={0.5}
                    />
                </mesh>
            ))}
        </group>
    );
}

export default Scene