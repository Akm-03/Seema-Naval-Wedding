import React from 'react';
import { CalendarPlus, Download, MapPin, Clock } from 'lucide-react';
import { wedding, WeddingEvent } from '../data/wedding';
import { googleCalendarUrl, downloadIcs } from '../utils/calendar';
import { Lotus, SectionHeading } from './Ornaments';
import { Reveal } from './Reveal';

const linkBtn =
  'inline-flex items-center justify-center gap-2 border border-gold/70 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-deep transition hover:bg-gold hover:text-white cursor-pointer';

const EventCard: React.FC<{ ev: WeddingEvent }> = ({ ev }) => (
  <article className="gold-frame flex h-full flex-col px-6 py-10 text-center sm:px-8">
    <Lotus className="mx-auto h-6 w-12 text-gold" />
    <h3 className="font-deva text-4xl text-ink mt-4">{ev.hindiName}</h3>
    <p className="font-serif text-2xl tracking-[0.2em] uppercase text-gold-deep mt-1">{ev.name}</p>

    <div className="mx-auto my-6 h-px w-16 bg-gold/60" />

    <p className="font-deva text-lg text-ink">
      {ev.weekdayHi}, {ev.dateHi}
    </p>
    <p className="font-serif text-xl text-taupe mt-0.5">
      {ev.weekdayEn}, {ev.dateEn}
    </p>

    {ev.timeLabel && (
      <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm tracking-wide text-ink">
        <Clock className="h-4 w-4 text-gold" aria-hidden /> {ev.timeLabel}
      </p>
    )}

    <p className="font-deva text-lg text-ink mt-5">{ev.venueHi}</p>
    <p className="font-serif text-xl text-ink">{ev.venueEn}</p>
    {ev.address && <p className="text-sm text-taupe mt-1">{ev.address}</p>}

    <p className="font-deva text-sm text-taupe mt-5 leading-relaxed">{ev.noteHi}</p>
    <p className="font-serif italic text-taupe mt-1">{ev.noteEn}</p>

    <div className="mt-auto flex flex-col gap-2.5 pt-8 sm:flex-row sm:justify-center">
      <a className={linkBtn} href={googleCalendarUrl(ev)} target="_blank" rel="noopener noreferrer">
        <CalendarPlus className="h-4 w-4" aria-hidden /> Add to calendar
      </a>
      {ev.mapUrl && (
        <a className={linkBtn} href={ev.mapUrl} target="_blank" rel="noopener noreferrer">
          <MapPin className="h-4 w-4" aria-hidden /> Directions
        </a>
      )}
    </div>
  </article>
);

export const Events: React.FC = () => (
  <section id="events" className="bg-ivory px-5 py-20 sm:py-28">
    <SectionHeading hindi="उत्सव कार्यक्रम" english="The Celebrations" />

    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {wedding.events.map((ev, i) => (
        <Reveal key={ev.id} delay={i * 120}>
          <EventCard ev={ev} />
        </Reveal>
      ))}
    </div>

    <Reveal className="mt-10 text-center">
      <button type="button" onClick={() => downloadIcs()} className={linkBtn}>
        <Download className="h-4 w-4" aria-hidden /> Save all dates (.ics)
      </button>
    </Reveal>
  </section>
);
