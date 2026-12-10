'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CalendarDays, Clock3, UsersRound, PencilRuler } from 'lucide-react';
import styles from './booking.module.css';

type Place = { id: string; label: string; seats: number; x: number; y: number; angle?: number; kind?: string; doorLength?: number; scale?: number };
type Booking = { table: string; date: string; time: string; guests: number; items: string[] };
const layoutKey = 'night-vibe-booking-demo-layout';
const bookingKey = 'night-vibe-booking-demo-reservations';
const sample: Place[] = [
  { id: '1', label: 'Bord 1', seats: 2, x: 25, y: 30 },
  { id: '2', label: 'Bord 2', seats: 4, x: 65, y: 30 },
  { id: '3', label: 'Bar', seats: 0, x: 75, y: 75 },
  { id: '4', label: 'Ingång', seats: 0, x: 20, y: 80 },
];
const times = Array.from({ length: 12 }, (_, i) => `${11 + i}:00`);

export default function BookingPage({ onPreorder }: { onPreorder: (summary: string) => void }) {
  const floor = useRef<HTMLDivElement>(null);
  const [floorSize, setFloorSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const element = floor.current;
    if (!element) return;
    const measure = () => setFloorSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const choiceDialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ pointer: number; dx: number; dy: number } | null>(null);
  const [layout, setLayout] = useState(sample);
  const [layoutLoaded, setLayoutLoaded] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [edit, setEdit] = useState(false);
  const [selected, setSelected] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(new Date());
  useEffect(() => {
    try {
      setLayout(JSON.parse(localStorage.getItem(layoutKey) ?? 'null') ?? sample);
      setLayoutLoaded(true);
      setBookings(JSON.parse(localStorage.getItem(bookingKey) ?? '[]'));
    } catch { setMessage('Kunde inte läsa sparade uppgifter.'); }
  }, []);

  useEffect(() => {
    if (!layoutLoaded) return;
    try {
      localStorage.setItem(layoutKey, JSON.stringify(layout));
    } catch {
      setMessage('Ritningen kunde inte sparas i den här webbläsaren.');
    }
  }, [layout, layoutLoaded]);

  const available = (place: Place) => place.seats >= guests && !bookings.some(
    (booking) => booking.table === place.id && booking.date === date &&
      Math.abs(parseInt(booking.time) - parseInt(time)) < 2,
  );
  const table = layout.find((place) => place.id === selected);
  useEffect(() => {
    const dialog = choiceDialog.current;
    if (!edit && selected && dialog && !dialog.open) dialog.showModal();
  }, [edit, selected]);
  const ready = Boolean(date && date >= today && table && available(table));
  const changePlace = (changes: Partial<Place>) =>
    setLayout((current) => current.map((p) => p.id === selected ? { ...p, ...changes } : p));

  return (
    <section id="boka" aria-labelledby="booking-title" className={styles.page}>
      <span className="overline">Night Vibe</span>
      <h2 id="booking-title">Boka <em>bord.</em></h2>
      <p>{edit ? 'Ändringar sparas automatiskt i den här webbläsaren.' : 'För en bekräftad bordsbokning, ring restaurangen på '}
        {!edit && <a href="tel:+468888399">08–888 399</a>}
      </p>
      <button type="button" onClick={() => { setEdit(!edit); setSelected(''); setMessage(''); }}>
        <PencilRuler size={16} aria-hidden="true" />
        {edit ? 'Till bokningen' : 'Redigera ritning'}
      </button>
      {!edit && <div className={styles.controls}>
        <label><span><CalendarDays size={17} aria-hidden="true" /> Datum</span><input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label><span><Clock3 size={17} aria-hidden="true" /> Tid</span><select value={time} onChange={(e) => setTime(e.target.value)}>{times.map((slot) => <option key={slot}>{slot}</option>)}</select></label>
        <label><span><UsersRound size={17} aria-hidden="true" /> Antal gäster</span><input type="number" min={1} max={30} value={guests} onChange={(e) => setGuests(e.target.valueAsNumber || 1)} /></label>
      </div>}
      <div ref={floor} className={styles.floor} aria-label="Bordsritning">
        {layout.map((place) => {
          const kind = place.kind ?? place.label;
          const isDoor = kind === 'Skjutdörr';
          const wallFixture = kind === 'TV' || isDoor;
          const edge = wallFixture ? 0 : 4;
          const radians = (place.angle ?? 0) * Math.PI / 180;
          const cos = Math.abs(Math.cos(radians)) / 2;
          const sin = Math.abs(Math.sin(radians)) / 2;
          const doorLimit = floorSize.width && floorSize.height ? Math.max(0, Math.min(
            (floorSize.width - sin * 40) / Math.max(cos * 2, .00001),
            (floorSize.height - cos * 40) / Math.max(sin * 2, .00001),
          )) : 116;
          const position: CSSProperties & { '--door-length'?: string; '--furniture-scale': number } = {
            '--furniture-scale': isDoor ? 1 : place.scale ?? 1,
            '--door-length': isDoor ? `${Math.min(place.doorLength || doorLimit, doorLimit, place.doorLength == null ? 116 : Infinity)}px` : undefined,
            left: `clamp(calc(${cos} * var(--object-width) + ${sin} * var(--object-height) + ${edge}px), ${place.x}%, calc(100% - ${cos} * var(--object-width) - ${sin} * var(--object-height) - ${edge}px))`,
            top: `clamp(calc(${sin} * var(--object-width) + ${cos} * var(--object-height) + ${edge}px), ${place.y}%, calc(100% - ${sin} * var(--object-width) - ${cos} * var(--object-height) - ${edge}px))`,
            rotate: `${place.angle ?? 0}deg`,
          };
          const angle = (((place.angle ?? 0) % 360) + 360) % 360;
          const labelAngle = angle > 45 && angle < 135 ? 90
            : angle > 225 && angle < 315 ? -90 : 0;
          const label = <span className={styles.furnitureLabel}
            style={{ rotate: `${labelAngle - angle}deg` }}>
            {place.label}{place.seats > 0 && <small>{place.seats} platser</small>}
          </span>;
          const furniture = place.seats ? styles.table
            : isDoor ? `${styles.slidingDoor} ${styles.thinDoor}`
            : wallFixture ? styles.slidingDoor
            : kind.toLowerCase() === 'bar' ? styles.bar : styles.fixture;
          if (!edit && !place.seats) return <span key={place.id} className={furniture} style={position}>{label}</span>;
          return <button key={place.id} type="button" className={furniture} style={position} aria-pressed={selected === place.id}
            disabled={!edit && !available(place)} onClick={() => setSelected(place.id)}
            data-editable={edit || undefined}
            onPointerDown={(event) => {
              const rect = floor.current?.getBoundingClientRect();
              if (!edit || !rect || drag.current || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              setSelected(place.id);
              const furnitureRect = event.currentTarget.getBoundingClientRect();
              drag.current = { pointer: event.pointerId, dx: event.clientX - furnitureRect.left - furnitureRect.width / 2, dy: event.clientY - furnitureRect.top - furnitureRect.height / 2 };
            }}
            onPointerMove={(event) => {
              const rect = floor.current?.getBoundingClientRect();
              const point = drag.current;
              if (!rect || point?.pointer !== event.pointerId) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const snap = (center: number, halfSize: number, size: number) => {
                const threshold = Math.min(12, Math.max(0, (size - halfSize * 2) / 4));
                if (center <= halfSize + threshold) return 0;
                if (center >= size - halfSize - threshold) return 100;
                return center / size * 100;
              };
              const x = snap(event.clientX - rect.left - point.dx, bounds.width / 2, rect.width);
              const y = snap(event.clientY - rect.top - point.dy, bounds.height / 2, rect.height);
              setLayout((current) => current.map((p) => p.id === place.id ? { ...p, x, y } : p));
            }}
            onLostPointerCapture={(event) => { if (drag.current?.pointer === event.pointerId) drag.current = null; }}>
            {label}
          </button>;
        })}
      </div>
      {edit ? <div className={styles.controls}>
        {['Bord', 'Bar', 'Ingång', 'Trappa', 'Stege', 'TV', 'Skjutdörr', 'Övrigt'].map((label) => <button key={label} type="button" onClick={() => {
          const id = crypto.randomUUID();
          setLayout([...layout, { id, label, kind: label, seats: label === 'Bord' ? 4 : 0, x: 50, y: 50 }]);
          setSelected(id);
        }}>Lägg till {label === 'TV' ? label : label.toLowerCase()}</button>)}
        {table && <>
          <label>Namn<input value={table.label} maxLength={24} onChange={(e) => changePlace({ label: e.target.value })} /></label>
          {(table.kind ?? table.label) === 'Skjutdörr' ? (
            <label>Dörrens längd · {table.doorLength === 0 ? 'Hela väggen' : table.doorLength ?? 116}
              <input type="range" min={72} max={1000} value={table.doorLength === 0 ? 1000 : table.doorLength ?? 116}
                onChange={(e) => changePlace({ doorLength: e.target.valueAsNumber })} />
              <button type="button" onClick={() => changePlace({ doorLength: 0 })}>Hela väggen</button>
            </label>
          ) : <label>Platser<input type="number" min={0} max={30} value={table.seats} onChange={(e) => changePlace({ seats: Math.min(30, Math.max(0, e.target.valueAsNumber || 0)) })} /></label>}
          <button type="button" onClick={() => changePlace({ angle: ((table.angle ?? 0) + 345) % 360 })}>Vrid vänster</button>
          {(table.kind ?? table.label) !== 'Skjutdörr' && (
            <label>Storlek
              <select value={table.scale ?? 1} onChange={(e) => changePlace({ scale: Number(e.target.value) })}>
                <option value={0.75}>Liten</option>
                <option value={1}>Mellan</option>
                <option value={1.25}>Stor</option>
              </select>
            </label>
          )}
          <button type="button" onClick={() => changePlace({ angle: ((table.angle ?? 0) + 15) % 360 })}>Vrid höger</button>
          {(table.kind ?? table.label) === 'Skjutdörr' && (
            <div className={styles.controls} role="group" aria-label="Placera skjutdörr vid vägg">
              <button type="button" onClick={() => changePlace({ y: 0, angle: 0 })}>Övre kanten</button>
              <button type="button" onClick={() => changePlace({ y: 100, angle: 0 })}>Nedre kanten</button>
              <button type="button" onClick={() => changePlace({ x: 0, angle: 90 })}>Vänster kant</button>
              <button type="button" onClick={() => changePlace({ x: 100, angle: 90 })}>Höger kant</button>
            </div>
          )}
          <button type="button" onClick={() => { setLayout(layout.filter((p) => p.id !== selected)); setSelected(''); }}>Ta bort markerat</button>
        </>}
      </div> : <dialog ref={choiceDialog} className={styles.choice} aria-labelledby="booking-choice-title"
        onClose={() => setSelected('')}>
      <button type="button" className="order-close" onClick={() => choiceDialog.current?.close()}>Stäng ×</button>
      <span className="overline">Night Vibe</span>
      <h2 id="booking-choice-title">Hur vill du <em>boka?</em></h2>
      <p>{table?.label} · {time} · {guests} gäster</p>
      <form className={styles.choiceForm} onSubmit={(e) => {
        e.preventDefault();
        if (!date || date < today || !table || !available(table)) return;
        const next = [...bookings, { table: table.id, date, time, guests, items: [] }];
        localStorage.setItem(bookingKey, JSON.stringify(next));
        setBookings(next);
        choiceDialog.current?.close();
        setMessage(`Bordsval sparat i den här webbläsaren: ${table.label} den ${date} kl. ${time}. Ring restaurangen för att bekräfta.`);
      }}>
        <label>Datum <input type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} /></label>
        {date && !ready && <p role="status">Bordet är inte ledigt för den valda tiden. Stäng och välj ett annat bord eller en annan tid.</p>}
        <div className="order-options">
          <button type="submit" disabled={!ready}>
            <strong>Spara bordsval</strong><span>Ring restaurangen för att bekräfta bokningen.</span>
          </button>
          <button type="button" disabled={!ready} onClick={() => {
            if (!table || !ready) return;
            choiceDialog.current?.close();
            onPreorder(`${table.label} · ${date} kl. ${time} · ${guests} gäster`);
          }}>
            <strong>Förbeställ mat</strong><span>Öppna Beställa online för På plats.</span>
          </button>
        </div>
      </form></dialog>}
      <p role="status">{message}</p>
    </section>
  );
}
