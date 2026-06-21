import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshDistortMaterial, Float, ContactShadows, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import './ArtPortfolio.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

/* ═══════════════════════════════════
   3D CENTERPIECE (THE "ALANNN.ART" MODEL)
   ═══════════════════════════════════ */
function CyberGem() {
    const meshRef = useRef();

    // Subtle rotation matching the user's viewport time
    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.2;
            meshRef.current.rotation.x += delta * 0.1;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
            <mesh ref={meshRef} scale={1.8}>
                <icosahedronGeometry args={[1, 0]} /> {/* Low-poly geometric shape perfectly fits abstract tech/art */}
                <MeshDistortMaterial
                    color="#ff0044"          // Glowing pinkish-red like the gem
                    envMapIntensity={1.5}
                    clearcoat={1}            // Glossy
                    clearcoatRoughness={0.1}
                    metalness={0.8}          // Metallic reflection
                    roughness={0.2}
                    distort={0.4}            // Slowly warps its shape
                    speed={2}                // Warp speed
                />
            </mesh>
        </Float>
    );
}

/* ═══════════════════════════════════
   MAIN 3D SCENE
   ═══════════════════════════════════ */
function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
            <directionalLight position={[-10, -10, -5]} intensity={1} color="#ff0044" />

            {/* PresentationControls makes the object subtly react to mouse movement (parallax) */}
            <PresentationControls
                global={false}
                cursor={true}
                snap={true}
                speed={1}
                zoom={1}
                rotation={[0, 0, 0]}
                polar={[-Math.PI / 4, Math.PI / 4]}
                azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
                <CyberGem />
            </PresentationControls>

            <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
            <Environment preset="city" />
        </>
    );
}

/* ═══════════════════════════════════
   ART PORTFOLIO COMPONENT
   ═══════════════════════════════════ */
export default function ArtPortfolio() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="art-container">
            {/* 3D WebGL Background */}
            <div className="art-canvas-wrapper">
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <Scene />
                </Canvas>
            </div>

            {/* Hero Typography Overlay */}
            <div className={`art-hero-text ${menuOpen ? 'fade-out' : ''}`}>
                <h1 className="art-title">TEJASHWINI</h1>
                <h1 className="art-title art-title-offset">REDDY</h1>
                <p className="art-subtitle">FULL STACK DEVELOPER // AI ENGINEER</p>
            </div>

            {/* Menu Button (Minimalist "Stack") */}
            <button
                className={`art-menu-btn ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <div className="menu-line"></div>
                <div className="menu-line"></div>
            </button>

            {/* Full Screen Menu Overlay */}
            <div className={`art-menu-overlay ${menuOpen ? 'visible' : ''}`}>
                <nav className="art-nav">
                    <a href="#work" className="art-nav-link" onClick={() => setMenuOpen(false)}>WORK</a>
                    <a href="#about" className="art-nav-link" onClick={() => setMenuOpen(false)}>SKILLS</a>
                    <a href="#contact" className="art-nav-link" onClick={() => setMenuOpen(false)}>SIGNAL</a>
                </nav>

                <div className="art-socials">
                    <a href="https://github.com/tejashwini666" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/tejashwini-reddy/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    <a href="mailto:teja2007@gmail.com"><FaEnvelope /></a>
                    <a href="#"><FaFileAlt /></a>
                </div>
            </div>
        </div>
    );
}
