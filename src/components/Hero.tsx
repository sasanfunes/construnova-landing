import { categories, products, type CategoryId } from "../data/products";
import { Button, Icon } from "./ds";
import ProductVisual, { MaterialBoard } from "./ProductVisual";

export function Hero({ onShop }: { onShop: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="badge-dot" />Catálogo de acabados 2026
          </span>
          <h1 id="hero-title">
            Acabados que duran.
            <br />
            <span>Todo para tu obra.</span>
          </h1>
          <p>
            WPC, porcelánicos, morteros y pinturas con entrega a obra y asesoría técnica para calcular exactamente el
            material que necesitas.
          </p>
          <div className="hero-stats">
            {[
              [String(products.length), "Productos"],
              [String(categories.length), "Categorías"],
              ["24–48 h", "Entrega a obra"],
            ].map(([v, l]) => (
              <span key={l}>
                <b>{v}</b>
                <small>{l}</small>
              </span>
            ))}
          </div>
          <div className="hero-actions">
            <Button variant="inverse" size="lg" iconRight="arrow" onClick={onShop}>Ver productos</Button>
            <a className="btn btn-outline-light btn-lg" href="#volumen">Cotizar proyecto</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-art-tag">CN / 2026</span>
          <MaterialBoard />
          <div className="hero-chip">
            CATÁLOGO
            <br />
            <b>2026</b>
          </div>
          <small className="hero-art-note">Tablero de materiales<br />{categories.length} categorías · {products.length} productos</small>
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
        <h2 id="cat-title">Un acabado para cada superficie.</h2>
      </div>
      <div className="cat-grid">
        {categories.map((c, i) => {
          const items = products.filter((p) => p.category === c.id);
          const hero = items[0];
          return (
            <button type="button" className="cat-tile" key={c.id} onClick={() => onPick(c.id)}>
              <span className="cat-visual">
                <ProductVisual product={hero} variant={hero.variants[0]} />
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
