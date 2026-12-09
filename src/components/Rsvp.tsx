import React, { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { wedding } from '../data/wedding';
import { SectionHeading } from './Ornaments';
import { Reveal } from './Reveal';

const field =
  'w-full border border-gold/50 bg-ivory px-4 py-3 font-sans text-ink placeholder:text-taupe/60 focus:border-gold-deep focus:outline-none';
const label = 'block text-[11px] text-gold-deep mb-2';

/** English label is letter-spaced; Hindi is not (spacing breaks Devanagari conjuncts). */
const L: React.FC<{ en: string; hi: string }> = ({ en, hi }) => (
  <>
    <span className="uppercase tracking-[0.25em]">{en}</span>
    <span className="font-deva text-sm normal-case tracking-normal text-taupe"> · {hi}</span>
  </>
);

export const Rsvp: React.FC = () => {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('1');
  const [attending, setAttending] = useState<Record<string, boolean>>(
    Object.fromEntries(wedding.events.map((e) => [e.id, true])),
  );
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState(false);

  const nameOk = name.trim().length > 0;
  const chosen = wedding.events.filter((e) => attending[e.id]);

  const text = [
    `RSVP – ${wedding.bride.name} & ${wedding.groom.name}'s Wedding`,
    `Name: ${name.trim()}`,
    `Guests: ${guests}`,
    `Attending: ${chosen.length ? chosen.map((e) => `${e.name} (${e.dateEn})`).join(', ') : 'Unable to attend'}`,
    message.trim() ? `Message: ${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const waNumber = wedding.rsvp.whatsapp.replace(/\D/g, '');
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  const mailUrl = `mailto:${wedding.rsvp.email}?subject=${encodeURIComponent(
    `RSVP – ${wedding.bride.name} & ${wedding.groom.name}`,
  )}&body=${encodeURIComponent(text)}`;

  const guard = (e: React.MouseEvent) => {
    if (!nameOk) {
      e.preventDefault();
      setTouched(true);
    }
  };

  return (
    <section id="rsvp" className="bg-ivory px-5 py-20 sm:py-28">
      <SectionHeading hindi="उपस्थिति की सूचना" english="Kindly Reply" />

      <Reveal className="mx-auto max-w-xl">
        {(wedding.rsvp.deadlineEn || wedding.rsvp.deadlineHi) && (
          <p className="text-center mb-8">
            <span className="block font-deva text-taupe">{wedding.rsvp.deadlineHi}</span>
            <span className="block font-serif italic text-lg text-taupe">{wedding.rsvp.deadlineEn}</span>
          </p>
        )}

        <form className="gold-frame space-y-6 p-6 sm:p-9" onSubmit={(e) => e.preventDefault()} noValidate>
          <div>
            <label htmlFor="rsvp-name" className={label}>
              <L en="Your name" hi="आपका नाम" />
            </label>
            <input
              id="rsvp-name"
              className={field}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              aria-invalid={touched && !nameOk}
              aria-describedby={touched && !nameOk ? 'rsvp-name-err' : undefined}
            />
            {touched && !nameOk && (
              <p id="rsvp-name-err" className="mt-2 text-sm text-[#9a4a3a]">
                Please enter your name.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="rsvp-guests" className={label}>
              <L en="Number of guests" hi="अतिथि संख्या" />
            </label>
            <select id="rsvp-guests" className={field} value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className={label}><L en="Joining us for" hi="सम्मिलित होंगे" /></legend>
            <div className="space-y-3">
              {wedding.events.map((ev) => (
                <label key={ev.id} className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[#8a6b2f]"
                    checked={!!attending[ev.id]}
                    onChange={(e) => setAttending({ ...attending, [ev.id]: e.target.checked })}
                  />
                  <span className="font-serif text-xl text-ink">
                    {ev.name} <span className="font-deva text-base text-gold-deep">({ev.hindiName})</span>
                    <span className="block text-sm font-sans text-taupe">{ev.dateEn}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="rsvp-msg" className={label}>
              <L en="A message for the couple" hi="शुभकामना" />
            </label>
            <textarea
              id="rsvp-msg"
              rows={3}
              className={field}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your blessings and wishes (optional)"
            />
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={guard}
              className="inline-flex items-center justify-center gap-2.5 bg-gold-deep px-6 py-4 text-xs uppercase tracking-[0.25em] text-white transition hover:bg-ink cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Send RSVP on WhatsApp
            </a>
            {wedding.rsvp.email && (
              <a
                href={mailUrl}
                onClick={guard}
                className="inline-flex items-center justify-center gap-2.5 border border-gold-deep px-6 py-3.5 text-xs uppercase tracking-[0.25em] text-gold-deep transition hover:bg-gold-deep hover:text-white cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden /> Send by email
              </a>
            )}
            <p className="text-center text-xs text-taupe">
              Your reply opens as a ready-to-send message – nothing is stored on this website.
            </p>
          </div>
        </form>
      </Reveal>
    </section>
  );
};
