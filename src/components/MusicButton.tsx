import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { music } from '../utils/music';

export const MusicButton: React.FC = () => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = music.subscribe(setPlaying);
    const unwatch = music.watchVisibility();
    const onFirst = () => music.startOnFirstInteraction();
    window.addEventListener('pointerdown', onFirst, { once: true });
    return () => {
      unsubscribe();
      unwatch();
      window.removeEventListener('pointerdown', onFirst);
    };
  }, []);

  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => music.toggle()}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      className="fixed top-4 right-4 sm:top-5 sm:right-5 z-50 flex h-10 w-10 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full border border-gold/60 bg-ivory/90 sm:px-4 sm:py-2 text-[11px] uppercase tracking-[0.22em] text-gold-deep shadow-sm backdrop-blur transition hover:bg-white cursor-pointer"
    >
      {playing ? <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden /> : <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden />}
      <span className="hidden sm:inline">{playing ? 'Music on' : 'Music off'}</span>
    </button>
  );
};
