'use client'

import SoundCanvas from '@/components/audio/SoundCanvas'
import { AudioProvider, useAudio } from '@/context/AudioContext'
import { Play, Activity, Settings2, Share2 } from 'lucide-react'

function Interface() {
  const { startAudio, isStarted } = useAudio()

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-blue-500/30 font-mono">
      {/* 3D Sound Layer */}
      <div className="absolute inset-0 z-0">
        <SoundCanvas />
      </div>

      {/* Interface Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 z-10 pointer-events-none flex justify-between items-start">
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-light tracking-[0.3em] uppercase">AETHER / Sound</h1>
            <p className="text-[9px] text-white/30 uppercase tracking-[0.4em]">AI Audio Reactive Environment (Cubase Node)</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className={`p-2 border rounded-full transition-all duration-700 ${isStarted ? 'border-blue-500 bg-blue-500/10' : 'border-white/10'}`}>
              <Activity className={`w-3 h-3 ${isStarted ? 'text-blue-400 animate-pulse' : 'text-white/20'}`} />
            </div>
            <div className="space-y-1">
              <span className="text-[8px] uppercase tracking-widest block font-bold text-white/60">Signal Status</span>
              <span className="text-[9px] uppercase tracking-widest block text-blue-500/80">
                {isStarted ? 'Structural Link Operational' : 'Awaiting Input Capture'}
              </span>
            </div>
          </div>
        </div>

        <div className="text-right space-y-4 pointer-events-auto">
          <div className="flex items-center justify-end space-x-4">
            <Share2 className="w-4 h-4 text-white/20 hover:text-white transition-colors cursor-pointer" />
            <Settings2 className="w-4 h-4 text-white/20 hover:text-white transition-colors cursor-pointer" />
          </div>
          <p className="text-[8px] text-white/20 uppercase tracking-widest">AETHER_AUDIO_v1.0</p>
          <div className="w-24 h-[1px] bg-white/10 ml-auto" />
        </div>
      </div>

      {/* Primary Interaction Bridge */}
      {!isStarted && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xl transition-all duration-1000">
          <div className="max-w-md text-center space-y-8 p-12 rounded-2xl border border-white/5 bg-white/[0.02]">
            <div className="space-y-2">
              <h2 className="text-sm font-light uppercase tracking-[0.5em] text-white/80">Initialize Spatial Sound</h2>
              <p className="text-[10px] text-white/30 leading-relaxed uppercase tracking-widest">
                Connect Cubase signal or enable microphone to transform frequency into architecture.
              </p>
            </div>
            
            <button 
              onClick={startAudio}
              className="group relative px-12 py-4 bg-transparent border border-white/10 hover:border-blue-500/50 transition-all duration-500 rounded-full"
            >
              <div className="absolute inset-0 bg-blue-500/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full blur-xl" />
              <div className="relative flex items-center space-x-3">
                <Play className="w-3 h-3 text-white fill-white transition-transform group-hover:scale-110" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-white group-hover:text-blue-400 transition-colors">Start Engine</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Decorative Architecture */}
      <div className="absolute bottom-12 right-12 z-10 pointer-events-none text-right opacity-30">
        <div className="text-[8px] tracking-[0.5em] uppercase mb-4 text-blue-400">Sonic Geometry / T-Domain</div>
        <div className="flex items-end justify-end space-x-1 h-8">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i} 
              className={`w-[2px] bg-white ${isStarted ? 'animate-pulse' : 'h-1'}`} 
              style={{ 
                height: isStarted ? `${Math.random() * 100}%` : '2px',
                animationDelay: `${i * 0.1}s` 
              }} 
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default function Home() {
  return (
    <AudioProvider>
      <Interface />
    </AudioProvider>
  )
}
