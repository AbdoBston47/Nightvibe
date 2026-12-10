'use client';

import Booking from './booking';
import styles from './booking.module.css';

export default function BookingPage() {
  return <main className={styles.backdrop}>
    <header className="menu-page-header menu-page-header-solid">
      <a href="/" aria-label="Night Vibe startsida"><img src="/night-vibe-logo.png" alt="Night Vibe" /></a>
      <a href="/" className="menu-back-link" aria-label="Till startsidan">Till startsidan</a>
    </header>
    <Booking onPreorder={(summary) => {
      sessionStorage.setItem('night-vibe-preorder', summary);
      window.location.assign('/?order=in-house');
    }} />
  </main>;
}
