'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Stars } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { ReactiveWaveform } from './ReactiveWaveform'

export default function SoundCanvas() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <OrbitControls enableDamping dampingFactor={0.05} rotateSpeed={0.5} />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <ambientLight intensity={0.1} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#4488ff" />
          
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <group scale={1.5}>
              <ReactiveWaveform />
              
              {/* Volumetric Glow Accent */}
              <mesh scale={[12, 4, 1]}>
                <planeGeometry />
                <meshBasicMaterial color="#0033ff" transparent opacity={0.05} />
              </mesh>
            </group>
          </Float>

          {/* Post-processing Bloom for the cinematic blue glow */}
          <EffectComposer>
            <Bloom intensity={0.5} luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
