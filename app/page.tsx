'use client';

import { useState } from 'react';

const mixes = [
  { title: 'Soft focus', mood: 'FOR SLOW MORNINGS', genre: 'Ambient · Neo-classical', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1100&q=85', tone: 'lavender' },
  { title: 'After hours', mood: 'WHEN THE CITY SLOWS', genre: 'Downtempo · Electronic', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=85', tone: 'night' },
  { title: 'Golden state', mood: 'A LITTLE SUN ON REPEAT', genre: 'Soul · Indie · R&B', image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85', tone: 'gold' },
  { title: 'Blue hour', mood: 'A MOMENT TO YOURSELF', genre: 'Jazz · Instrumental', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=85', tone: 'blue' },
];

const notes = [
  { number: '01', title: 'Made for your mood', body: 'The right sound for the moment you’re in. Discover mixes that feel like they already know you.' },
  { number: '02', title: 'Find your next favorite', body: 'A world of artists, sounds and stories — thoughtfully brought together, never overwhelming.' },
  { number: '03', title: 'Just press play', body: 'An effortless listening experience, designed to get out of the way and let the music in.' },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const move = (direction: number) => setActive((current) => (current + direction + mixes.length) % mixes.length);
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#top" aria-label="Sonora home"><span className="brand-mark">s.</span>sonora</a>
        <div className="nav-links"><a href="#discover">Discover</a><a href="#experience">The experience</a><a href="#about">Our story</a></div>
        <a className="nav-cta" href="#join">Get early access <span>↗</span></a>
        <button className="menu-button" aria-label="Open menu">☰</button>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot" /> YOUR WORLD. YOUR SOUND.</div>
          <h1>Feel more.<br /><em>Listen</em> closer.</h1>
          <p className="hero-sub">A quieter kind of music app. Made to bring you closer to the sounds that move you.</p>
          <div className="hero-actions"><a className="button button-dark" href="#discover">Explore the sound <span>↗</span></a><a className="text-link" href="#experience"><span className="play-outline">▶</span> Discover Sonora</a></div>
          <div className="hero-foot"><div className="avatar-stack"><span>✦</span><span>♫</span><span>◒</span></div><span>For the moments that make you, you.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract atmospheric music artwork">
          <div className="hero-image" />
          <div className="art-grain" />
          <div className="floating-label label-top"><span className="tiny-wave">〰</span> A SOUND OF YOUR OWN</div>
          <div className="vinyl"><div className="vinyl-center">s.</div></div>
          <div className="hero-caption"><span>SONORA / VOL. 001</span><span>LISTEN IN COLOR</span></div>
          <div className="vertical-note">CURATED FOR THE IN-BETWEEN</div>
        </div>
        <div className="hero-side-note">SCROLL TO FEEL THE FREQUENCY <span>↓</span></div>
      </section>

      <section className="marquee" aria-label="Music is a feeling"><div className="marquee-track">MUSIC IS A FEELING <b>✳</b> FIND YOUR FREQUENCY <b>✳</b> STAY A LITTLE LONGER <b>✳</b> MUSIC IS A FEELING <b>✳</b> FIND YOUR FREQUENCY <b>✳</b></div></section>

      <section className="discover section wrap" id="discover">
        <div className="section-head"><div><div className="eyebrow muted">01 / A WORLD OF SOUND</div><h2>There’s a mood<br />for <em>every you.</em></h2></div><p>Follow a feeling. Find a new favorite. Let the day take its own shape, one song at a time.</p></div>
        <div className="carousel-shell">
          <div className="carousel-top"><span>SONORA SELECTS <i>—</i> EDITION 01</span><div className="carousel-controls"><span>0{active + 1} <small>/ 0{mixes.length}</small></span><button onClick={() => move(-1)} aria-label="Previous mix">←</button><button onClick={() => move(1)} aria-label="Next mix">→</button></div></div>
          <div className="carousel-window"><div className="carousel-track" style={{ transform: `translateX(calc(${active} * (var(--card-width) + 22px) * -1))` }}>
            {mixes.map((mix, index) => <article className={`mix-card ${index === active ? 'selected' : ''}`} key={mix.title} onClick={() => setActive(index)}>
              <div className="mix-image" style={{ backgroundImage: `url('${mix.image}')` }}><div className="mix-image-overlay" /><span className="mix-index">0{index + 1}</span><button className="mix-play" onClick={(event) => { event.stopPropagation(); setActive(index); setPlaying(!playing); }} aria-label={playing && active === index ? 'Pause preview' : 'Play preview'}>{playing && active === index ? 'Ⅱ' : '▶'}</button></div>
              <div className="mix-meta"><span>{mix.mood}</span><h3>{mix.title}</h3><p>{mix.genre}</p></div>
            </article>)}
          </div></div>
          <div className="carousel-progress"><span style={{ width: `${((active + 1) / mixes.length) * 100}%` }} /></div>
        </div>
      </section>

      <section className="manifesto" id="experience"><div className="manifesto-image" /><div className="manifesto-content"><div className="eyebrow light">02 / THE SONORA FEELING</div><h2>Less searching.<br /><em>More feeling.</em></h2><p>We believe music should meet you where you are. No noise, no endless scrolling. Just a little more room for the things you love.</p><a href="#join" className="light-link">Get to know us <span>↗</span></a><div className="manifesto-signature">SOUND, WITH SOUL.</div></div></section>

      <section className="experience section wrap" id="about"><div className="section-head"><div><div className="eyebrow muted">03 / MADE TO MOVE WITH YOU</div><h2>Good sound.<br /><em>Good feeling.</em></h2></div><p>Thoughtful by design. Personal by nature. A listening space that feels like yours from the very first note.</p></div><div className="feature-grid">{notes.map((note) => <article className="feature" key={note.number}><span className="feature-number">{note.number}</span><div className="feature-line" /><h3>{note.title}</h3><p>{note.body}</p><span className="feature-arrow">↗</span></article>)}</div></section>

      <section className="join" id="join"><div className="join-orb" /><div className="eyebrow light">A NEW FREQUENCY IS CALLING</div><h2>Your ears<br />will <em>thank you.</em></h2><p>Be first in line when Sonora finds its way to you.</p><form className="join-form" onSubmit={(event) => { event.preventDefault(); alert('You’re on the list. See you soon!'); }}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" required /><button type="submit">Count me in <span>↗</span></button></form><span className="join-small">NO SPAM. JUST GOOD THINGS TO COME.</span></section>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">s.</span>sonora</a><span>MAKE SPACE FOR SOUND.</span><div><a href="#top">Instagram ↗</a><a href="#top">Contact ↗</a></div><small>© 2025 SONORA STUDIO. MADE TO BE FELT.</small></footer>
    </main>
  );
}
