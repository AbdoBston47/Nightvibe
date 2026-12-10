'use client';

import Booking from './booking';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import styles from './booking.module.css';

export default function BookingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className={styles.backdrop}>
    <header className="site-header">
      <a className="brand" href="/" aria-label="Night Vibe startsida"><img src="/night-vibe-logo.png" alt="Night Vibe" /></a>
      <nav id="booking-nav" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Huvudmeny">
        <a href="/#story">Upplevelsen</a>
        <a href="/#dining">Restaurang</a>
        <a href="/menu">Meny</a>
        <a href="/boka" aria-current="page" onClick={() => setMenuOpen(false)}>Boka bord</a>
        <a href="/#visit">Kontakt</a>
        <a className="nav-order" href="/?order=choose">Beställa online <ArrowUpRight size={18} /></a>
      </nav>
      <a className="header-book" href="/?order=choose">Beställa online <ArrowUpRight size={14} /></a>
      <button className="menu-toggle" type="button" aria-controls="booking-nav" aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
    <Booking onPreorder={(summary) => {
      sessionStorage.setItem('night-vibe-preorder', summary);
      window.location.assign('/?order=in-house');
    }} />
  </main>;
}
