import React from 'react';
import { wedding } from '../data/wedding';
import { SectionHeading } from './Ornaments';
import { Reveal } from './Reveal';

export const Story: React.FC = () => {
  if (wedding.story.length === 0) return null;

  return (
    <section id="story" className="bg-beige px-5 py-20 sm:py-28">
      <SectionHeading hindi="हमारी कहानी" english="Our Love Story" />

      <ol className="relative mx-auto max-w-2xl">
        {/* the line */}
        <span className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0 sm:left-1/2" aria-hidden />

        {wedding.story.map((c, i) => {
          const right = i % 2 === 1;
          return (
            <li key={c.titleEn} className="relative pb-12 last:pb-0">
              <span
                className="absolute left-[6px] top-2 block h-3 w-3 rotate-45 border border-gold bg-beige sm:left-1/2 sm:-ml-[6px]"
                aria-hidden
              />
              <Reveal
                className={`pl-10 sm:w-1/2 sm:pl-0 ${right ? 'sm:ml-auto sm:pl-12 sm:text-left' : 'sm:pr-12 sm:text-right'}`}
              >
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">{c.whenEn}</p>
                <h3 className="font-serif text-3xl text-ink mt-1">{c.titleEn}</h3>
                {c.titleHi && <p className="font-deva text-gold-deep text-lg">{c.titleHi}</p>}
                <p className="font-serif text-lg leading-relaxed text-taupe mt-3">{c.textEn}</p>
                {c.textHi && <p className="font-deva text-base leading-loose text-taupe mt-2">{c.textHi}</p>}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
