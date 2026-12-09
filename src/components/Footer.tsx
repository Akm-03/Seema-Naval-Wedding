import React from 'react';
import { Phone } from 'lucide-react';
import { wedding } from '../data/wedding';
import { Divider, Lotus } from './Ornaments';

export const Footer: React.FC = () => (
  <footer className="bg-beige px-5 pb-16 pt-20 text-center">
    {wedding.contacts.length > 0 && (
      <div className="mx-auto mb-16 max-w-2xl">
        <p className="font-deva text-gold-deep text-lg">संपर्क</p>
        <h2 className="font-serif text-3xl text-ink">Get in Touch</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {wedding.contacts.map((c) => (
            <li key={c.phone} className="gold-frame px-5 py-5">
              <p className="font-serif text-xl text-ink">{c.name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-taupe">{c.role}</p>
              <a
                className="mt-2 inline-flex items-center gap-2 text-gold-deep hover:underline"
                href={`tel:${c.phone.replace(/\s/g, '')}`}
              >
                <Phone className="h-4 w-4" aria-hidden /> {c.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )}

    <Lotus className="mx-auto h-9 w-[4.5rem] text-gold" />
    <p className="font-deva mt-5 text-xl text-ink">आपके स्नेह और आशीर्वाद की प्रतीक्षा में</p>
    <p className="font-serif italic text-xl text-taupe">Awaiting your love and blessings</p>
    <Divider className="my-6" />

    <p className="font-serif text-4xl text-ink">
      {wedding.bride.name} <span className="italic text-gold">&amp;</span> {wedding.groom.name}
    </p>
    <p className="font-deva mt-1 text-gold-deep">
      {wedding.bride.hindi} · {wedding.groom.hindi}
    </p>

    <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-taupe">
      With love · {wedding.familyEn}
    </p>
    <p className="font-deva text-sm text-taupe">{wedding.familyHi}</p>
  </footer>
);
