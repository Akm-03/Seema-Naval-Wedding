import React, { useEffect, useState } from 'react';
import { weddingEvent, eventTimestamp } from '../data/wedding';
import { SectionHeading } from './Ornaments';
import { Reveal } from './Reveal';

const target = eventTimestamp(weddingEvent);

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s / 3600) % 24),
    minutes: Math.floor((s / 60) % 60),
    seconds: s % 60,
  };
}

export const Countdown: React.FC = () => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = target - now;
  const t = split(remaining);
  const units = [
    { en: 'Days', hi: 'दिन', v: t.days },
    { en: 'Hours', hi: 'घंटे', v: t.hours },
    { en: 'Minutes', hi: 'मिनट', v: t.minutes },
    { en: 'Seconds', hi: 'सेकंड', v: t.seconds },
  ];

  return (
    <section id="countdown" className="bg-beige px-5 py-20 sm:py-28">
      <SectionHeading hindi="शुभ घड़ी की प्रतीक्षा" english="Counting the Days" />

      <Reveal className="mx-auto max-w-2xl">
        {remaining > 0 ? (
          <div role="timer" aria-live="off" className="grid grid-cols-4 gap-2.5 sm:gap-5">
            {units.map((u) => (
              <div key={u.en} className="gold-frame bg-ivory/80 px-1 py-5 sm:py-7 text-center">
                <div className="font-serif text-4xl sm:text-6xl font-medium text-ink tabular-nums leading-none">
                  {String(u.v).padStart(2, '0')}
                </div>
                <div className="mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-gold-deep">{u.en}</div>
                <div className="font-deva text-xs text-taupe mt-0.5">{u.hi}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center font-serif text-3xl italic text-ink">
            The celebrations have begun
            <span className="block font-deva text-xl not-italic text-gold-deep mt-2">उत्सव आरंभ हो चुका है</span>
          </p>
        )}

        <p className="text-center mt-8 font-serif text-lg italic text-taupe">
          until we say &ldquo;I do&rdquo; · {weddingEvent.weekdayEn}, {weddingEvent.dateEn}
        </p>
      </Reveal>
    </section>
  );
};
