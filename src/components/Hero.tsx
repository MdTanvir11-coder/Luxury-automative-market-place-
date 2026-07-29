"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Environment, Float, Stars, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const BackgroundImage = ({ imageSrc }: { imageSrc: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = new THREE.TextureLoader().load(imageSrc);

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[16, 9]} />
      <meshBasicMaterial map={texture} transparent opacity={0.8} />
    </mesh>
  );
};

const LightRays = () => {
  return (
    <group>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[Math.random() * 10 - 5, Math.random() * 10 - 5, -2]} rotation={[0, 0, Math.random() * Math.PI]}>
          <planeGeometry args={[0.05, 10]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </mesh>
      ))}
    </group>
  );
};

export const Hero = () => {
  const [phase, setPhase] = useState<"intro" | "accelerate" | "main">("intro");
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const carOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 3,
    });

    // Initial state
    gsap.set(title1Ref.current, { y: 100, opacity: 0 });
    gsap.set(title2Ref.current, { y: 50, opacity: 0 });
    gsap.set(carOverlayRef.current, { x: 0, y: 0, scale: 1, opacity: 1 });

    tl.addLabel("start")
      // 1. Scene Starts - Titles slide in
      .to(title1Ref.current, { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" })
      .to(title2Ref.current, { y: 0, opacity: 0.2, duration: 1.5, ease: "power4.out" }, "-=1")
      
      // 2. Subtle Idle Movement
      .to(carOverlayRef.current, { 
        y: -3, 
        duration: 1.5, 
        repeat: 1, 
        yoyo: true, 
        ease: "sine.inOut" 
      }, "start+=0.5")

      // 3. "Engine Start" - Heat distortion/shake effect
      .to(carOverlayRef.current, {
        x: "+=1",
        repeat: 10,
        yoyo: true,
        duration: 0.05,
        ease: "none"
      }, "+=0.5")
      
      // 4. Accelerate Rapidly Forward
      .to(carOverlayRef.current, { 
        x: 1000,
        scale: 0.8,
        opacity: 0, 
        duration: 0.8, 
        ease: "power4.in" 
      })
      
      // 5. Empty space - "911" moves behind and fades
      .to(title2Ref.current, { 
        y: -100, 
        scale: 1.2,
        opacity: 0.05, 
        duration: 2, 
        ease: "power2.inOut" 
      }, "-=0.4")
      
      // 6. "PORSCHE" slides upward and disappears
      .to(title1Ref.current, { 
        y: -200, 
        opacity: 0, 
        duration: 1.5, 
        ease: "power4.in" 
      }, "-=1.5")
      
      // 7. Reveal actual homepage hero content (the buttons)
      .fromTo(".hero-btns", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=0.5")
      .to(".hero-btns", { opacity: 0, duration: 0.5 }, "+=2");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* 3D Scene Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <Environment preset="city" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Sparkles count={100} scale={10} size={1} speed={0.5} opacity={0.1} />
          <LightRays />
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
             {/* Using a fallback color since I don't have the local path to input_file_0.png yet in the canvas */}
             <mesh position={[0,0,-2]}>
               <planeGeometry args={[10, 6]} />
               <meshBasicMaterial color="#111" transparent opacity={0.5} />
             </mesh>
          </Float>
        </Canvas>
      </div>

      {/* Hero Image / Car Overlay */}
      <div 
        ref={carOverlayRef}
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Hero" 
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Cinematic Text Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center">
        <h2 ref={title2Ref} className="text-[20vw] font-black tracking-tighter opacity-10 select-none">
          911
        </h2>
        <h1 ref={title1Ref} className="text-8xl font-bold tracking-widest uppercase mt-[-10vw]">
          Porsche
        </h1>
        
        <div className="mt-12 flex gap-6 hero-btns">
          <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors">
            Explore Collection
          </button>
          <button className="px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors">
            Build Your Own
          </button>
        </div>
      </div>

      {/* Visual Effects */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />
        <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-black/50 to-transparent" />
      </div>
    </div>
  );
};
