import React from 'react';
import { Hero } from './components/Hero';
import { Invitation } from './components/Invitation';
import { Countdown } from './components/Countdown';
import { Events } from './components/Events';
import { Venue } from './components/Venue';
import { Rsvp } from './components/Rsvp';
import { Footer } from './components/Footer';
import { MusicButton } from './components/MusicButton';

export default function App() {
  const openInvitation = () =>
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-dvh bg-ivory text-ink">
      <MusicButton />
      <Hero onOpen={openInvitation} />
      <main>
        <Invitation />
        <Countdown />
        <Events />
        <Venue />
        <Rsvp />
      </main>
      <Footer />
    </div>
  );
}
