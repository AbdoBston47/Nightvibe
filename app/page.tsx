'use client';

import { useEffect, useState } from 'react';
import { MenuContact } from './menu-contact';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Menu,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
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
  menuText,
  type MenuItem,
  type MenuLanguage,
} from './menu-data';

type CartEntry = {
  quantity: number;
  removed: string[];
  addOns: string[];
  glutenFree: boolean;
  lessCheese: boolean;
  unitPrice: number;
  choice?: string;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [orderType, setOrderType] = useState<'På plats' | 'Takeaway'>('Takeaway');
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState('');
  const [glutenFree, setGlutenFree] = useState(false);
  const [lessCheese, setLessCheese] = useState(false);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [bookingSummary, setBookingSummary] = useState('');
  useEffect(() => {
    if (window.location.hash === '#boka') {
      window.location.replace('/boka');
      return;
    }
    const order = new URLSearchParams(window.location.search).get('order');
    if (order === 'choose') {
      setOrderOpen(true);
      window.history.replaceState(window.history.state, '', '/');
      return;
    }
    if (order !== 'in-house') return;
    const summary = sessionStorage.getItem('night-vibe-preorder');
    sessionStorage.removeItem('night-vibe-preorder');
    window.history.replaceState(window.history.state, '', '/');
    if (!summary) return;
    setBookingSummary(summary);
    setOrderType('På plats');
    setShopOpen(true);
  }, []);
  const [menuLanguage, setMenuLanguage] = useState<MenuLanguage>('sv');
  const t = menuText[menuLanguage];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOrderOpen(false);
        setSelectedItem(null);
        if (!selectedItem) setShopOpen(false);
      }
    };
    document.body.style.overflow = orderOpen || shopOpen ? 'hidden' : '';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [orderOpen, shopOpen, selectedItem]);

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
  const cartCount = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0);
  const cartItems = menuItems.filter((item) => cart[item.id]);
  const cartTotal = cartItems.reduce((sum, item) => sum + cart[item.id].unitPrice * cart[item.id].quantity, 0);
  const startOrder = (type: 'På plats' | 'Takeaway') => {
    setBookingSummary('');
    if (type === 'Takeaway' && activeCategory === spiritsCategory) {
      setActiveCategory(menuCategories[0]);
    }
    setOrderType(type);
    setOrderOpen(false);
    setShopOpen(true);
    setCheckoutOpen(false);
  };
  const openProduct = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedQuantity(1);
    setRemovedIngredients([]);
    setSelectedAddOns([]);
    setSelectedChoice(item.choice?.options[0]?.name || '');
    setGlutenFree(false);
    setLessCheese(false);
  };
  const selectedExtras = selectedItem?.addOns?.filter((option) => selectedAddOns.includes(option.name)).reduce((sum, option) => sum + option.price, 0) || 0;
  const selectedChoicePrice = selectedItem?.choice?.options.find((option) => option.name === selectedChoice)?.price || 0;
  const selectedUnitPrice = (selectedItem?.price || 0) + selectedExtras + selectedChoicePrice + (glutenFree ? selectedItem?.glutenFree || 0 : 0);
  const addToCart = (item: MenuItem, quantity = 1) => {
    setCart((current) => ({ ...current, [item.id]: {
      quantity: (current[item.id]?.quantity || 0) + quantity,
      removed: removedIngredients,
      addOns: selectedAddOns,
      glutenFree,
      lessCheese,
      unitPrice: selectedUnitPrice,
      choice: selectedChoice || undefined,
    } }));
    setSelectedItem(null);
    setSelectedQuantity(1);
  };
  const changeCartQuantity = (id: string, delta: number) => {
    setCart((current) => {
      const nextQuantity = (current[id]?.quantity || 0) + delta;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: { ...current[id], quantity: nextQuantity } };
    });
  };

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
          <a href="/menu" onClick={closeMenu}>
            Meny
          </a>
          <a href="/boka" onClick={closeMenu}>Boka bord</a>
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
          <a className="underlined" href="/menu">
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
          <span className="overline">Sport Bar</span>
          <h2>
            One more
            <br />
            <em>round.</em>
          </h2>
          <p>
            Se matchen på storbild hos Night Vibe och njut av god mat och
            cocktails.
          </p>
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
              <p>Alla dagar — 11:00–00:00</p>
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
              <button type="button" onClick={() => startOrder('På plats')}>
                <small>01</small><ArrowUpRight size={14} />
                <strong>Beställ på plats</strong>
                <span>Beställ till bordet när du är hos Night Vibe</span>
              </button>
              <button type="button" onClick={() => startOrder('Takeaway')}>
                <small>02</small><ArrowUpRight size={14} />
                <strong>Beställ takeaway</strong>
                <span>Beställ nu och hämta hos oss i Sköndal</span>
              </button>
            </div>
            <div className="order-address">Bogårdsvägen 29 · 128 62 Sköndal · 08–888 399 · info@nightvibe.se</div>
          </div>
        </div>
      )}

      {shopOpen && (
        <div className="order-shop" role="dialog" aria-modal="true" aria-label="Beställa online">
          <header className="shop-header">
            <button className="shop-brand" type="button" onClick={() => setShopOpen(false)} aria-label="Stäng beställningen">
              <img src="/night-vibe-logo.png" alt="Night Vibe" />
            </button>
            <button className="order-type-switch" type="button" onClick={() => { setShopOpen(false); setOrderOpen(true); }}>
              <small>{bookingSummary ? 'Förbeställning · Testläge' : orderType}</small><span>{bookingSummary || (orderType === 'Takeaway' ? '08–888 399' : 'Bogårdsvägen 29')}</span>
            </button>
            <div className="shop-actions">
              <div className="language-switch shop-language" aria-label={t.language}>
                <button className={menuLanguage === 'sv' ? 'active' : ''} type="button" onClick={() => setMenuLanguage('sv')}>SV</button>
                <button className={menuLanguage === 'en' ? 'active' : ''} type="button" onClick={() => setMenuLanguage('en')}>EN</button>
              </div>
              <button className="shop-close" type="button" onClick={() => setShopOpen(false)}>Stäng <X size={16} /></button>
            </div>
          </header>

          <nav className="shop-categories" aria-label="Beställningskategorier">
            {(orderType === 'På plats' ? [...menuCategories, spiritsCategory] : menuCategories).map((category) => (
              <button className={activeCategory === category ? 'active' : ''} type="button" onClick={() => setActiveCategory(category)} key={category}>{categoryLabel(category, menuLanguage)}</button>
            ))}
          </nav>

          <div className="shop-layout">
            <section className="shop-products">
              <div className="shop-heading">
                <span className="overline">Night Vibe · {t.menu}</span>
                <h2>{categoryLabel(activeCategory, menuLanguage)}</h2>
                <p>{menuLanguage === 'sv' ? 'Frågor om allergener eller ingredienser?' : 'Questions about allergens or ingredients?'} <MenuContact takeaway={orderType === 'Takeaway'} language={menuLanguage} /></p>
              </div>
              {(activeCategory === spiritsCategory ? spiritGroups : [null]).map((group) => {
                const items = menuItems.filter((item) => item.category === activeCategory && (!group || group.ids.includes(item.id)));
                return (
                  <section key={group?.sv ?? activeCategory} className={group ? 'spirit-group' : undefined}>
                    {group && <h3>{group[menuLanguage]}</h3>}
                    {items.length === 0 && <p>{menuLanguage === 'sv' ? 'Kommer snart' : 'Coming soon'}</p>}
                    <div className="product-grid">
                      {items.map((item) => (
                        <button type="button" className="product-card" onClick={() => openProduct(item)} key={item.id}>
                          <span className="product-number">{categoryLabel(item.category, menuLanguage)}</span>
                          <h3>{itemName(item, menuLanguage)}</h3>
                          <p>{itemDescription(item, menuLanguage)}</p>
                          <strong>{item.price > 0 ? `${item.price} kr` : 'Soon'}</strong>
                          <Plus size={18} />
                        </button>
                      ))}
                    </div>
                  </section>
                );
              })}
            </section>

            <aside className="cart-panel" aria-label="Varukorg">
              <div className="cart-title"><span>Din beställning</span><ShoppingBag size={18} /><b>{cartCount}</b></div>
              {cartItems.length === 0 ? (
                <div className="cart-empty"><ShoppingBag size={25} /><p>Din varukorg är tom.</p><span>Välj något från menyn för att börja.</span></div>
              ) : (
                <div className="cart-lines">
                  {cartItems.map((item) => (
                    <div className="cart-line" key={item.id}>
                      <div><strong>{itemName(item, menuLanguage)}</strong><small>{cart[item.id].unitPrice} kr</small></div>
                      {(cart[item.id].removed.length > 0 || cart[item.id].addOns.length > 0 || cart[item.id].glutenFree || cart[item.id].lessCheese) && (
                        <p className="cart-options">
                          {cart[item.id].glutenFree && `${t.glutenFree} · `}
                          {cart[item.id].lessCheese && `${menuLanguage === 'en' ? 'Less cheese' : 'Mindre ost'} · `}
                          {cart[item.id].removed.length > 0 && `${menuLanguage === 'en' ? 'Without' : 'Utan'}: ${cart[item.id].removed.map((ingredient) => ingredientLabel(ingredient, menuLanguage)).join(', ')} · `}
                          {cart[item.id].addOns.length > 0 && `Extra: ${cart[item.id].addOns.map((name) => addOnLabel(name, menuLanguage)).join(', ')}`}
                          {cart[item.id].choice && `${cart[item.id].addOns.length > 0 ? ' · ' : ''}${addOnLabel(cart[item.id].choice, menuLanguage)}`}
                        </p>
                      )}
                      <div className="quantity-control">
                        <button type="button" onClick={() => changeCartQuantity(item.id, -1)} aria-label={`Minska ${item.name}`}><Minus size={13} /></button>
                        <span>{cart[item.id].quantity}</span>
                        <button type="button" onClick={() => changeCartQuantity(item.id, 1)} aria-label={`Öka ${item.name}`}><Plus size={13} /></button>
                      </div>
                      <button className="remove-item" type="button" onClick={() => setCart((current) => { const next = { ...current }; delete next[item.id]; return next; })} aria-label={`Ta bort ${item.name}`}><Trash2 size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
              <div className="cart-summary"><span>Totalt</span><strong>{cartTotal} kr</strong></div>
              <button className="checkout-button" type="button" disabled={!cartCount} onClick={() => setCheckoutOpen(true)}>Fortsätt till kassan <ArrowRight size={16} /></button>
            </aside>
          </div>

          {checkoutOpen && (
            <div className="checkout-layer">
              <div className="checkout-dialog">
                <button className="order-close" type="button" onClick={() => setCheckoutOpen(false)}>Tillbaka <X size={13} /></button>
                <span className="overline">{orderType}</span>
                <h2>Kassan</h2>
                <p>Beställningssystemet är förberett. När Night Vibes riktiga meny och betalningsleverantör är anslutna fortsätter kunden här till kontaktuppgifter och betalning.</p>
                <div className="checkout-total"><span>Totalt</span><strong>{cartTotal} kr</strong></div>
                <button type="button" disabled>Betalning öppnar snart</button>
              </div>
            </div>
          )}
        </div>
      )}

      {selectedItem && (
        <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title" onMouseDown={(event) => event.target === event.currentTarget && setSelectedItem(null)}>
          <div className="product-dialog">
            <button className="order-close" type="button" onClick={() => setSelectedItem(null)}>Stäng <X size={13} /></button>
            <span className="overline">{categoryLabel(selectedItem.category, menuLanguage)}</span>
            <h2 id="product-title">{itemName(selectedItem, menuLanguage)}</h2>
            <p>{itemDescription(selectedItem, menuLanguage)}</p>
            {selectedItem.glutenFree && (
              <label className="modifier-option featured">
                <input type="checkbox" checked={glutenFree} onChange={(event) => setGlutenFree(event.target.checked)} />
                <span><strong>{t.glutenFree}</strong><small>+{selectedItem.glutenFree} kr</small></span>
              </label>
            )}
            {selectedItem.lessCheese && (
              <label className="modifier-option featured">
                <input type="checkbox" checked={lessCheese} onChange={(event) => setLessCheese(event.target.checked)} />
                <span><strong>{t.lessCheese}</strong><small>0 kr</small></span>
              </label>
            )}
            {selectedItem.ingredients.length > 0 && (
              <div className="modifier-group">
                <div className="modifier-heading"><span>{t.ingredients}</span><small>{t.remove}</small></div>
                <div className="modifier-grid">
                  {selectedItem.ingredients.map((ingredient) => (
                    <label className="modifier-option" key={ingredient}>
                      <input type="checkbox" checked={!removedIngredients.includes(ingredient)} onChange={(event) => setRemovedIngredients((current) => event.target.checked ? current.filter((name) => name !== ingredient) : [...current, ingredient])} />
                      <span><strong>{ingredientLabel(ingredient, menuLanguage)}</strong></span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            {selectedItem.choice && (
              <div className="modifier-group">
                <div className="modifier-heading"><span>{menuLanguage === 'en' ? (selectedItem.category === spiritsCategory ? 'Choose size' : 'Choose preparation') : selectedItem.choice.label}</span><small>{menuLanguage === 'en' ? 'Choose one option' : 'Välj ett alternativ'}</small></div>
                <div className="modifier-grid">
                  {selectedItem.choice.options.map((option) => (
                    <label className="modifier-option" key={option.name}>
                      <input type="radio" name={`choice-${selectedItem.id}`} checked={selectedChoice === option.name} onChange={() => setSelectedChoice(option.name)} />
                      <span><strong>{addOnLabel(option.name, menuLanguage)}</strong>{selectedItem.price > 0 && <small>{option.price > 0 ? `+${option.price} kr` : '0 kr'}</small>}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            {selectedItem.addOns && selectedItem.addOns.length > 0 && (
              <div className="modifier-group">
                <div className="modifier-heading"><span>{t.extras}</span><small>{t.chooseExtra}</small></div>
                <div className="modifier-grid">
                  {selectedItem.addOns.map((option) => (
                    <label className="modifier-option" key={option.name}>
                      <input type="checkbox" checked={selectedAddOns.includes(option.name)} onChange={(event) => setSelectedAddOns((current) => event.target.checked ? [...current, option.name] : current.filter((name) => name !== option.name))} />
                      <span><strong>{addOnLabel(option.name, menuLanguage)}</strong><small>+{option.price} kr</small></span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="product-meta"><span>{t.allergens}</span><strong><MenuContact takeaway={orderType === 'Takeaway'} language={menuLanguage} /></strong></div>
            <div className="product-add-row">
              <div className="quantity-control large">
                <button type="button" onClick={() => setSelectedQuantity((quantity) => Math.max(1, quantity - 1))}><Minus size={15} /></button>
                <span>{selectedQuantity}</span>
                <button type="button" onClick={() => setSelectedQuantity((quantity) => quantity + 1)}><Plus size={15} /></button>
              </div>
              <button className="add-cart-button" type="button" disabled={selectedItem.price === 0} onClick={() => addToCart(selectedItem, selectedQuantity)}>{selectedItem.price > 0 ? `${t.addCart} · ${selectedUnitPrice * selectedQuantity} kr` : 'Soon'}</button>
            </div>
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
