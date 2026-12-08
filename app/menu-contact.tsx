import type { MenuLanguage } from './menu-data';

export function MenuContact({ takeaway, language }: { takeaway: boolean; language: MenuLanguage }) {
  if (!takeaway) return language === 'sv' ? 'Fråga personalen' : 'Ask our staff';

  return <a href="tel:+468888399">08–888 399</a>;
}
