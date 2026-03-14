'use client'

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'

interface AudioContextType {
  analyzer: AnalyserNode | null
  dataArray: Uint8Array | null
  startAudio: () => void
  isStarted: boolean
}

const AudioContext = createContext<AudioContextType | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isStarted, setIsStarted] = useState(false)
  const analyzerRef = useRef<AnalyserNode | null>(null)
  const dataArrayRef = useRef<Uint8Array | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  const startAudio = async () => {
    if (isStarted) return

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const source = audioCtx.createMediaStreamSource(stream)
      const analyzer = audioCtx.createAnalyser()
      
      analyzer.fftSize = 256
      const bufferLength = analyzer.frequencyBinCount
      const dataArray = new Uint8Array(bufferLength)

      source.connect(analyzer)
      
      analyzerRef.current = analyzer
      dataArrayRef.current = dataArray
      audioContextRef.current = audioCtx
      
      setIsStarted(true)
    } catch (err) {
      console.error('Error accessing audio:', err)
    }
  }

  return (
    <AudioContext.Provider value={{ 
      analyzer: analyzerRef.current, 
      dataArray: dataArrayRef.current, 
      startAudio, 
      isStarted 
    }}>
      {children}
    </AudioContext.Provider>
  )
}

export const useAudio = () => {
  const context = useContext(AudioContext)
  if (!context) throw new Error('useAudio must be used within AudioProvider')
  return context
}
