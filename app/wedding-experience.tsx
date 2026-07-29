"use client";

import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Moon, Music2, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const weddingDate = new Date("2026-08-28T17:30:00+05:30").getTime();

const brothers = [
  {
    name: "Mohammed Rabee",
    son: "Son of Athaullah Ruknuddin",
    bride: "Bibi Khadija",
    brideLine: "Daughter of Mohammed Hussain K.M."
  },
  {
    name: "Ahmed Waqas",
    son: "Son of Athaullah Ruknuddin",
    bride: "Tahiya Anam",
    brideLine: "Daughter of Amjed Hussain Kadli"
  }
];

const events = [
  {
    day: "Thursday",
    date: "27 August",
    title: "Arrival & Family Gathering",
    time: "Warm welcome",
    body: "Guest arrival, family celebrations, and an elegant beginning to the festivities."
  },
  {
    day: "Friday",
    date: "28 August",
    title: "Nikah Ceremony",
    time: "5:30 PM",
    body: "The sacred Nikah ceremony celebrating the unions of both brothers in the presence of family, friends, and loved ones."
  },
  {
    day: "Saturday",
    date: "29 August",
    title: "Family Celebrations",
    time: "Morning, afternoon, and evening",
    body: "Traditional guest breakfast, family gathering, and the brides' arrival to their new home."
  },
  {
    day: "Sunday",
    date: "30 August",
    title: "Walima Reception",
    time: "After Zuhr Prayer",
    body: "An elegant reception celebrating the beginning of two beautiful new journeys."
  }
];

function useCountdown() {
  const [remaining, setRemaining] = useState(weddingDate - Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setRemaining(weddingDate - Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const safe = Math.max(remaining, 0);
  return {
    days: Math.floor(safe / 86_400_000),
    hours: Math.floor((safe / 3_600_000) % 24),
    minutes: Math.floor((safe / 60_000) % 60),
    seconds: Math.floor((safe / 1_000) % 60)
  };
}

function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode; nodes: OscillatorNode[] } | null>(null);

  const toggle = async () => {
    if (audioRef.current) {
      const { ctx, gain, nodes } = audioRef.current;
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.45);
      window.setTimeout(() => {
        nodes.forEach((node) => node.stop());
        ctx.close();
        audioRef.current = null;
      }, 500);
      setPlaying(false);
      return;
    }

    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    const nodes = [130.81, 196, 261.63].map((frequency, index) => {
      const osc = ctx.createOscillator();
      osc.frequency.value = frequency;
      osc.type = index === 0 ? "sine" : "triangle";
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = 520;
      osc.connect(filter);
      filter.connect(gain);
      osc.start();
      return osc;
    });

    gain.gain.linearRampToValueAtTime(0.016, ctx.currentTime + 0.9);
    audioRef.current = { ctx, gain, nodes };
    setPlaying(true);
  };

  return (
    <button className="audio-toggle" type="button" onClick={toggle} aria-label="Toggle soft ambience">
      {playing ? <Pause size={15} /> : <Music2 size={15} />}
      <span>{playing ? "Ambience On" : "Soft Ambience"}</span>
    </button>
  );
}

function Section({
  eyebrow,
  title,
  children,
  className = "",
  id
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      className={`story-section ${className}`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.22 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </motion.section>
  );
}

export default function WeddingExperience() {
  const countdown = useCountdown();
  const [scratchRevealed, setScratchRevealed] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.9, touchMultiplier: 1.1 });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main>
      <div className="stationery-backdrop" />
      <div className="film-grain" />
      <AudioToggle />

      <section className="hero">
        <motion.div
          className="hero-panel invitation-paper"
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="line-frame hero-frame" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="hero-column" aria-hidden="true" />
          <div className="hero-floral hero-floral-left" aria-hidden="true" />
          <div className="hero-floral hero-floral-right" aria-hidden="true" />
          <p className="arabic-mark" lang="ar">الحمد لله</p>
          <p className="overline">MR. & MRS. ATHAULLAH RUKNUDDIN</p>
          <h1>Rabee <span>&</span> Waqas</h1>
          <p className="hero-copy">request the honour of your presence as they begin two beautiful journeys in faith, family, and love.</p>
        </motion.div>
      </section>

      <Section eyebrow="Two Beloved Brothers" title="A celebration written in light">
        <div className="brothers">
          {brothers.map((brother) => (
            <article className="brother" key={brother.name}>
              <p className="small-label">Groom</p>
              <h3>{brother.name}</h3>
              <p>{brother.son}</p>
              <div className="divider" />
              <p className="small-label">Bride</p>
              <h4>{brother.bride}</h4>
              <p>{brother.brideLine}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Nikah Countdown" title="Awaiting the sacred Nikah" className="nikah-countdown-section">
        <div className="nikah-moment">
          <button
            className={`scratch-date ${scratchRevealed ? "is-revealed" : ""}`}
            type="button"
            onClick={() => setScratchRevealed(true)}
            aria-label="Reveal Nikah date"
          >
            <span className="scratch-label">Scratch to reveal the date</span>
            <span className="scratch-reveal">
              <small>Friday</small>
              <strong>28 August 2026</strong>
              <em>5:30 PM</em>
            </span>
            <span className="scratch-foil" />
          </button>

          <div className="countdown" aria-label="Countdown to the Nikah ceremony">
            {Object.entries(countdown).map(([label, value]) => (
              <div className="countdown-cell" key={label}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="timeline" eyebrow="Wedding Timeline" title="Four days of grace">
        <div className="timeline">
          {events.map((event, index) => (
            <motion.article className="event" key={event.title} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 170, damping: 20 }}>
              <span className="event-number">{String(index + 1).padStart(2, "0")}</span>
              <p>{event.day}</p>
              <h3>{event.date}</h3>
              <h4>{event.title}</h4>
              <strong>{event.time}</strong>
              <span>{event.body}</span>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Venue" title="Jameela Villa">
        <div className="venue">
          <div>
            <MapPin size={22} />
            <p>Opp. Masjid E Muniri</p>
            <p>Haneefabad, Bhatkal</p>
            <p>Karnataka, India</p>
          </div>
          <div className="route-map" aria-hidden="true">
            <span />
          </div>
        </div>
      </Section>

      <Section eyebrow="Family Blessing" title="With honour and gratitude">
        <p className="blessing-copy">
          MR. & MRS. ATHAULLAH RUKNUDDIN graciously request the honour of your presence and blessings.
        </p>
      </Section>

      <section className="finale">
        <Moon size={50} />
        <p lang="ar" className="final-arabic">بارك الله لهما وبارك عليهما وجمع بينهما في خير</p>
        <blockquote>
          With gratitude to Allah (SWT), we invite you to share in this joyous occasion and bless the beginning of two beautiful journeys together.
          Your presence and prayers will make our celebration truly complete.
        </blockquote>
        <div className="final-actions">
          <a href="https://www.google.com/maps/search/?api=1&query=Jameela%20Villa%20Opp.%20Masjid%20E%20Muniri%20Haneefabad%20Bhatkal%20Karnataka%20India" target="_blank" rel="noreferrer">
            <MapPin size={17} />
            Open Location
          </a>
          <a href="#timeline">
            <CalendarDays size={17} />
            View Events
          </a>
        </div>
      </section>
    </main>
  );
}
