import { useEffect, useState } from "react";
import { categories, SALE_END, type CategoryId } from "../data/products";
import { pad, useCountdown, useOverlay } from "../hooks";
import { Badge, Button, Icon, Logo } from "./ds";

const messages = [
  <><b>Black Week</b> · Hasta 40% de descuento en acabados seleccionados</>,
  <>Envío gratis a obra en Tegucigalpa y San Pedro Sula desde <b>L 5,000</b></>,
  <>Asesoría técnica sin costo: <b>te ayudamos a calcular tu material</b></>,
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  const t = useCountdown(SALE_END);
  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % messages.length), 4500);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="announce" role="region" aria-label="Avisos de la tienda">
      <div className="container announce-inner">
        <div className="announce-rotator">
          <button type="button" aria-label="Aviso anterior" onClick={() => setI((i - 1 + messages.length) % messages.length)}>
            <Icon name="chevronLeft" size={16} />
          </button>
          <p key={i} aria-live="polite">{messages[i]}</p>
          <button type="button" aria-label="Aviso siguiente" onClick={() => setI((i + 1) % messages.length)}>
            <Icon name="chevronRight" size={16} />
          </button>
        </div>
        <div className="announce-timer" aria-label="Tiempo restante de la Black Week">
          <Icon name="clock" size={15} />
          {t.done ? (
            <span>La Black Week terminó</span>
          ) : (
            <span>
              Termina en <b>{pad(t.days)}d {pad(t.hours)}h {pad(t.minutes)}m {pad(t.seconds)}s</b>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Header({
  cartCount,
  wishCount,
  query,
  onQuery,
  onCart,
  onCategory,
}: {
  cartCount: number;
  wishCount: number;
  query: string;
  onQuery: (q: string) => void;
  onCart: () => void;
  onCategory: (c: CategoryId | "all") => void;
}) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  useOverlay(menu, () => setMenu(false));
  const go = (c: CategoryId | "all") => {
    onCategory(c);
    setMenu(false);
  };
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="btn btn-icon header-menu" aria-label="Abrir menú" onClick={() => setMenu(true)}>
          <Icon name="menu" />
        </button>
        <a href="#top" className="header-logo" aria-label="Construnova, ir al inicio">
          <Logo />
        </a>
        <nav className="header-nav" aria-label="Principal">
          <a href="#productos" className="nav-sale" onClick={() => go("all")}>
            <span className="badge-dot" />Black Week
          </a>
          {categories.map((c) => (
            <a key={c.id} href="#productos" onClick={() => go(c.id)}>{c.label}</a>
          ))}
          <a href="#volumen">Constructoras</a>
        </nav>
        <label className="input-shell header-search">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Buscar productos" value={query} onChange={(e) => onQuery(e.target.value)} aria-label="Buscar productos" />
        </label>
        <div className="header-actions">
          <button type="button" className="btn btn-ghost btn-icon-only header-search-toggle" aria-label="Buscar" aria-expanded={search} onClick={() => setSearch(!search)}>
            <Icon name="search" />
          </button>
          <a href="#cuenta" className="btn btn-ghost btn-icon-only hide-sm" aria-label="Mi cuenta">
            <Icon name="user" />
          </a>
          <a href="#productos" className="btn btn-ghost btn-icon-only hide-sm" aria-label={`Favoritos, ${wishCount} productos`}>
            <Icon name="heart" />
            {wishCount > 0 && <span className="count-bubble light">{wishCount}</span>}
          </a>
          <button type="button" className="btn btn-primary header-cart" onClick={onCart} aria-label={`Abrir carrito, ${cartCount} productos`}>
            <Icon name="cart" size={18} />
            <span className="hide-sm">Carrito</span>
            <span className="count-bubble">{cartCount}</span>
          </button>
        </div>
      </div>
      {search && (
        <div className="container mobile-search">
          <label className="input-shell">
            <Icon name="search" size={18} />
            <input type="search" autoFocus placeholder="Buscar productos" value={query} onChange={(e) => onQuery(e.target.value)} aria-label="Buscar productos" />
          </label>
        </div>
      )}
      <div className={`overlay ${menu ? "open" : ""}`} onClick={() => setMenu(false)} aria-hidden="true" />
      <aside className={`drawer drawer-left ${menu ? "open" : ""}`} aria-label="Menú" aria-hidden={!menu} inert={!menu}>
        <header className="drawer-head">
          <Logo />
          <button type="button" className="btn btn-icon" aria-label="Cerrar menú" onClick={() => setMenu(false)}>
            <Icon name="close" />
          </button>
        </header>
        <nav className="drawer-nav">
          <a href="#productos" onClick={() => go("all")}>
            <span>Black Week</span>
            <Badge tone="solid">−40%</Badge>
          </a>
          {categories.map((c) => (
            <a key={c.id} href="#productos" onClick={() => go(c.id)}>
              <span>{c.label}</span>
              <Icon name="chevronRight" size={18} />
            </a>
          ))}
          <a href="#volumen" onClick={() => setMenu(false)}>
            <span>Constructoras</span>
            <Icon name="chevronRight" size={18} />
          </a>
          <a href="#faq" onClick={() => setMenu(false)}>
            <span>Preguntas frecuentes</span>
            <Icon name="chevronRight" size={18} />
          </a>
        </nav>
        <div className="drawer-foot">
          <Button variant="secondary" icon="user">Mi cuenta</Button>
          <small>Atención: lunes a sábado, 7:00 a 17:00</small>
        </div>
      </aside>
    </header>
  );
}
