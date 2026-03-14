'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudio } from '@/context/AudioContext'

export function ReactiveWaveform() {
  const { analyzer, dataArray, isStarted } = useAudio()
  const lineRef = useRef<THREE.Line>(null!)
  const pointsCount = 128

  const initialPoints = useMemo(() => {
    const points = []
    for (let i = 0; i < pointsCount; i++) {
      points.push(new THREE.Vector3((i - pointsCount / 2) * 0.1, 0, 0))
    }
    return points
  }, [])

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(initialPoints)
  }, [initialPoints])

  useFrame(() => {
    if (isStarted && analyzer && dataArray && lineRef.current) {
      analyzer.getByteFrequencyData(dataArray as any)
      
      const positions = lineRef.current.geometry.attributes.position.array as Float32Array
      
      for (let i = 0; i < pointsCount; i++) {
        const value = dataArray[i] / 255
        // Map frequency to vertical displacement
        positions[i * 3 + 1] = value * 2 // Y axis
        // Add some depth movement
        positions[i * 3 + 2] = Math.sin(Date.now() * 0.001 + i * 0.5) * 0.2
      }
      
      lineRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    /* @ts-ignore */
    <line ref={lineRef as any} geometry={geometry}>
      <lineBasicMaterial color="#ffffff" linewidth={2} transparent opacity={0.8} />
    </line>
  )
}
