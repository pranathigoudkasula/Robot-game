import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center pb-24 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      {/* Scanlines Overlay - Retro effect */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
          backgroundSize: '100% 4px, 3px 100%'
        }}
      />

      <div className="z-10 w-full max-w-2xl px-6 flex flex-col items-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <Terminal className="text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" size={36} />
          <h1 className="text-4xl md:text-5xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)] tracking-tighter">
            Neon Snake & Grooves
          </h1>
        </div>
        
        <SnakeGame />
      </div>

      <MusicPlayer />
    </div>
  );
}
