import { useEffect, useMemo, useState } from "react";
import { categories, money, priceOf, products, type CategoryId, type Product } from "../data/products";
import { useOverlay } from "../hooks";
import { Button, Icon } from "./ds";
import ProductCard from "./ProductCard";

type UseFilter = "Interior" | "Exterior";
type Availability = "stock" | "order";
type Sort = "featured" | "discount" | "price-asc" | "price-desc" | "rating";

interface Filters {
  uses: UseFilter[];
  availability: Availability[];
  minDiscount: number;
  maxPrice: number;
}

const PRICE_CEIL = Math.ceil(Math.max(...products.map(priceOf)) / 100) * 100;
const emptyFilters: Filters = { uses: [], availability: [], minDiscount: 0, maxPrice: PRICE_CEIL };
const PAGE = 12;

const sorters: Record<Sort, [string, (a: Product, b: Product) => number]> = {
  featured: ["Destacados", (a, b) => a.featured - b.featured],
  discount: ["Mayor descuento", (a, b) => b.discount - a.discount || a.featured - b.featured],
  "price-asc": ["Precio: menor a mayor", (a, b) => priceOf(a) - priceOf(b)],
  "price-desc": ["Precio: mayor a menor", (a, b) => priceOf(b) - priceOf(a)],
  rating: ["Mejor calificados", (a, b) => b.rating - a.rating || b.reviews - a.reviews],
};

const matchUse = (p: Product, uses: UseFilter[]) => uses.length === 0 || uses.some((u) => p.use === u || p.use === "Interior y exterior");
const matchAvail = (p: Product, a: Availability[]) => a.length === 0 || a.some((x) => (x === "stock" ? p.stock > 0 : p.stock === 0));

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((x) => x !== value) : [...list, value];
}

function FilterPanel({ filters, setFilters, base, name }: { filters: Filters; setFilters: (f: Filters) => void; base: Product[]; name: string }) {
  const count = (fn: (p: Product) => boolean) => base.filter(fn).length;
  return (
    <div className="filter-panel">
      <details open>
        <summary>Disponibilidad <Icon name="chevron" /></summary>
        <div className="filter-options">
          {([["stock", "En stock"], ["order", "Bajo pedido"]] as const).map(([k, label]) => (
            <label key={k}>
              <input type="checkbox" checked={filters.availability.includes(k)} onChange={() => setFilters({ ...filters, availability: toggle(filters.availability, k) })} />
              <span>{label}</span>
              <small>{count((p) => matchAvail(p, [k]))}</small>
            </label>
          ))}
        </div>
      </details>
      <details open>
        <summary>Uso <Icon name="chevron" /></summary>
        <div className="filter-options">
          {(["Interior", "Exterior"] as const).map((u) => (
            <label key={u}>
              <input type="checkbox" checked={filters.uses.includes(u)} onChange={() => setFilters({ ...filters, uses: toggle(filters.uses, u) })} />
              <span>{u}</span>
              <small>{count((p) => matchUse(p, [u]))}</small>
            </label>
          ))}
        </div>
      </details>
      <details open>
        <summary>Descuento <Icon name="chevron" /></summary>
        <div className="filter-options">
          {[0, 0.3, 0.35, 0.4].map((d) => (
            <label key={d}>
              <input type="radio" name={`${name}-discount`} checked={filters.minDiscount === d} onChange={() => setFilters({ ...filters, minDiscount: d })} />
              <span>{d === 0 ? "Todos" : `${Math.round(d * 100)}% o más`}</span>
              <small>{count((p) => p.discount >= d)}</small>
            </label>
          ))}
        </div>
      </details>
      <details open>
        <summary>Precio <Icon name="chevron" /></summary>
        <div className="range-row">
          <span>
            Hasta <b>{money(filters.maxPrice)}</b>
          </span>
          <input
            type="range"
            min={100}
            max={PRICE_CEIL}
            step={100}
            value={filters.maxPrice}
            aria-label="Precio máximo"
            onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          />
          <span className="range-scale">
            <small>L 100</small>
            <small>{money(PRICE_CEIL)}</small>
          </span>
        </div>
      </details>
    </div>
  );
}

export default function Collection({
  category,
  setCategory,
  query,
  setQuery,
  wish,
  onWish,
  onAdd,
}: {
  category: CategoryId | "all";
  setCategory: (c: CategoryId | "all") => void;
  query: string;
  setQuery: (q: string) => void;
  wish: string[];
  onWish: (id: string) => void;
  onAdd: (p: Product, variant: number) => void;
}) {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<Sort>("featured");
  const [dense, setDense] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  useOverlay(drawer, () => setDrawer(false));

  const inCategory = useMemo(
    () => products.filter((p) => (category === "all" || p.category === category) && (!query || normalize(`${p.name} ${p.spec}`).includes(normalize(query)))),
    [category, query],
  );

  const results = useMemo(
    () =>
      inCategory
        .filter((p) => matchUse(p, filters.uses) && matchAvail(p, filters.availability) && p.discount >= filters.minDiscount && priceOf(p) <= filters.maxPrice)
        .sort(sorters[sort][1]),
    [inCategory, filters, sort],
  );

  useEffect(() => setVisible(PAGE), [category, query, filters, sort]);

  const chips: { label: string; clear: () => void }[] = [
    ...(query ? [{ label: `“${query}”`, clear: () => setQuery("") }] : []),
    ...filters.availability.map((a) => ({ label: a === "stock" ? "En stock" : "Bajo pedido", clear: () => setFilters({ ...filters, availability: toggle(filters.availability, a) }) })),
    ...filters.uses.map((u) => ({ label: u, clear: () => setFilters({ ...filters, uses: toggle(filters.uses, u) }) })),
    ...(filters.minDiscount ? [{ label: `${Math.round(filters.minDiscount * 100)}% o más`, clear: () => setFilters({ ...filters, minDiscount: 0 }) }] : []),
    ...(filters.maxPrice < PRICE_CEIL ? [{ label: `Hasta ${money(filters.maxPrice)}`, clear: () => setFilters({ ...filters, maxPrice: PRICE_CEIL }) }] : []),
  ];
  const clearAll = () => {
    setFilters(emptyFilters);
    setQuery("");
  };
  const shown = results.slice(0, visible);
  const activeCount = chips.length;

  return (
    <section className="container section collection" id="productos" aria-labelledby="collection-title">
      <div className="collection-head">
        <div className="section-heading">
          <span className="eyebrow">02 — Colección</span>
          <h2 id="collection-title">Ofertas Black Week</h2>
          <p>Precios por unidad de venta con ISV incluido. El descuento ya está aplicado en el precio que ves.</p>
        </div>
      </div>

      <div className="cat-tabs" role="tablist" aria-label="Categorías">
        {[{ id: "all" as const, label: "Todo" }, ...categories].map((c) => {
          const n = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
          return (
            <button type="button" role="tab" aria-selected={category === c.id} key={c.id} className={category === c.id ? "active" : ""} onClick={() => setCategory(c.id)}>
              {c.label}
              <small>{n}</small>
            </button>
          );
        })}
      </div>

      <div className="toolbar">
        <Button variant="secondary" icon="filter" className="toolbar-filter" onClick={() => setDrawer(true)}>
          Filtros{activeCount > 0 && <span className="count-bubble">{activeCount}</span>}
        </Button>
        <span className="toolbar-count" aria-live="polite">
          <b>{results.length}</b> {results.length === 1 ? "producto" : "productos"}
        </span>
        <label className="toolbar-sort">
          <span>Ordenar por</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {Object.entries(sorters).map(([k, [label]]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </label>
        <div className="toolbar-density" role="group" aria-label="Tamaño de la cuadrícula">
          <button type="button" aria-label="3 columnas" aria-pressed={!dense} className={!dense ? "active" : ""} onClick={() => setDense(false)}>
            <Icon name="grid3" size={18} />
          </button>
          <button type="button" aria-label="4 columnas" aria-pressed={dense} className={dense ? "active" : ""} onClick={() => setDense(true)}>
            <Icon name="grid4" size={18} />
          </button>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="chips">
          {chips.map((c) => (
            <button type="button" key={c.label} onClick={c.clear} aria-label={`Quitar filtro ${c.label}`}>
              {c.label} <Icon name="close" size={14} />
            </button>
          ))}
          <button type="button" className="chips-clear" onClick={clearAll}>Limpiar todo</button>
        </div>
      )}

      <div className="collection-layout">
        <aside className="filters-side" aria-label="Filtros">
          <FilterPanel name="side" filters={filters} setFilters={setFilters} base={inCategory} />
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="empty">
              <span className="empty-graphic"><Icon name="search" size={30} /></span>
              <h3>No encontramos productos con esos filtros</h3>
              <p>Prueba con otra categoría o quita algunos filtros para ver más ofertas.</p>
              <Button onClick={() => { clearAll(); setCategory("all"); }}>Ver todas las ofertas</Button>
            </div>
          ) : (
            <div className={`product-grid ${dense ? "dense" : ""}`}>
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} wished={wish.includes(p.id)} onWish={() => onWish(p.id)} onAdd={(v) => onAdd(p, v)} />
              ))}
            </div>
          )}

          {results.length > 0 && (
            <div className="load-more">
              <div className="progress">
                <span>
                  <b>Mostrando {shown.length} de {results.length}</b>
                </span>
                <i>
                  <b style={{ width: `${(shown.length / results.length) * 100}%` }} />
                </i>
              </div>
              {shown.length < results.length && (
                <Button variant="secondary" size="lg" onClick={() => setVisible((n) => n + 8)}>
                  Cargar más productos
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={`overlay ${drawer ? "open" : ""}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`drawer drawer-left ${drawer ? "open" : ""}`} aria-label="Filtros" aria-hidden={!drawer} inert={!drawer}>
        <header className="drawer-head">
          <b>Filtros</b>
          <button type="button" className="btn btn-icon" aria-label="Cerrar filtros" onClick={() => setDrawer(false)}>
            <Icon name="close" />
          </button>
        </header>
        <div className="drawer-body">
          <FilterPanel name="drawer" filters={filters} setFilters={setFilters} base={inCategory} />
        </div>
        <footer className="drawer-foot drawer-actions">
          <Button variant="ghost" onClick={clearAll}>Limpiar</Button>
          <Button onClick={() => setDrawer(false)}>Ver {results.length} productos</Button>
        </footer>
      </aside>
    </section>
  );
}
