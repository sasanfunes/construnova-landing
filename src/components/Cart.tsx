import { FREE_SHIPPING_FROM, money, priceOf, products, type Product } from "../data/products";
import { useOverlay } from "../hooks";
import { Button, Icon } from "./ds";
import ProductVisual from "./ProductVisual";

export interface CartItem {
  id: string;
  variant: number;
  qty: number;
}

export const cartKey = (i: CartItem) => `${i.id}:${i.variant}`;

export function cartTotals(items: CartItem[]) {
  let subtotal = 0;
  let before = 0;
  let count = 0;
  for (const it of items) {
    const p = products.find((x) => x.id === it.id);
    if (!p) continue;
    subtotal += priceOf(p) * it.qty;
    before += p.compareAt * it.qty;
    count += it.qty;
  }
  return { subtotal, savings: before - subtotal, count };
}

export function CartDrawer({
  open,
  onClose,
  items,
  setQty,
  remove,
}: {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
}) {
  useOverlay(open, onClose);
  const { subtotal, savings, count } = cartTotals(items);
  const missing = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);
  const lines = items
    .map((it) => ({ it, p: products.find((x) => x.id === it.id) }))
    .filter((x): x is { it: CartItem; p: Product } => !!x.p);

  return (
    <>
      <div className={`overlay ${open ? "open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`drawer drawer-right cart ${open ? "open" : ""}`} aria-label="Carrito de compras" aria-hidden={!open} inert={!open}>
        <header className="drawer-head">
          <b>
            Tu carrito <small>({count})</small>
          </b>
          <button type="button" className="btn btn-icon" aria-label="Cerrar carrito" onClick={onClose}>
            <Icon name="close" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-body empty">
            <span className="empty-graphic"><Icon name="cart" size={30} /></span>
            <h3>Tu carrito está vacío</h3>
            <p>Agrega productos de la Black Week antes de que se agoten.</p>
            <Button onClick={onClose}>Ver ofertas</Button>
          </div>
        ) : (
          <>
            <div className="ship-progress">
              <span>
                <Icon name="truck" size={18} />
                {missing > 0 ? (
                  <span>
                    Te faltan <b>{money(missing)}</b> para el envío gratis a obra
                  </span>
                ) : (
                  <span>
                    <b>¡Tienes envío gratis a obra!</b>
                  </span>
                )}
              </span>
              <i>
                <b style={{ width: `${pct}%` }} />
              </i>
            </div>
            <ul className="drawer-body cart-lines">
              {lines.map(({ it, p }) => {
                const key = cartKey(it);
                const v = p.variants[it.variant] ?? p.variants[0];
                return (
                  <li key={key}>
                    <span className="cart-thumb">
                      <ProductVisual product={p} variant={v} />
                    </span>
                    <div className="cart-info">
                      <b>{p.name}</b>
                      <small>{v.name} · {p.spec.split(" · ")[0]}</small>
                      <span className="cart-price">
                        <b>{money(priceOf(p) * it.qty)}</b>
                        <s>{money(p.compareAt * it.qty)}</s>
                      </span>
                      <div className="cart-row">
                        <div className="qty" role="group" aria-label={`Cantidad de ${p.name}`}>
                          <button type="button" aria-label="Reducir cantidad" onClick={() => setQty(key, it.qty - 1)} disabled={it.qty <= 1}>
                            <Icon name="minus" size={16} />
                          </button>
                          <b aria-live="polite">{it.qty}</b>
                          <button type="button" aria-label="Aumentar cantidad" onClick={() => setQty(key, it.qty + 1)}>
                            <Icon name="plus" size={16} />
                          </button>
                        </div>
                        <button type="button" className="cart-remove" onClick={() => remove(key)} aria-label={`Eliminar ${p.name} del carrito`}>
                          <Icon name="trash" size={16} /> Eliminar
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <footer className="drawer-foot cart-foot">
              <div className="cart-sum">
                <span>Ahorro Black Week</span>
                <b className="save">−{money(savings)}</b>
              </div>
              <div className="cart-sum total">
                <span>Subtotal <small>ISV incluido</small></span>
                <b>{money(subtotal)}</b>
              </div>
              <a className="btn btn-primary btn-lg" href="#checkout">
                Finalizar compra <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn-secondary btn-lg" href="#volumen" onClick={onClose}>
                Solicitar cotización formal
              </a>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}

export function Toast({ product, variant, onClose, onOpenCart }: { product: Product; variant: number; onClose: () => void; onOpenCart: () => void }) {
  return (
    <div className="toast" role="status">
      <span className="success-icon"><Icon name="check" /></span>
      <span>
        <b>Agregado al carrito</b>
        <small>{product.name} · {product.variants[variant]?.name}</small>
      </span>
      <Button variant="ghost" onClick={onOpenCart}>Ver carrito</Button>
      <Button variant="icon" icon="close" aria-label="Cerrar aviso" onClick={onClose} />
    </div>
  );
}
