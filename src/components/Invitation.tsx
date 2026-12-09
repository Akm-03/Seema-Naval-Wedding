import React from 'react';
import { wedding, Person } from '../data/wedding';
import { Divider, Lotus } from './Ornaments';
import { Reveal } from './Reveal';

const FamilyCard: React.FC<{ side: string; sideHi: string; person: Person }> = ({ side, sideHi, person }) => (
  <div className="gold-frame px-6 py-8 text-center">
    <p className="text-[11px] uppercase tracking-[0.32em] text-gold-deep">{side}</p>
    <p className="font-deva text-sm text-taupe mt-0.5">{sideHi}</p>

    <p className="font-deva text-lg text-ink mt-5 leading-relaxed">{person.parentsHi}</p>
    <p className="font-serif text-lg text-taupe leading-snug mt-1 text-balance">{person.parentsEn}</p>

    <p className="font-deva text-sm text-gold-deep mt-4">{person.relationHi}</p>
    <p className="font-serif italic text-sm text-taupe">{person.relationEn}</p>

    <p className="font-serif text-4xl text-ink mt-2">{person.name}</p>
    <p className="font-deva text-xl text-gold-deep">{person.hindi}</p>
  </div>
);

export const Invitation: React.FC = () => (
  <section id="invitation" className="bg-ivory px-5 py-20 sm:py-28">
    <Reveal className="mx-auto max-w-3xl text-center">
      <Lotus className="mx-auto h-9 w-[4.5rem] text-gold" />
      <p className="font-deva text-gold-deep mt-6 text-lg">सादर आमंत्रण</p>
      <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide mt-1">You Are Invited</h2>
      <Divider className="mt-5" />

      <p className="font-deva text-xl sm:text-2xl leading-[1.9] text-ink mt-8">{wedding.messageHi}</p>
      <p className="font-serif text-xl sm:text-2xl italic leading-relaxed text-taupe mt-5">{wedding.messageEn}</p>
    </Reveal>

    <Reveal delay={120} className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
      <FamilyCard side="Bride's Family" sideHi="वधू पक्ष" person={wedding.bride} />
      <FamilyCard side="Groom's Family" sideHi="वर पक्ष" person={wedding.groom} />
    </Reveal>
  </section>
);
