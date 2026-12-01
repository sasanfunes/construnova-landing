# Construnova · Black Week 2026

Página de colección en oferta (Black Week) para Construnova, construida con el **Construnova Design System v1.0**: tokens de color, Montserrat, botones, badges, campos, acordeones, toasts y logos oficiales.

## Ejecutar

```bash
pnpm install
pnpm dev      # desarrollo
pnpm build    # producción → dist/
```

Stack: React 19 + Vite 8 + Tailwind CSS v4 (el mismo del sistema de diseño).

## Qué incluye

- Barra de avisos rotativa con cuenta regresiva.
- Header fijo con buscador, favoritos, carrito y menú móvil.
- Hero de campaña con contador y tablero de materiales.
- Accesos por categoría: WPC, Porcelánicos, Morteros y Pinturas.
- Colección con tabs, filtros (disponibilidad, uso, descuento, precio), orden, densidad de grilla y "Cargar más".
- Tarjetas de producto con descuento, etiquetas, calificación, selector de color, ahorro y stock.
- Carrito lateral con cantidades, ahorro total y barra de envío gratis (se guarda en el navegador).
- Bloque para constructoras, preguntas frecuentes, newsletter y footer.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Productos, precios, descuentos y colores | `src/data/products.ts` |
| Fecha de cierre de la campaña (`SALE_END`) y mínimo de envío gratis | `src/data/products.ts` |
| Tokens y estilos | `src/index.css` |
| Ilustraciones de producto (SVG) | `src/components/ProductVisual.tsx` |
| Textos de avisos, FAQ y footer | `src/components/Chrome.tsx`, `src/components/Sections.tsx` |

## Pendiente antes de publicar

- **Contenido de ejemplo:** los productos, precios, teléfono, correo, cuotas y garantías son de muestra. Reemplázalos por los datos reales.
- **Fotografías:** los productos se muestran con ilustraciones vectoriales generadas. Para usar fotos, cambia `ProductVisual` por un `<img>` en `ProductCard.tsx`.
- **Pago:** "Finalizar compra" y el newsletter no están conectados a ningún servicio. Falta integrar una tienda o pasarela (por ejemplo Shopify) y un proveedor de correo.
