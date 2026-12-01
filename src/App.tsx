import { useCallback, useEffect, useState } from "react";
import { products, type CategoryId, type Product } from "./data/products";
import { useStoredState } from "./hooks";
import { CartDrawer, cartKey, cartTotals, Toast, type CartItem } from "./components/Cart";
import { AnnouncementBar, Header } from "./components/Chrome";
import Collection from "./components/Collection";
import { CategoryTiles, Hero } from "./components/Hero";
import { Faq, Footer, VolumeBanner } from "./components/Sections";

export default function App() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useStoredState<CartItem[]>("construnova-cart", []);
  const [wish, setWish] = useStoredState<string[]>("construnova-wish", []);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<{ product: Product; variant: number; n: number } | null>(null);

  const scrollToProducts = () => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const pickCategory = (c: CategoryId | "all") => {
    setCategory(c);
    scrollToProducts();
  };

  const add = (product: Product, variant: number) => {
    setCart((items) => {
      const key = cartKey({ id: product.id, variant, qty: 0 });
      const found = items.find((i) => cartKey(i) === key);
      return found ? items.map((i) => (cartKey(i) === key ? { ...i, qty: i.qty + 1 } : i)) : [...items, { id: product.id, variant, qty: 1 }];
    });
    setToast((t) => ({ product, variant, n: (t?.n ?? 0) + 1 }));
  };

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const openCart = () => {
    setToast(null);
    setCartOpen(true);
  };

  const { count } = cartTotals(cart);

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#productos">Saltar a los productos</a>
      <AnnouncementBar />
      <Header
        cartCount={count}
        wishCount={wish.length}
        query={query}
        onQuery={(q) => {
          setQuery(q);
          if (q && window.scrollY < 400) scrollToProducts();
        }}
        onCart={openCart}
        onCategory={(c) => setCategory(c)}
      />
      <main>
        <nav className="container breadcrumbs" aria-label="Ruta de navegación">
          <a href="#top">Inicio</a>
          <b>/</b>
          <a href="#productos">Colecciones</a>
          <b>/</b>
          <strong aria-current="page">Black Week 2026</strong>
        </nav>
        <Hero onShop={scrollToProducts} />
        <CategoryTiles onPick={pickCategory} />
        <Collection
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          wish={wish}
          onWish={(id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))}
          onAdd={add}
        />
        <VolumeBanner />
        <Faq />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        items={cart.filter((i) => products.some((p) => p.id === i.id))}
        setQty={(key, qty) => setCart((items) => items.map((i) => (cartKey(i) === key ? { ...i, qty: Math.max(1, qty) } : i)))}
        remove={(key) => setCart((items) => items.filter((i) => cartKey(i) !== key))}
      />
      <div className="toast-region" aria-live="polite">
        {toast && <Toast key={toast.n} product={toast.product} variant={toast.variant} onClose={() => setToast(null)} onOpenCart={openCart} />}
      </div>
    </div>
  );
}
