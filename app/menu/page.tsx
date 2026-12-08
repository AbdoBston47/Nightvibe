'use client';

import { useEffect, useState } from 'react';
import { MenuContact } from '../menu-contact';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import {
  addOnLabel,
  categoryLabel,
  ingredientLabel,
  itemDescription,
  itemName,
  menuCategories,
  menuItems,
  spiritsCategory,
  spiritGroups,
  type MenuItem,
  type MenuLanguage,
} from '../menu-data';

const copy = {
  sv: { eyebrow: 'Välj språk', title: 'Vilken meny vill du läsa?', intro: 'Välj språk för att öppna hela Night Vibes meny.', menu: 'Meny', back: 'Till startsidan', change: 'Byt språk', ingredients: 'Ingredienser', close: 'Stäng' },
  en: { eyebrow: 'Choose language', title: 'Which menu would you like?', intro: 'Choose a language to open the complete Night Vibe menu.', menu: 'Menu', back: 'Back to home', change: 'Change language', ingredients: 'Ingredients', close: 'Close' },
};

export default function MenuPage() {
  const [language, setLanguage] = useState<MenuLanguage | null>(null);
  const [takeaway, setTakeaway] = useState(false);
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('lang');
    if (value === 'sv' || value === 'en') setLanguage(value);
  }, []);

  const chooseLanguage = (nextLanguage: MenuLanguage) => {
    setLanguage(nextLanguage);
    window.history.pushState({}, '', `/menu?lang=${nextLanguage}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!language) {
    return (
      <main className="menu-gateway">
        <div className="menu-gateway-glow" />
        <header className="menu-page-header">
          <a href="/" aria-label="Night Vibe startsida"><img src="/night-vibe-logo.png" alt="Night Vibe" /></a>
          <a href="/" className="menu-back-link"><ArrowLeft size={15} /> Startsidan</a>
        </header>
        <section className="menu-gateway-content">
          <span className="overline">Night Vibe · Menu</span>
          <h1>Choose your<br /><em>experience.</em></h1>
          <p>Välj språk för att öppna menyn.<br />Choose a language to view the menu.</p>
          <div className="menu-language-cards">
            <button type="button" onClick={() => chooseLanguage('sv')}>
              <span>01 · Svenska</span><strong>Svensk<br /><em>meny</em></strong><ArrowRight size={20} />
            </button>
            <button type="button" onClick={() => chooseLanguage('en')}>
              <span>02 · English</span><strong>English<br /><em>menu</em></strong><ArrowRight size={20} />
            </button>
          </div>
        </section>
      </main>
    );
  }

  const t = copy[language];
  return (
    <main className="standalone-menu">
      <header className="menu-page-header menu-page-header-solid">
        <a href="/" aria-label="Night Vibe startsida"><img src="/night-vibe-logo.png" alt="Night Vibe" /></a>
        <a href="/" className="menu-back-link"><ArrowLeft size={15} /> {t.back}</a>
      </header>

      <section className="standalone-menu-hero">
        <div className="language-switch" role="group" aria-label={language === 'sv' ? 'Beställningssätt' : 'Order type'}>
          <button type="button" className={!takeaway ? 'active' : ''} aria-pressed={!takeaway} onClick={() => setTakeaway(false)}>{language === 'sv' ? 'På plats' : 'Dine in'}</button>
          <button type="button" className={takeaway ? 'active' : ''} aria-pressed={takeaway} onClick={() => setTakeaway(true)}>Takeaway</button>
        </div>
        <p><MenuContact takeaway={takeaway} language={language} /></p>
        <span className="overline">Night Vibe · {t.menu}</span>
        <h1>{t.menu}<em>.</em></h1>
        <p>{language === 'sv' ? 'Kvällens smaker, skapade för att stanna kvar.' : 'Flavours made for evenings that deserve more.'}</p>
      </section>

      <nav className="standalone-categories" aria-label={t.menu}>
        {[...menuCategories, spiritsCategory].map((category) => (
          <button className={activeCategory === category ? 'active' : ''} type="button" onClick={() => setActiveCategory(category)} key={category}>{categoryLabel(category, language)}</button>
        ))}
      </nav>

      <section className="standalone-products">
        <div className="standalone-heading">
          {activeCategory !== spiritsCategory && <span>{String(menuCategories.indexOf(activeCategory) + 1).padStart(2, '0')}</span>}
          <h2>{categoryLabel(activeCategory, language)}</h2>
        </div>
        {(activeCategory === spiritsCategory ? spiritGroups : [null]).map((group) => {
          const items = menuItems.filter((item) => item.category === activeCategory && (!group || group.ids.includes(item.id)));
          return (
            <section key={group?.sv ?? activeCategory} className={group ? 'spirit-group' : undefined}>
              {group && <h3>{group[language]}</h3>}
              {items.length === 0 && <p>{language === 'sv' ? 'Kommer snart' : 'Coming soon'}</p>}
              <div className="standalone-product-grid">
                {items.map((item) => (
                  <button type="button" className="standalone-product" onClick={() => setSelectedItem(item)} key={item.id}>
                    <div><h3>{itemName(item, language)}</h3><p>{itemDescription(item, language)}</p></div>
                    <strong>{item.price > 0 ? `${item.price} kr` : 'Soon'}</strong><Plus size={18} />
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </section>

      {selectedItem && (
        <div className="standalone-product-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.target === event.currentTarget && setSelectedItem(null)}>
          <article>
            <button className="standalone-modal-close" type="button" onClick={() => setSelectedItem(null)} aria-label={t.close}><X size={18} /></button>
            <span className="overline">{categoryLabel(selectedItem.category, language)}</span>
            <h2>{itemName(selectedItem, language)}</h2>
            <p>{itemDescription(selectedItem, language)}</p>
            <div className="standalone-modal-price"><span>{t.ingredients}</span><strong>{selectedItem.price > 0 ? `${selectedItem.price} kr` : 'Soon'}</strong></div>
            <div className="standalone-ingredients">{selectedItem.ingredients.map((ingredient) => <span key={ingredient}>{ingredientLabel(ingredient, language)}</span>)}</div>
            {selectedItem.choice && <div className="standalone-ingredients">{selectedItem.choice.options.map((option) => <span key={option.name}>{addOnLabel(option.name, language)}</span>)}</div>}
          </article>
        </div>
      )}
    </main>
  );
}
