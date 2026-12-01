import { categories, products, SALE_END, type CategoryId } from "../data/products";
import { pad, useCountdown } from "../hooks";
import { Button, Icon } from "./ds";
import ProductVisual, { MaterialBoard } from "./ProductVisual";

export function Hero({ onShop }: { onShop: () => void }) {
  const t = useCountdown(SALE_END);
  const maxDiscount = Math.round(Math.max(...products.map((p) => p.discount)) * 100);
  const units = [
    [t.days, "Días"],
    [t.hours, "Horas"],
    [t.minutes, "Min"],
    [t.seconds, "Seg"],
  ] as const;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="badge-dot" />Black Week 2026 · Hasta el 7 de diciembre
          </span>
          <h1 id="hero-title">
            Acabados que duran.
            <br />
            <span>Precios que no.</span>
          </h1>
          <p>
            Hasta {maxDiscount}% de descuento en WPC, porcelánicos, morteros y pinturas. Precios válidos hasta el
            cierre de la campaña o hasta agotar existencias.
          </p>
          <div className="countdown" role="timer" aria-label="Tiempo restante de la oferta">
            {t.done ? (
              <span className="countdown-done">La campaña ha finalizado</span>
            ) : (
              units.map(([v, l]) => (
                <span key={l}>
                  <b>{pad(v)}</b>
                  <small>{l}</small>
                </span>
              ))
            )}
          </div>
          <div className="hero-actions">
            <Button variant="inverse" size="lg" iconRight="arrow" onClick={onShop}>Ver ofertas</Button>
            <a className="btn btn-outline-light btn-lg" href="#volumen">Cotizar por volumen</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-art-tag">CN / BW26</span>
          <MaterialBoard />
          <div className="hero-chip">
            HASTA
            <br />
            <b>−{maxDiscount}%</b>
          </div>
          <small className="hero-art-note">Tablero de materiales<br />4 categorías · 24 productos</small>
        </div>
      </div>
      <div className="container hero-facts">
        {[
          ["truck", "Entrega a obra", "Gratis desde L 5,000"],
          ["calculator", "Cálculo de materiales", "Asesoría técnica sin costo"],
          ["card", "Hasta 12 cuotas", "Con tarjetas participantes"],
          ["shield", "Garantía de fábrica", "Productos certificados"],
        ].map(([icon, title, body]) => (
          <div key={title}>
            <Icon name={icon as "truck"} />
            <span>
              <b>{title}</b>
              <small>{body}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CategoryTiles({ onPick }: { onPick: (c: CategoryId) => void }) {
  return (
    <section className="container section" aria-labelledby="cat-title">
      <div className="section-heading">
        <span className="eyebrow">01 — Compra por categoría</span>
        <h2 id="cat-title">Todo para tu obra, con descuento.</h2>
      </div>
      <div className="cat-grid">
        {categories.map((c, i) => {
          const items = products.filter((p) => p.category === c.id);
          const hero = items[0];
          const max = Math.round(Math.max(...items.map((p) => p.discount)) * 100);
          return (
            <button type="button" className="cat-tile" key={c.id} onClick={() => onPick(c.id)}>
              <span className="cat-visual">
                <ProductVisual product={hero} variant={hero.variants[0]} />
                <span className="badge badge-solid cat-off">Hasta −{max}%</span>
              </span>
              <span className="cat-body">
                <small>0{i + 1} · {items.length} productos</small>
                <b>{c.label}</b>
                <span>{c.description}</span>
              </span>
              <span className="cat-arrow"><Icon name="arrow" size={18} /></span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
