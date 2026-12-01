export type CategoryId = "wpc" | "porcelanicos" | "morteros" | "pinturas";
export type Use = "Interior" | "Exterior" | "Interior y exterior";
export type Tag = "Más vendido" | "Nuevo" | "Últimas unidades";

export type VisualKind =
  | "deck"
  | "panel"
  | "facade"
  | "tube"
  | "clips"
  | "wave"
  | "tile-marble"
  | "tile-cement"
  | "tile-wood"
  | "tile-terrazzo"
  | "tile-stone"
  | "sack"
  | "bucket"
  | "gallon"
  | "kit";

export interface Variant {
  name: string;
  hex: string;
  /** Secondary tone: marble veins, terrazzo chips or label accents. */
  accent?: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  spec: string;
  unit: string;
  compareAt: number;
  discount: number;
  rating: number;
  reviews: number;
  use: Use;
  stock: number;
  leadTime?: string;
  tag?: Tag;
  visual: VisualKind;
  /** Short text printed on sacks, cans and buckets. */
  label?: string;
  /** Weight or volume printed on the packaging. */
  size?: string;
  variants: Variant[];
  featured: number;
}

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

export const categories: Category[] = [
  { id: "wpc", label: "WPC", description: "Decks, paneles y revestimientos que no se pudren ni requieren barniz." },
  { id: "porcelanicos", label: "Porcelánicos", description: "Pisos y paredes de alta resistencia para interior y exterior." },
  { id: "morteros", label: "Morteros", description: "Adhesivos, boquillas y niveladores para una instalación impecable." },
  { id: "pinturas", label: "Pinturas", description: "Acabados lavables y duraderos para cada superficie." },
];

export const products: Product[] = [
  // WPC
  {
    id: "deck-coextruido",
    name: "Deck WPC Co-extruido Premium",
    category: "wpc",
    spec: "14 × 2.2 × 290 cm · Antideslizante",
    unit: "pieza",
    compareAt: 1450,
    discount: 0.3,
    rating: 4.8,
    reviews: 126,
    use: "Exterior",
    stock: 340,
    tag: "Más vendido",
    visual: "deck",
    variants: [
      { name: "Teca", hex: "#8a5a3b" },
      { name: "Nogal", hex: "#5b3b2a" },
      { name: "Gris ceniza", hex: "#8c8984" },
      { name: "Carbón", hex: "#3b3937" },
    ],
    featured: 1,
  },
  {
    id: "panel-ranurado",
    name: "Panel WPC Ranurado Interior",
    category: "wpc",
    spec: "16 × 290 cm · Instalación con clip",
    unit: "pieza",
    compareAt: 690,
    discount: 0.3,
    rating: 4.7,
    reviews: 212,
    use: "Interior",
    stock: 520,
    visual: "panel",
    variants: [
      { name: "Roble claro", hex: "#b48b62" },
      { name: "Nogal", hex: "#6a4630" },
      { name: "Carbón", hex: "#3a3937" },
      { name: "Blanco", hex: "#e9e6df" },
    ],
    featured: 3,
  },
  {
    id: "revestimiento-fachada",
    name: "Revestimiento WPC para Fachada",
    category: "wpc",
    spec: "15 × 2.1 × 290 cm · Protección UV",
    unit: "pieza",
    compareAt: 1180,
    discount: 0.35,
    rating: 4.6,
    reviews: 58,
    use: "Exterior",
    stock: 160,
    visual: "facade",
    variants: [
      { name: "Teca", hex: "#8d5d3d" },
      { name: "Gris ceniza", hex: "#8f8c87" },
      { name: "Carbón", hex: "#3c3a38" },
    ],
    featured: 9,
  },
  {
    id: "tubo-pergola",
    name: "Tubo WPC para Pérgola 10 × 5 cm",
    category: "wpc",
    spec: "290 cm · Núcleo reforzado",
    unit: "pieza",
    compareAt: 1650,
    discount: 0.25,
    rating: 4.9,
    reviews: 34,
    use: "Exterior",
    stock: 0,
    leadTime: "Bajo pedido · 5 días",
    visual: "tube",
    variants: [
      { name: "Nogal", hex: "#5f3e2c" },
      { name: "Teca", hex: "#8a5a3b" },
      { name: "Carbón", hex: "#3a3836" },
    ],
    featured: 14,
  },
  {
    id: "kit-clips",
    name: "Kit de Clips y Tornillería Inox",
    category: "wpc",
    spec: "100 clips + 100 tornillos · Acero 304",
    unit: "kit",
    compareAt: 980,
    discount: 0.25,
    rating: 4.8,
    reviews: 97,
    use: "Interior y exterior",
    stock: 210,
    visual: "clips",
    variants: [{ name: "Acero inoxidable", hex: "#a7a9ab" }],
    featured: 18,
  },
  {
    id: "panel-ondulado",
    name: "Panel WPC 3D Ondulado",
    category: "wpc",
    spec: "20 × 290 cm · Efecto relieve",
    unit: "pieza",
    compareAt: 760,
    discount: 0.4,
    rating: 4.5,
    reviews: 41,
    use: "Interior",
    stock: 14,
    tag: "Últimas unidades",
    visual: "wave",
    variants: [
      { name: "Blanco", hex: "#e8e5de" },
      { name: "Arena", hex: "#c7b79b" },
      { name: "Grafito", hex: "#4a4a48" },
    ],
    featured: 6,
  },
  // Porcelánicos
  {
    id: "porcelanato-calacatta",
    name: "Porcelanato Calacatta Gold Pulido",
    category: "porcelanicos",
    spec: "60 × 120 cm · Rectificado · Brillante",
    unit: "m²",
    compareAt: 1290,
    discount: 0.3,
    rating: 4.9,
    reviews: 184,
    use: "Interior",
    stock: 860,
    tag: "Más vendido",
    visual: "tile-marble",
    variants: [
      { name: "Calacatta Gold", hex: "#f2efe9", accent: "#b59b72" },
      { name: "Statuario", hex: "#f1f1ef", accent: "#8f9091" },
    ],
    featured: 2,
  },
  {
    id: "porcelanato-cemento",
    name: "Porcelanato Cemento Mate",
    category: "porcelanicos",
    spec: "60 × 60 cm · Rectificado · Mate",
    unit: "m²",
    compareAt: 640,
    discount: 0.35,
    rating: 4.7,
    reviews: 143,
    use: "Interior y exterior",
    stock: 1240,
    visual: "tile-cement",
    variants: [
      { name: "Gris medio", hex: "#9b9a96" },
      { name: "Gris perla", hex: "#c9c7c2" },
      { name: "Antracita", hex: "#55544f" },
    ],
    featured: 5,
  },
  {
    id: "porcelanato-madera",
    name: "Porcelanato Madera Roble",
    category: "porcelanicos",
    spec: "20 × 120 cm · Textura natural",
    unit: "m²",
    compareAt: 890,
    discount: 0.3,
    rating: 4.8,
    reviews: 96,
    use: "Interior",
    stock: 610,
    visual: "tile-wood",
    variants: [
      { name: "Roble natural", hex: "#b38a5e" },
      { name: "Roble gris", hex: "#a49c91" },
      { name: "Nogal", hex: "#6f4c34" },
    ],
    featured: 8,
  },
  {
    id: "porcelanato-marquina",
    name: "Porcelanato Negro Marquina",
    category: "porcelanicos",
    spec: "60 × 120 cm · Rectificado · Brillante",
    unit: "m²",
    compareAt: 1450,
    discount: 0.4,
    rating: 4.9,
    reviews: 62,
    use: "Interior",
    stock: 38,
    tag: "Últimas unidades",
    visual: "tile-marble",
    variants: [{ name: "Negro Marquina", hex: "#1f1f1e", accent: "#d9d9d6" }],
    featured: 4,
  },
  {
    id: "porcelanato-terrazo",
    name: "Porcelanato Terrazo Bianco",
    category: "porcelanicos",
    spec: "60 × 60 cm · Mate · Antimanchas",
    unit: "m²",
    compareAt: 780,
    discount: 0.25,
    rating: 4.6,
    reviews: 27,
    use: "Interior",
    stock: 420,
    tag: "Nuevo",
    visual: "tile-terrazzo",
    variants: [
      { name: "Bianco", hex: "#eeebe5", accent: "#6f6f6e" },
      { name: "Grigio", hex: "#bdbbb6", accent: "#303030" },
    ],
    featured: 11,
  },
  {
    id: "porcelanato-piedra",
    name: "Porcelanato Piedra Exterior R11",
    category: "porcelanicos",
    spec: "60 × 60 cm · Antideslizante R11",
    unit: "m²",
    compareAt: 720,
    discount: 0.3,
    rating: 4.7,
    reviews: 75,
    use: "Exterior",
    stock: 730,
    visual: "tile-stone",
    variants: [
      { name: "Arena", hex: "#c2b49c" },
      { name: "Gris piedra", hex: "#8e8b85" },
    ],
    featured: 13,
  },
  // Morteros
  {
    id: "adhesivo-flex",
    name: "Adhesivo para Porcelanato Flex C2TE",
    category: "morteros",
    spec: "Saco 20 kg · Rinde 4–5 m²",
    unit: "saco",
    compareAt: 465,
    discount: 0.25,
    rating: 4.9,
    reviews: 318,
    use: "Interior y exterior",
    stock: 2100,
    tag: "Más vendido",
    visual: "sack",
    label: "FLEX C2TE",
    size: "20 kg",
    variants: [
      { name: "Gris", hex: "#8e8d89" },
      { name: "Blanco", hex: "#ecebe7" },
    ],
    featured: 7,
  },
  {
    id: "boquilla-fina",
    name: "Boquilla sin Arena 1–3 mm",
    category: "morteros",
    spec: "Bolsa 5 kg · Antihongos",
    unit: "bolsa",
    compareAt: 245,
    discount: 0.3,
    rating: 4.7,
    reviews: 204,
    use: "Interior y exterior",
    stock: 1500,
    visual: "sack",
    label: "BOQUILLA",
    size: "5 kg",
    variants: [
      { name: "Blanco", hex: "#efeeea" },
      { name: "Gris", hex: "#9a9995" },
      { name: "Negro", hex: "#2e2e2d" },
      { name: "Beige", hex: "#cdbb9c" },
    ],
    featured: 10,
  },
  {
    id: "autonivelante",
    name: "Mortero Autonivelante",
    category: "morteros",
    spec: "Saco 25 kg · Espesor 2–10 mm",
    unit: "saco",
    compareAt: 520,
    discount: 0.25,
    rating: 4.6,
    reviews: 88,
    use: "Interior",
    stock: 640,
    visual: "sack",
    label: "NIVEL PRO",
    size: "25 kg",
    variants: [{ name: "Gris", hex: "#6f6f6e" }],
    featured: 15,
  },
  {
    id: "repello-fino",
    name: "Repello Fino Listo",
    category: "morteros",
    spec: "Saco 40 kg · Acabado liso",
    unit: "saco",
    compareAt: 210,
    discount: 0.25,
    rating: 4.5,
    reviews: 152,
    use: "Interior y exterior",
    stock: 3200,
    visual: "sack",
    label: "REPELLO",
    size: "40 kg",
    variants: [{ name: "Gris", hex: "#a5a39e" }],
    featured: 17,
  },
  {
    id: "impermeabilizante",
    name: "Impermeabilizante Cementicio Bicomponente",
    category: "morteros",
    spec: "Kit 25 kg · Baños, terrazas y cisternas",
    unit: "kit",
    compareAt: 1380,
    discount: 0.3,
    rating: 4.8,
    reviews: 49,
    use: "Interior y exterior",
    stock: 0,
    leadTime: "Bajo pedido · 3 días",
    visual: "sack",
    label: "IMPER 2K",
    size: "25 kg",
    variants: [{ name: "Gris", hex: "#256b8f" }],
    featured: 19,
  },
  {
    id: "boquilla-epoxica",
    name: "Boquilla Epóxica Premium",
    category: "morteros",
    spec: "Kit 2 kg · Impermeable y antiácido",
    unit: "kit",
    compareAt: 890,
    discount: 0.3,
    rating: 4.7,
    reviews: 22,
    use: "Interior y exterior",
    stock: 260,
    tag: "Nuevo",
    visual: "kit",
    label: "EPOXI",
    size: "2 kg",
    variants: [
      { name: "Blanco", hex: "#efeeea" },
      { name: "Gris", hex: "#8f8e8a" },
      { name: "Negro", hex: "#2b2b2a" },
    ],
    featured: 21,
  },
  // Pinturas
  {
    id: "acrilica-satinada",
    name: "Pintura Acrílica Satinada Interior",
    category: "pinturas",
    spec: "Cubeta 5 gal · Lavable · Bajo olor",
    unit: "cubeta",
    compareAt: 3450,
    discount: 0.3,
    rating: 4.8,
    reviews: 267,
    use: "Interior",
    stock: 480,
    tag: "Más vendido",
    visual: "bucket",
    label: "SATINADA",
    size: "5 GAL",
    variants: [
      { name: "Blanco hueso", hex: "#ece6d8" },
      { name: "Gris perla", hex: "#bfbdb8" },
      { name: "Verde salvia", hex: "#8f9d84" },
      { name: "Azul petróleo", hex: "#2f5867" },
      { name: "Terracota", hex: "#b4664a" },
    ],
    featured: 12,
  },
  {
    id: "elastomerica",
    name: "Pintura Elastomérica Exterior",
    category: "pinturas",
    spec: "Cubeta 5 gal · Impermeable · 10 años",
    unit: "cubeta",
    compareAt: 4280,
    discount: 0.3,
    rating: 4.7,
    reviews: 113,
    use: "Exterior",
    stock: 310,
    visual: "bucket",
    label: "ELASTOMÉRICA",
    size: "5 GAL",
    variants: [
      { name: "Blanco", hex: "#f1f0ec" },
      { name: "Arena", hex: "#d4c3a3" },
      { name: "Gris cemento", hex: "#8d8c88" },
    ],
    featured: 16,
  },
  {
    id: "esmalte-mate",
    name: "Esmalte Base Agua Mate",
    category: "pinturas",
    spec: "Galón · Puertas, metal y madera",
    unit: "galón",
    compareAt: 890,
    discount: 0.3,
    rating: 4.6,
    reviews: 71,
    use: "Interior y exterior",
    stock: 390,
    visual: "gallon",
    label: "ESMALTE",
    size: "1 GAL",
    variants: [
      { name: "Negro", hex: "#262625" },
      { name: "Blanco", hex: "#f2f1ed" },
      { name: "Gris grafito", hex: "#545452" },
    ],
    featured: 20,
  },
  {
    id: "sellador",
    name: "Sellador Acrílico Concentrado",
    category: "pinturas",
    spec: "Cubeta 5 gal · Rinde 1:4",
    unit: "cubeta",
    compareAt: 2150,
    discount: 0.3,
    rating: 4.5,
    reviews: 64,
    use: "Interior y exterior",
    stock: 270,
    visual: "bucket",
    label: "SELLADOR",
    size: "5 GAL",
    variants: [{ name: "Transparente", hex: "#e6e6e6" }],
    featured: 22,
  },
  {
    id: "barniz-wpc",
    name: "Barniz Protector UV para WPC y Madera",
    category: "pinturas",
    spec: "Galón · Filtro UV · Secado rápido",
    unit: "galón",
    compareAt: 1120,
    discount: 0.3,
    rating: 4.7,
    reviews: 39,
    use: "Exterior",
    stock: 190,
    visual: "gallon",
    label: "BARNIZ UV",
    size: "1 GAL",
    variants: [
      { name: "Natural", hex: "#c9a46e" },
      { name: "Teca", hex: "#8a5a3b" },
      { name: "Nogal", hex: "#5b3b2a" },
    ],
    featured: 23,
  },
  {
    id: "epoxica-pisos",
    name: "Pintura Epóxica para Pisos",
    category: "pinturas",
    spec: "Kit A + B · 1 galón · Alto tráfico",
    unit: "kit",
    compareAt: 1890,
    discount: 0.4,
    rating: 4.8,
    reviews: 55,
    use: "Interior y exterior",
    stock: 22,
    tag: "Últimas unidades",
    visual: "kit",
    label: "EPÓXICA",
    size: "1 GAL",
    variants: [
      { name: "Gris", hex: "#7f7f7c" },
      { name: "Verde industrial", hex: "#4f6b55" },
      { name: "Rojo óxido", hex: "#8a3e2f" },
    ],
    featured: 24,
  },
];

export const priceOf = (p: Product) => Math.round((p.compareAt * (1 - p.discount)) / 5) * 5;

export const money = (n: number) =>
  `L ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const FREE_SHIPPING_FROM = 5000;

/** Campaign end, Honduras time (UTC−6). */
export const SALE_END = new Date("2026-12-07T23:59:59-06:00");
