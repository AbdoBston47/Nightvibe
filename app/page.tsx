'use client';

import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

const menuItems = [
  ['01', 'SOON', 'SOON', '0'],
  ['02', 'SOON', 'SOON', '0'],
  ['03', 'SOON', 'SOON', '0'],
  ['04', 'SOON', 'SOON', '0'],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOrderOpen(false);
    };
    document.body.style.overflow = orderOpen ? 'hidden' : '';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [orderOpen]);

  useEffect(() => {
    let ticking = false;
    const updateMotion = () => {
      const y = window.scrollY;
      const heroProgress = Math.min(
        1,
        y / Math.max(window.innerHeight * 0.8, 1),
      );
      const pageProgress =
        y /
        Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      document.documentElement.style.setProperty('--scroll-y', `${y}px`);
      document.documentElement.style.setProperty(
        '--hero-progress',
        `${heroProgress}`,
      );
      document.documentElement.style.setProperty(
        '--page-progress',
        `${pageProgress}`,
      );
      document
        .querySelectorAll<HTMLElement>('[data-parallax]')
        .forEach((element) => {
          const rect = element.getBoundingClientRect();
          const offset =
            (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.075;
          element.style.setProperty('--parallax', `${offset}px`);
        });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateMotion);
        ticking = true;
      }
    };
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add('visible'),
        ),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScroll, { passive: true });
    updateMotion();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Night Vibe startsida">
          <img src="/night-vibe-logo.png" alt="Night Vibe" />
        </a>
        <nav
          className={menuOpen ? 'main-nav open' : 'main-nav'}
          aria-label="Huvudmeny"
        >
          <a href="#story" onClick={closeMenu}>
            Upplevelsen
          </a>
          <a href="#dining" onClick={closeMenu}>
            Restaurang
          </a>
          <a href="#menu" onClick={closeMenu}>
            Meny
          </a>
          <a href="#visit" onClick={closeMenu}>
            Kontakt
          </a>
          <button className="nav-order" type="button" onClick={() => { closeMenu(); setOrderOpen(true); }}>
            Beställa online <ArrowUpRight size={18} />
          </button>
        </nav>
        <button className="header-book" type="button" onClick={() => setOrderOpen(true)}>
          Beställa online <ArrowUpRight size={14} />
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Öppna meny"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="grain" />
        <div className="hero-content">
          <span className="overline">
            Restaurant · Cocktail bar · Billiards
          </span>
          <img
            className="hero-wordmark"
            src="/night-vibe-logo.png"
            alt="Night Vibe"
          />
          <p>För kvällar som förtjänar mer.</p>
          <a href="#story" className="discover">
            Upptäck Night Vibe{' '}
            <span className="scroll-arrow">
              <ArrowDown size={14} />
            </span>
          </a>
        </div>
        <div className="hero-side hero-left">Stockholm · Sweden</div>
        <div className="hero-side hero-right">Est. MMXXVI</div>
        <div className="hero-index">
          <span>01</span>
          <i />
          <span>05</span>
        </div>
      </section>

      <section className="intro" id="story">
        <div className="intro-number reveal">01</div>
        <div className="intro-copy reveal">
          <span className="overline dark">A place after dark</span>
          <h1>
            Det är inte bara
            <br />
            en middag. Det är
            <br />
            <em>hela kvällen.</em>
          </h1>
        </div>
        <div className="intro-note reveal">
          <span className="gold-line" />
          <p>
            Night Vibe förenar modern gastronomi, cocktails med precision och
            biljard i en miljö skapad för sena timmar.
          </p>
        </div>
      </section>

      <section className="editorial" id="dining">
        <div className="editorial-photo reveal slide-left">
          <img
            data-parallax
            src="/night-vibe-dining.png"
            alt="Fine dining på Night Vibe"
          />
          <span>Kitchen / 01</span>
        </div>
        <div className="editorial-copy reveal">
          <span className="overline">The kitchen</span>
          <h2>
            Nordiska råvaror.
            <br />
            <em>Nattlig energi.</em>
          </h2>
          <p>
            Vår meny rör sig mellan precision och instinkt. Välbekanta smaker
            får oväntade kontraster, serverade utan onödiga kompromisser.
          </p>
          <a className="underlined" href="#menu">
            Utforska kvällens meny <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="cocktail-story">
        <div className="cocktail-copy reveal">
          <span className="overline dark">Behind the bar</span>
          <h2>
            Crafted slowly.
            <br />
            <em>Enjoyed late.</em>
          </h2>
          <p>
            Varje drink börjar med en idé och slutar i balans. Klassiska
            tekniker, oväntade råvaror och ett uttryck som är helt vårt eget.
          </p>
          <span className="count">02 — Cocktails</span>
        </div>
        <div className="cocktail-photo reveal slide-right">
          <img
            data-parallax
            src="/night-vibe-cocktail.png"
            alt="Signature cocktail på Night Vibe"
          />
          <div className="photo-caption">
            Late night signature
            <br />
            Burnt citrus · cacao · rye
          </div>
        </div>
      </section>

      <section className="billiards">
        <div className="billiards-bg" />
        <div className="billiards-copy reveal">
          <span className="overline">After dinner</span>
          <h2>
            One more
            <br />
            <em>round.</em>
          </h2>
          <p>
            Biljardbordet väntar. Musiken fortsätter. Kvällen behöver ingen
            sluttid.
          </p>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-title reveal">
          <span className="overline dark">À la carte · Autumn 2026</span>
          <h2>
            A taste of
            <br />
            <em>Night Vibe.</em>
          </h2>
          <p>
            Menyn förändras med säsongen. Nedan är ett urval av kvällens
            serveringar.
          </p>
        </div>
        <div className="menu-list">
          {menuItems.map(([no, name, desc, price], index) => (
            <article
              className="menu-row reveal"
              style={{ transitionDelay: `${index * 90}ms` }}
              key={name}
            >
              <span>{no}</span>
              <div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="visit">
        <div className="contact-content reveal">
          <span className="overline">Hitta till Night Vibe</span>
          <h2>
            Vi ses
            <br />
            <em>hos Night Vibe.</em>
          </h2>
          <div className="contact-grid">
            <div>
              <small>Adress</small>
              <a href="https://www.google.com/maps/search/?api=1&query=Bogårdsvägen+29,+128+62+Sköndal" target="_blank" rel="noreferrer">Bogårdsvägen 29<br />128 62 Sköndal <ArrowUpRight size={12} /></a>
            </div>
            <div>
              <small>Öppettider</small>
              <p>Måndag — stängt<br />Tisdag–fredag — 18:00–01:00<br />Lördag–söndag — 16:00–01:00</p>
            </div>
            <div>
              <small>Kontakt</small>
              <a href="tel:+468888399">08–888 399</a><br />
              <a href="mailto:info@nightvibe.se">info@nightvibe.se</a>
            </div>
            <div>
              <small>Beställ</small>
              <button className="order-trigger" type="button" onClick={() => setOrderOpen(true)}>Beställa online <ArrowUpRight size={12} /></button>
            </div>
          </div>
        </div>
        <div className="map-panel reveal slide-right">
          <iframe title="Karta till Night Vibe på Bogårdsvägen 29" src="https://www.google.com/maps?q=Bogårdsvägen+29,+128+62+Sköndal&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="map-label"><strong>Night Vibe</strong><span>Bogårdsvägen 29</span></div>
          <a className="open-map" href="https://www.google.com/maps/search/?api=1&query=Bogårdsvägen+29,+128+62+Sköndal" target="_blank" rel="noreferrer">Öppna karta <ArrowUpRight size={12} /></a>
        </div>
      </section>

      {orderOpen && (
        <div className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-title" onMouseDown={(event) => event.target === event.currentTarget && setOrderOpen(false)}>
          <div className="order-dialog">
            <button className="order-close" type="button" onClick={() => setOrderOpen(false)} aria-label="Stäng beställningsfönstret">Stäng <X size={13} /></button>
            <span className="overline">Night Vibe direkt</span>
            <h2 id="order-title">Hur vill du<br /><em>beställa?</em></h2>
            <p className="order-intro">Välj om du vill beställa och äta hos oss eller hämta maten som takeaway.</p>
            <div className="order-options">
              <a href="#visit" onClick={() => setOrderOpen(false)}>
                <small>01</small><ArrowUpRight size={14} />
                <strong>Beställ på plats</strong>
                <span>Beställ till bordet när du är hos Night Vibe</span>
              </a>
              <a href="#visit" onClick={() => setOrderOpen(false)}>
                <small>02</small><ArrowUpRight size={14} />
                <strong>Beställ takeaway</strong>
                <span>Beställ nu och hämta hos oss i Sköndal</span>
              </a>
            </div>
            <div className="order-address">Bogårdsvägen 29 · 128 62 Sköndal · 08–888 399 · info@nightvibe.se</div>
          </div>
        </div>
      )}

      <footer>
        <img src="/night-vibe-logo.png" alt="Night Vibe" />
        <div>
          <a href="#top">Instagram</a>
          <a href="#top">Facebook</a>
          <a href="mailto:info@nightvibe.se">Email</a>
        </div>
        <span>Copyright © 2026 Night Vibe · Powered by Bston Tech</span>
      </footer>
    </main>
  );
}
