import { useState, type FormEvent } from "react";
import { categories } from "../data/products";
import { Button, Icon, Logo } from "./ds";

export function VolumeBanner() {
  return (
    <section className="container section" id="volumen" aria-labelledby="volume-title">
      <div className="volume">
        <div className="volume-copy">
          <span className="eyebrow">03 — Constructoras y contratistas</span>
          <h2 id="volume-title">¿Tienes un proyecto grande?</h2>
          <p>
            Precios especiales para constructoras, contratistas y arquitectos en compras por volumen. Recibe tu
            cotización en menos de 24 horas hábiles.
          </p>
          <div className="volume-actions">
            <a className="btn btn-inverse btn-lg" href="mailto:ventas@construnova.hn?subject=Cotizaci%C3%B3n%20Black%20Week">
              Solicitar cotización <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-outline-light btn-lg" href="tel:+50422000000">
              <Icon name="phone" size={18} /> Hablar con un asesor
            </a>
          </div>
        </div>
        <ul className="volume-list">
          {[
            ["Descuento adicional por volumen", "Sobre el precio Black Week en pedidos mayores a 100 m² o 50 sacos."],
            ["Entregas programadas por etapa", "Recibe el material cuando la obra lo necesita, no antes."],
            ["Cálculo de materiales sin costo", "Rendimientos, desperdicio y accesorios incluidos en la cotización."],
            ["Crédito para empresas", "Facturación y condiciones de pago para clientes calificados."],
          ].map(([t, d], i) => (
            <li key={t}>
              <span>0{i + 1}</span>
              <div>
                <b>{t}</b>
                <small>{d}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const faqs = [
  ["¿Hasta cuándo es válida la Black Week?", "Los precios de esta colección están vigentes hasta el 7 de diciembre de 2026 a las 23:59 (hora de Honduras) o hasta agotar existencias, lo que ocurra primero."],
  ["¿Los precios incluyen ISV?", "Sí. Todos los precios están expresados en Lempiras e incluyen el impuesto sobre ventas. El descuento ya está aplicado en el precio que ves."],
  ["¿Cuánto cuesta el envío?", "El envío a obra es gratis en Tegucigalpa y San Pedro Sula en compras desde L 5,000. Para otras ciudades calculamos el flete según peso y destino antes de confirmar tu pedido."],
  ["¿Cómo sé cuánto material necesito?", "Escríbenos con las medidas del área y te enviamos el cálculo de material, incluyendo desperdicio recomendado, adhesivo, boquilla y accesorios."],
  ["¿Puedo combinar descuentos?", "Los precios Black Week no son acumulables con otras promociones, salvo el descuento adicional por volumen para constructoras y contratistas."],
  ["¿Puedo apartar producto y retirarlo después?", "Sí. Puedes pagar hoy al precio Black Week y programar la entrega o el retiro en tienda hasta 30 días después."],
];

export function Faq() {
  return (
    <section className="container section faq" id="faq" aria-labelledby="faq-title">
      <div className="section-heading">
        <span className="eyebrow">04 — Preguntas frecuentes</span>
        <h2 id="faq-title">Compra con claridad.</h2>
        <p>Si no encuentras tu respuesta, un asesor técnico te ayuda por teléfono o correo.</p>
        <a className="link" href="tel:+50422000000">
          Llamar a un asesor <Icon name="arrow" size={16} />
        </a>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q} <Icon name="chevron" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "ok" : "error");
  };
  return (
    <footer className="site-footer">
      <div className="container footer-news">
        <div>
          <span className="eyebrow">Novedades</span>
          <h2>Recibe las ofertas antes que nadie.</h2>
          <p>Lanzamientos, precios especiales y guías de instalación. Un correo al mes, sin spam.</p>
        </div>
        {state === "ok" ? (
          <div className="news-ok" role="status">
            <span className="success-icon"><Icon name="check" /></span>
            <span>
              <b>Listo, ya estás suscrito</b>
              <small>Te escribiremos a {email}</small>
            </span>
          </div>
        ) : (
          <form className={`field news-form ${state === "error" ? "has-error" : ""}`} onSubmit={submit} noValidate>
            <span className="field-label">Correo electrónico</span>
            <div className="news-row">
              <span className="input-shell">
                <Icon name="mail" size={18} />
                <input
                  type="email"
                  placeholder="nombre@empresa.com"
                  value={email}
                  aria-invalid={state === "error"}
                  aria-describedby="news-hint"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                />
              </span>
              <Button variant="inverse" type="submit">Suscribirme</Button>
            </div>
            <span className="field-hint" id="news-hint">
              {state === "error" ? "Ingresa un correo válido." : "Puedes darte de baja cuando quieras."}
            </span>
          </form>
        )}
      </div>

      <div className="container footer-cols">
        <div className="footer-brand">
          <Logo inverse />
          <p>Acabados para la construcción: WPC, porcelánicos, morteros y pinturas. Sólidos en lo que hacemos, cercanos en cómo lo contamos.</p>
          <div className="socials">
            {["Instagram", "Facebook", "TikTok", "YouTube"].map((s) => (
              <a key={s} href="#top">{s}</a>
            ))}
          </div>
        </div>
        <nav aria-label="Productos">
          <b>Productos</b>
          <a href="#productos">Black Week</a>
          {categories.map((c) => (
            <a key={c.id} href="#productos">{c.label}</a>
          ))}
        </nav>
        <nav aria-label="Ayuda">
          <b>Ayuda</b>
          <a href="#faq">Preguntas frecuentes</a>
          <a href="#faq">Envíos y entregas</a>
          <a href="#faq">Cambios y devoluciones</a>
          <a href="#faq">Métodos de pago</a>
        </nav>
        <div className="footer-contact">
          <b>Contacto</b>
          <a href="tel:+50422000000"><Icon name="phone" size={16} /> +504 2200-0000</a>
          <a href="mailto:ventas@construnova.hn"><Icon name="mail" size={16} /> ventas@construnova.hn</a>
          <span><Icon name="pin" size={16} /> Tegucigalpa · San Pedro Sula</span>
          <span><Icon name="clock" size={16} /> Lun a sáb · 7:00 a 17:00</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Construnova. Todos los derechos reservados.</span>
        <div className="pay">
          {["VISA", "Mastercard", "AMEX", "Transferencia", "Pago contra entrega"].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <span>Precios en Lempiras (L) · ISV incluido</span>
      </div>
    </footer>
  );
}
