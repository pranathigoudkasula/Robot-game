import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Neon Drive (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Pulse (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 3, title: 'Digital Horizon (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 p-4 flex items-center justify-between z-50">
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-12 h-12 bg-gray-900 rounded border border-fuchsia-500/50 flex items-center justify-center relative overflow-hidden hidden sm:flex">
          <div className="absolute inset-0 bg-fuchsia-500/20 blur-[10px]"></div>
          <Music className={`text-fuchsia-400 relative z-10 ${isPlaying ? 'animate-pulse drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]' : 'opacity-50'}`} />
        </div>
        <div>
          <h3 className="text-cyan-400 font-mono text-sm tracking-widest truncate">{TRACKS[currentTrackIndex].title}</h3>
          <p className="text-gray-500 text-[10px] font-mono uppercase tracking-wider">Background Audio</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 sm:gap-6 w-1/3">
        <button onClick={playPrev} className="text-cyan-700 hover:text-cyan-300 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
          <SkipBack size={20} />
        </button>
        <button 
          onClick={togglePlay} 
          className="text-fuchsia-100 hover:text-white transition-all shadow-[0_0_15px_rgba(217,70,239,0.4)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)] p-3 rounded-full border border-fuchsia-500/50 bg-fuchsia-600/20 hover:bg-fuchsia-500/40"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="translate-x-[2px]" />}
        </button>
        <button onClick={playNext} className="text-cyan-700 hover:text-cyan-300 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
          <SkipForward size={20} />
        </button>
      </div>

      <div className="flex items-center justify-end gap-3 w-1/3 text-cyan-600">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="hover:text-cyan-300 transition-colors hidden sm:block"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="hidden sm:block relative w-24 h-2 bg-gray-900 rounded-full border border-cyan-900/50 overflow-hidden cursor-pointer group">
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={isMuted ? 0 : volume} 
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute left-0 top-0 bottom-0 bg-cyan-500 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all pointer-events-none"
            style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={TRACKS[currentTrackIndex].url}
        onEnded={playNext}
      />
    </div>
  );
}
