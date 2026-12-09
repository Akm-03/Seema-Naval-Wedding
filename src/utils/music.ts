import { wedding } from '../data/wedding';

type Listener = (playing: boolean) => void;

/**
 * Background music. Browsers only allow audio after a tap/click, so playback
 * starts on the guest's first interaction (or the music button) and can be
 * toggled at any time. It pauses while the tab is hidden.
 */
class MusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private resumeOnVisible = false;
  private userChose = false;
  private listeners = new Set<Listener>();

  private ensure(): HTMLAudioElement {
    if (!this.audio) {
      const a = new Audio(`${import.meta.env.BASE_URL}${wedding.music.file}`);
      a.loop = true;
      a.volume = wedding.music.volume;
      a.preload = 'auto';
      this.audio = a;
    }
    return this.audio;
  }

  private set(next: boolean) {
    this.playing = next;
    this.listeners.forEach((fn) => fn(next));
  }

  async play() {
    try {
      await this.ensure().play();
      this.set(true);
    } catch {
      this.set(false); // autoplay blocked or file missing
    }
  }

  pause() {
    this.audio?.pause();
    this.set(false);
  }

  toggle() {
    this.userChose = true;
    return this.playing ? this.pause() : this.play();
  }

  /** Called on the first tap anywhere – starts music unless the guest already chose. */
  startOnFirstInteraction() {
    if (!this.userChose && !this.playing) void this.play();
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    fn(this.playing);
    return () => {
      this.listeners.delete(fn);
    };
  }

  watchVisibility() {
    const onChange = () => {
      if (document.hidden && this.playing) {
        this.resumeOnVisible = true;
        this.audio?.pause();
        this.set(false);
      } else if (!document.hidden && this.resumeOnVisible) {
        this.resumeOnVisible = false;
        void this.play();
      }
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }
}

export const music = new MusicPlayer();
