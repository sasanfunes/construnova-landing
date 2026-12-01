import { useState } from "react";
import { categories, money, priceOf, type Product } from "../data/products";
import { Badge, Icon, Stars } from "./ds";
import ProductVisual from "./ProductVisual";

const tagTone = { "Más vendido": "neutral", Nuevo: "info", "Últimas unidades": "warning" } as const;

export default function ProductCard({
  product,
  wished,
  onWish,
  onAdd,
}: {
  product: Product;
  wished: boolean;
  onWish: () => void;
  onAdd: (variant: number) => void;
}) {
  const [v, setV] = useState(0);
  const [added, setAdded] = useState(false);
  const variant = product.variants[v];
  const price = priceOf(product);
  const save = product.compareAt - price;
  const cat = categories.find((c) => c.id === product.category)!;
  const low = product.stock > 0 && product.stock <= 40;

  const add = () => {
    onAdd(v);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="pcard">
      <div className="pcard-media">
        <ProductVisual product={product} variant={variant} />
        <div className="pcard-badges">
          <Badge tone="solid">−{Math.round(product.discount * 100)}%</Badge>
          {product.tag && <Badge tone={tagTone[product.tag]}>{product.tag}</Badge>}
        </div>
        <button
          type="button"
          className={`pcard-wish ${wished ? "on" : ""}`}
          aria-pressed={wished}
          aria-label={wished ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
          onClick={onWish}
        >
          <Icon name="heart" size={18} filled={wished} />
        </button>
        <button type="button" className="pcard-quick" onClick={add} aria-label={`Agregar ${product.name}, ${variant.name}, al carrito`}>
          <Icon name={added ? "check" : "plus"} size={18} />
          <span>{added ? "Agregado" : "Agregar al carrito"}</span>
        </button>
      </div>
      <div className="pcard-body">
        <span className="pcard-meta">{cat.label} · {product.use}</span>
        <h3>{product.name}</h3>
        <span className="pcard-spec">{product.spec}</span>
        <span className="pcard-rating">
          <Stars rating={product.rating} />
          <span>
            {product.rating.toFixed(1)} <small>({product.reviews})</small>
          </span>
          <span className="sr-only">Calificación {product.rating} de 5, {product.reviews} reseñas</span>
        </span>
        {product.variants.length > 1 && (
          <div className="swatches" role="radiogroup" aria-label="Color">
            {product.variants.map((x, i) => (
              <button
                type="button"
                key={x.name}
                role="radio"
                aria-checked={i === v}
                aria-label={x.name}
                title={x.name}
                className={i === v ? "active" : ""}
                onClick={() => setV(i)}
              >
                <span style={{ background: x.accent ? `linear-gradient(135deg, ${x.hex} 55%, ${x.accent} 56%)` : x.hex }} />
              </button>
            ))}
            <small>{variant.name}</small>
          </div>
        )}
        <div className="pcard-price">
          <b>{money(price)}</b>
          <s aria-label={`Antes ${money(product.compareAt)}`}>{money(product.compareAt)}</s>
          <small>/ {product.unit}</small>
        </div>
        <span className="pcard-save">Ahorras {money(save)}</span>
        <span className={`pcard-stock ${product.stock === 0 ? "order" : low ? "low" : ""}`}>
          <i className="dot" />
          {product.stock === 0 ? product.leadTime : low ? `Quedan ${product.stock} ${product.unit === "m²" ? "m²" : "unidades"}` : "En stock · Entrega en 24–48 h"}
        </span>
      </div>
    </article>
  );
}
