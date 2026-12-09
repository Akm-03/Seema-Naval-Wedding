import React, { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { wedding, weddingEvent } from '../data/wedding';
import { SectionHeading } from './Ornaments';
import { Reveal } from './Reveal';

const btn =
  'inline-flex items-center justify-center gap-2 border border-gold/70 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-deep transition hover:bg-gold hover:text-white cursor-pointer';

export const Venue: React.FC = () => {
  const v = wedding.venue;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${v.name}, ${v.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable – ignore */
    }
  };

  return (
    <section id="venue" className="bg-beige px-5 py-20 sm:py-28">
      <SectionHeading hindi="विवाह स्थल" english="The Venue" />

      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="font-deva text-2xl text-ink">{v.hindi}</p>
        <p className="font-serif text-3xl text-ink">{v.name}</p>
        <p className="font-deva text-taupe mt-1">{v.addressHi}</p>
        <p className="text-sm text-taupe">{v.address}</p>
        <p className="font-serif italic text-taupe mt-2">
          {weddingEvent.weekdayEn}, {weddingEvent.dateEn}
          {weddingEvent.timeLabel ? ` · ${weddingEvent.timeLabel}` : ''}
        </p>

        <div className="gold-frame mt-8 p-2.5">
          <iframe
            title={`Map showing ${v.name}, ${v.address}`}
            src={v.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-72 w-full border-0 sm:h-96"
          />
        </div>

        <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
          <a className={btn} href={v.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin className="h-4 w-4" aria-hidden /> Google Maps
          </a>
          <a className={btn} href={v.appleMapsUrl} target="_blank" rel="noopener noreferrer">
            <Navigation className="h-4 w-4" aria-hidden /> Apple Maps
          </a>
          <button type="button" className={btn} onClick={copy}>
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
      </Reveal>
    </section>
  );
};
