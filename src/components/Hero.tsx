import React from 'react';
import { ChevronDown } from 'lucide-react';
import { wedding, weddingEvent } from '../data/wedding';
import { ArchFrame, Lotus } from './Ornaments';
import { music } from '../utils/music';

const delay = (s: number) => ({ ['--d' as string]: `${s}s` }) as React.CSSProperties;

export const Hero: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const { bride, groom } = wedding;

  return (
    <header className="hero-bg relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-10">
      <div className="page-border" aria-hidden="true">
        <i /><i /><i /><i />
      </div>

      {/* Arch sized from the viewport so it always fits; type scales with its width (cqw). */}
      <div
        style={{
          containerType: 'inline-size',
          width: 'min(84vw, 430px, calc((100dvh - 170px) * 0.714))',
        }}
      >
        <div className="relative" style={{ aspectRatio: '400 / 560' }}>
          <ArchFrame className="absolute inset-0 h-full w-full text-gold" />

          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ padding: '13cqw 12cqw 9cqw' }}
          >
            <p className="rise font-deva text-gold-deep" style={{ ...delay(0.6), fontSize: '3.4cqw' }}>
              {wedding.invocation}
            </p>

            <div className="rise text-gold" style={{ ...delay(0.8), width: '17cqw', marginTop: '2.5cqw' }}>
              <Lotus className="block h-auto w-full" />
            </div>

            <p className="rise font-deva text-ink" style={{ ...delay(0.9), fontSize: '6.4cqw', marginTop: '2cqw' }}>
              शुभ विवाह
            </p>
            <p className="rise font-sans uppercase text-taupe" style={{ ...delay(1), fontSize: '2.5cqw', letterSpacing: '0.42em', marginTop: '1cqw' }}>
              The Wedding of
            </p>

            <h1 className="font-serif text-ink" style={{ marginTop: '3.5cqw' }}>
              <span className="rise block font-medium" style={{ ...delay(1.2), fontSize: '17cqw', lineHeight: 0.95 }}>
                {bride.name}
              </span>
              <span className="rise block italic text-gold" style={{ ...delay(1.35), fontSize: '7cqw', lineHeight: 1.3 }}>
                &amp;
              </span>
              <span className="rise block font-medium" style={{ ...delay(1.5), fontSize: '17cqw', lineHeight: 0.95 }}>
                {groom.name}
              </span>
            </h1>

            <p className="rise font-deva text-gold-deep" style={{ ...delay(1.7), fontSize: '5cqw', marginTop: '3cqw' }}>
              {bride.hindi} <span className="text-gold" style={{ margin: '0 1.5cqw' }}>·</span> {groom.hindi}
            </p>

            <div className="rise flex items-center text-gold" style={{ ...delay(1.9), gap: '2cqw', marginTop: '3.5cqw' }} aria-hidden="true">
              <span className="h-px bg-gold" style={{ width: '9cqw' }} />
              <span className="rotate-45 border border-gold" style={{ width: '1.4cqw', height: '1.4cqw' }} />
              <span className="h-px bg-gold" style={{ width: '9cqw' }} />
            </div>

            <p className="rise font-serif text-ink" style={{ ...delay(2), fontSize: '5cqw', marginTop: '3cqw', letterSpacing: '0.08em' }}>
              {weddingEvent.dateEn}
            </p>
            <p className="rise font-sans uppercase text-taupe" style={{ ...delay(2.1), fontSize: '2.5cqw', letterSpacing: '0.34em', marginTop: '1.2cqw' }}>
              {weddingEvent.weekdayEn} · {wedding.heroPlaceEn}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          music.startOnFirstInteraction();
          onOpen();
        }}
        className="rise group mt-7 flex cursor-pointer flex-col items-center gap-1 text-gold-deep"
        style={delay(2.4)}
      >
        <span className="text-[11px] uppercase tracking-[0.35em]">Open Invitation</span>
        <span className="font-deva text-xs text-taupe">आमंत्रण देखें</span>
        <ChevronDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" aria-hidden />
      </button>
    </header>
  );
};
