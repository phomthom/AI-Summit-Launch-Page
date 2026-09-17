import React, { FormEvent } from "react";
import "./AISummit.css";

// Drop this into frontend/src/pages/AISummit.tsx and add a route to it
// (e.g. in App.tsx: <Route path="/summit" element={<AISummit />} />).
// Also add the Google Fonts <link> tags from AISummit.css's comment
// block to public/index.html, or switch to a local @font-face.

interface ScheduleLeg {
  time: string;
  elevation: string;
  title: string;
  description: string;
}

interface Speaker {
  initial: string;
  name: string;
  role: string;
  topic: string;
}

const SCHEDULE: ScheduleLeg[] = [
  { time: "9:00 AM", elevation: "BASECAMP", title: "Check-in & coffee", description: "Badge pickup, coffee, and a chance to find your seat before the first talk." },
  { time: "9:30 AM", elevation: "TRAILHEAD", title: "Opening remarks", description: "Why this summit exists and what the day is meant to leave you with." },
  { time: "10:00 AM", elevation: "MIDSLOPE", title: "Keynote & talk block", description: "Back-to-back talks from practitioners on what's actually working right now." },
  { time: "12:30 PM", elevation: "CAMP TWO", title: "Lunch & workshops", description: "Hands-on sessions in smaller groups — bring a laptop." },
  { time: "3:00 PM", elevation: "SUMMIT", title: "Closing panel", description: "Speakers take open questions from the room, unscripted." },
  { time: "4:30 PM", elevation: "DESCENT", title: "Open networking", description: "No agenda — drinks, snacks, and time to talk to whoever you want to." },
];

const SPEAKERS: Speaker[] = [
  { initial: "A", name: "[Speaker Name]", role: "[Title, Company]", topic: "Talk: [Session title]" },
  { initial: "B", name: "[Speaker Name]", role: "[Title, Company]", topic: "Talk: [Session title]" },
  { initial: "C", name: "[Speaker Name]", role: "[Title, Company]", topic: "Talk: [Session title]" },
  { initial: "D", name: "[Speaker Name]", role: "[Title, Company]", topic: "Workshop: [Session title]" },
  { initial: "E", name: "[Speaker Name]", role: "[Title, Company]", topic: "Talk: [Session title]" },
  { initial: "F", name: "[Speaker Name]", role: "[Title, Company]", topic: "Panelist" },
];

const ContourBackground: React.FC = () => (
  <svg className="contours" viewBox="0 0 1120 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M-20 470 Q 200 380 420 430 T 900 400 T 1160 440" stroke="#2C4356" strokeWidth={1} fill="none" />
    <path d="M-20 420 Q 220 320 440 370 T 880 340 T 1160 380" stroke="#2C4356" strokeWidth={1} fill="none" />
    <path d="M-20 370 Q 240 260 460 310 T 860 280 T 1160 320" stroke="#2C4356" strokeWidth={1} fill="none" />
    <path d="M-20 320 Q 260 200 480 250 T 840 220 T 1160 260" stroke="#2C4356" strokeWidth={1} fill="none" />
    <path d="M-20 270 Q 280 140 500 190 T 820 160 T 1160 200" stroke="#2C4356" strokeWidth={1} fill="none" />
    <path d="M-20 220 Q 300 80 520 130 T 800 100 T 1160 140" stroke="#3A5570" strokeWidth={1} fill="none" />
    <path d="M-20 170 Q 320 20 540 70 T 780 40 T 1160 80" stroke="#3A5570" strokeWidth={1} fill="none" />
  </svg>
);

const AISummit: React.FC = () => {
  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: wire this up to the Express backend's registration endpoint
    // (e.g. POST to `${API_BASE_URL}/api/summit/register`).
    console.log("Register submit — connect to backend");
  };

  return (
    <div className="ai-summit">
      <header className="nav-header">
        <div className="nav wrap">
          <div className="nav-mark">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M2 19L9 6l4 7 3-4 6 10H2z" stroke="#E3A857" strokeWidth={1.4} strokeLinejoin="round" />
            </svg>
            AI Summit
          </div>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#schedule">Schedule</a>
            <a href="#speakers">Speakers</a>
            <a href="#venue">Venue</a>
          </nav>
          <a className="nav-cta" href="#register">Register</a>
        </div>
      </header>

      <section className="hero">
        <ContourBackground />
        <div className="wrap hero-inner">
          <div className="coords">
            <span className="mono">39.7392° N, 104.9903° W</span>
            <span className="mono">ELEV 5,280 FT</span>
            <span className="mono">[DATE PLACEHOLDER]</span>
          </div>
          <h1 className="title">AI Summit</h1>
          <p className="hero-sub">
            A one-day gathering for people building with AI — talks, workshops, and conversations with
            practitioners, researchers, and students. Come for the ideas, stay for the people working on
            the same problems.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="#register">Reserve your seat</a>
            <span className="hero-note">[Venue Name], [City, State] · Free for students</span>
          </div>
        </div>
      </section>

      <div className="stats">
        <div className="wrap stats-inner">
          <div className="stat">
            <div className="stat-num mono">12+</div>
            <div className="stat-label">Speakers &amp; practitioners</div>
          </div>
          <div className="stat">
            <div className="stat-num mono">6</div>
            <div className="stat-label">Workshops &amp; sessions</div>
          </div>
          <div className="stat">
            <div className="stat-num mono">300</div>
            <div className="stat-label">Seats available</div>
          </div>
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="eyebrow-line">About the summit</div>
          <h2 className="section-title">One day, one track, no filler</h2>
          <div className="about-grid">
            <div>
              <p>
                AI Summit brings together students, researchers, and engineers who are actually building
                things — not just talking about AI in the abstract. Expect working demos, honest
                post-mortems, and sessions you can act on the same week.
              </p>
              <p>
                Every talk is chosen for what attendees can take away, not for who's giving it. The day
                closes with an open networking hour, no assigned seating.
              </p>
            </div>
            <div className="about-figures">
              <div className="fig"><span className="fig-label">Format</span><span className="fig-val">Single track, no overlapping sessions</span></div>
              <div className="fig"><span className="fig-label">Audience</span><span className="fig-val">Students, builders, researchers</span></div>
              <div className="fig"><span className="fig-label">Cost</span><span className="fig-val">Free with student ID</span></div>
              <div className="fig"><span className="fig-label">Recording</span><span className="fig-val">Talks published after the event</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="schedule">
        <div className="wrap">
          <div className="eyebrow-line">Schedule</div>
          <h2 className="section-title">The day, start to finish</h2>
          <div className="ascent">
            {SCHEDULE.map((leg) => (
              <div className="leg" key={leg.time + leg.title}>
                <div className="leg-time mono">{leg.time} <span className="leg-elev">{leg.elevation}</span></div>
                <div className="leg-title">{leg.title}</div>
                <div className="leg-desc">{leg.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="speakers">
        <div className="wrap">
          <div className="eyebrow-line">Speakers</div>
          <h2 className="section-title">Who's talking</h2>
          <div className="speaker-grid">
            {SPEAKERS.map((speaker) => (
              <div className="speaker" key={speaker.initial}>
                <div className="avatar">{speaker.initial}</div>
                <div className="speaker-name">{speaker.name}</div>
                <div className="speaker-role">{speaker.role}</div>
                <div className="speaker-topic">{speaker.topic}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="venue">
        <div className="wrap">
          <div className="eyebrow-line">Venue</div>
          <h2 className="section-title">Where to be</h2>
          <div className="venue-grid">
            <div>
              <p className="venue-copy">
                [Venue Name] sits close to downtown, with parking on-site and easy access by public
                transit. Doors open at 8:30 AM for early check-in.
              </p>
            </div>
            <div className="venue-card">
              <div className="fig"><span className="fig-label">Address</span><span className="fig-val">[Street Address, City, State ZIP]</span></div>
              <div className="fig"><span className="fig-label">Parking</span><span className="fig-val">On-site, free for attendees</span></div>
              <div className="fig"><span className="fig-label">Transit</span><span className="fig-val">[Nearest station / line]</span></div>
              <div className="fig"><span className="fig-label">Doors open</span><span className="fig-val">8:30 AM</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="register" id="register">
        <div className="wrap">
          <div className="register-inner">
            <div className="eyebrow-line">Register</div>
            <h2>Save your seat</h2>
            <p>
              Seats are limited and go to registered attendees first. Registration takes under a minute —
              you'll get a confirmation email with your ticket.
            </p>
            <form className="register-form" onSubmit={handleRegister}>
              <input type="email" placeholder="you@school.edu" required aria-label="Email address" />
              <button type="submit">Get my ticket</button>
            </form>
            <div className="register-note">No spam — just event updates and a reminder the week before.</div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap footer-inner">
          <div>AI Summit · [City, State]</div>
          <div className="footer-links">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="mailto:hello@example.com">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AISummit;
