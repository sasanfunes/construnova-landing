import React, { useId } from "react";
import type { Product, Variant } from "../data/products";

/* Ilustraciones vectoriales de producto. Sustituyen a la fotografía mientras no
   haya sesión de fotos: cada material se dibuja con su textura y el color de la
   variante elegida, de forma determinista (misma semilla → mismo dibujo). */

/* ---------- utilidades de color y azar ---------- */

const toRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const mix = (a: string, b: string, t: number) => {
  const ca = toRgb(a);
  const cb = toRgb(b);
  const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

export const shade = (hex: string, t: number) => (t < 0 ? mix(hex, "#000000", -t) : mix(hex, "#ffffff", t));

export const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

function rng(seed: string) {
  let a = 0;
  for (let i = 0; i < seed.length; i++) a = (Math.imul(a, 31) + seed.charCodeAt(i)) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rand = () => number;

/* ---------- texturas reutilizables ---------- */

function WoodBoards({ w, h, color, rand, rows, gap = 5, ridges = false, stagger = false, gapColor }: { w: number; h: number; color: string; rand: Rand; rows: number; gap?: number; ridges?: boolean; stagger?: boolean; gapColor?: string }) {
  const bh = (h - gap * (rows - 1)) / rows;
  const boards: React.ReactNode[] = [];
  for (let i = 0; i < rows; i++) {
    const y0 = i * (bh + gap);
    const tone = shade(color, (rand() - 0.5) * 0.12);
    const cutHere = stagger && rand() < 0.6;
    const segments = cutHere ? (() => { const cut = w * (0.12 + rand() * 0.76); return [[0, cut - 1], [cut + 1, w]]; })() : [[0, w]];
    segments.forEach(([x0, x1], s) => {
      const segTone = s === 0 ? tone : shade(color, (rand() - 0.5) * 0.12);
      const grains: React.ReactNode[] = [];
      for (let k = 0; k < 6; k++) {
        const y = y0 + 3 + rand() * (bh - 6);
        const a = (rand() - 0.5) * 7;
        const b = (rand() - 0.5) * 5;
        const span = x1 - x0;
        grains.push(
          <path
            key={k}
            d={`M${x0} ${y} Q${x0 + span / 4} ${y + a} ${x0 + span / 2} ${y} T${x1} ${y + b}`}
            stroke={shade(segTone, -0.32)}
            strokeOpacity={0.22 + rand() * 0.3}
            strokeWidth={0.6 + rand() * 1.4}
            fill="none"
          />,
        );
      }
      const ridgeLines: React.ReactNode[] = [];
      if (ridges) {
        for (let y = y0 + 6; y < y0 + bh - 4; y += 5) {
          ridgeLines.push(<line key={y} x1={x0} x2={x1} y1={y} y2={y} stroke={shade(segTone, -0.18)} strokeOpacity={0.35} strokeWidth={1} />);
        }
      }
      boards.push(
        <g key={`${i}-${s}`}>
          <rect x={x0} y={y0} width={x1 - x0} height={bh} rx={2} fill={segTone} />
          {ridgeLines}
          {grains}
          <rect x={x0} y={y0} width={x1 - x0} height={2} fill={shade(segTone, 0.2)} opacity={0.6} />
          <rect x={x0} y={y0 + bh - 3} width={x1 - x0} height={3} fill={shade(segTone, -0.28)} opacity={0.6} />
        </g>,
      );
    });
  }
  return (
    <g>
      <rect width={w} height={h} fill={gapColor ?? shade(color, -0.6)} />
      {boards}
    </g>
  );
}

function MarbleVeins({ w, h, base, accent, rand, blurId }: { w: number; h: number; base: string; accent: string; rand: Rand; blurId: string }) {
  const vein = (i: number, width: number, opacity: number) => {
    const y0 = rand() * h * 1.3 - h * 0.15;
    const y3 = y0 + (rand() - 0.25) * h * 0.9;
    const c1 = [w * (0.15 + rand() * 0.25), y0 + (rand() - 0.5) * h * 0.7];
    const c2 = [w * (0.55 + rand() * 0.25), y3 + (rand() - 0.5) * h * 0.7];
    return <path key={i} d={`M-20 ${y0} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${w + 20} ${y3}`} stroke={accent} strokeWidth={width} strokeOpacity={opacity} fill="none" strokeLinecap="round" />;
  };
  const soft = Array.from({ length: 5 }, (_, i) => vein(i, 10 + rand() * 18, 0.06 + rand() * 0.08));
  const major = Array.from({ length: 4 }, (_, i) => vein(i, 1.4 + rand() * 2.6, 0.45 + rand() * 0.35));
  const minor = Array.from({ length: 12 }, (_, i) => vein(i, 0.4 + rand() * 0.8, 0.25 + rand() * 0.35));
  return (
    <g>
      <defs>
        <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.45" />
        </filter>
        <filter id={`${blurId}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="40" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="6" />
        </filter>
      </defs>
      <rect width={w} height={h} fill={base} />
      <g filter={`url(#${blurId}-soft)`}>{soft}</g>
      <g filter={`url(#${blurId})`}>
        {major}
        {minor}
      </g>
    </g>
  );
}

function Mottle({ w, h, base, uid, coarse = 0.012, fine = 0.85, strength = 1 }: { w: number; h: number; base: string; uid: string; coarse?: number; fine?: number; strength?: number }) {
  const dark = luminance(base) < 0.35;
  const ink = dark ? 1 : 0;
  return (
    <g>
      <defs>
        <filter id={`${uid}-cloud`} x="0" y="0" width={w} height={h} filterUnits="userSpaceOnUse">
          <feTurbulence type="fractalNoise" baseFrequency={coarse} numOctaves={3} seed={7} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${ink}  0 0 0 0 ${ink}  0 0 0 0 ${ink}  ${0.9 * strength} 0 0 0 ${-0.3 * strength}`} />
        </filter>
        <filter id={`${uid}-speck`} x="0" y="0" width={w} height={h} filterUnits="userSpaceOnUse">
          <feTurbulence type="fractalNoise" baseFrequency={fine} numOctaves={1} seed={3} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${ink}  0 0 0 0 ${ink}  0 0 0 0 ${ink}  ${1.6 * strength} 0 0 0 ${-0.95}`} />
        </filter>
      </defs>
      <rect width={w} height={h} fill={base} />
      <rect width={w} height={h} filter={`url(#${uid}-cloud)`} />
      <rect width={w} height={h} filter={`url(#${uid}-speck)`} opacity={0.7} />
    </g>
  );
}

function Terrazzo({ w, h, base, accent, rand }: { w: number; h: number; base: string; accent: string; rand: Rand }) {
  const palette = [accent, shade(base, -0.28), "#b9a88a", "#ffffff", shade(accent, 0.35)];
  const chips: React.ReactNode[] = [];
  for (let i = 0; i < 170; i++) {
    const cx = rand() * w;
    const cy = rand() * h;
    const r = 1.5 + Math.pow(rand(), 2) * 7;
    const n = 4 + Math.floor(rand() * 3);
    const pts = Array.from({ length: n }, (_, k) => {
      const ang = (k / n) * Math.PI * 2 + rand() * 0.6;
      const rr = r * (0.6 + rand() * 0.5);
      return `${(cx + Math.cos(ang) * rr).toFixed(1)},${(cy + Math.sin(ang) * rr).toFixed(1)}`;
    }).join(" ");
    chips.push(<polygon key={i} points={pts} fill={palette[Math.floor(rand() * palette.length)]} opacity={0.85} />);
  }
  return (
    <g>
      <rect width={w} height={h} fill={base} />
      {chips}
    </g>
  );
}

function PaintSurface({ w, h, color, rand }: { w: number; h: number; color: string; rand: Rand }) {
  const strokes: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const x = rand() * w;
    strokes.push(<rect key={i} x={x} y={-5} width={4 + rand() * 14} height={h + 10} fill={shade(color, rand() > 0.5 ? 0.07 : -0.06)} opacity={0.5} />);
  }
  return (
    <g>
      <rect width={w} height={h} fill={color} />
      {strokes}
    </g>
  );
}

function Grout({ w, h, cols, rows, color }: { w: number; h: number; cols: number; rows: number; color: string }) {
  const lines: React.ReactNode[] = [];
  for (let c = 1; c < cols; c++) lines.push(<line key={`c${c}`} x1={(w / cols) * c} x2={(w / cols) * c} y1={0} y2={h} stroke={color} strokeWidth={2} />);
  for (let r = 1; r < rows; r++) lines.push(<line key={`r${r}`} y1={(h / rows) * r} y2={(h / rows) * r} x1={0} x2={w} stroke={color} strokeWidth={2} />);
  return <g>{lines}</g>;
}

const groutFor = (base: string) => (luminance(base) > 0.5 ? shade(base, -0.14) : shade(base, 0.14));

function Shadow({ id, dy = 12, blur = 12, opacity = 0.22 }: { id: string; dy?: number; blur?: number; opacity?: number }) {
  return (
    <filter id={id} x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy={dy} stdDeviation={blur} floodColor="#1d1d1b" floodOpacity={opacity} />
    </filter>
  );
}

function Floor({ id, cx = 200, cy = 352, rx = 130 }: { id: string; cx?: number; cy?: number; rx?: number }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#1d1d1b" stopOpacity=".2" />
          <stop offset="1" stopColor="#1d1d1b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={16} fill={`url(#${id})`} />
    </>
  );
}

/* ---------- empaques ---------- */

function BrandMark({ x, y, size = 1, dark = true }: { x: number; y: number; size?: number; dark?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <image href={dark ? "/brand/construnova-symbol-black.svg" : "/brand/construnova-symbol-white.svg"} x={0} y={0} width={20} height={24} />
      <text x={25} y={15} fontSize={12} fontWeight={700} fill={dark ? "#303030" : "#ffffff"} letterSpacing={-0.2}>construnova</text>
    </g>
  );
}

function Sack({ uid, product, variant }: { uid: string; product: Product; variant: Variant }) {
  const bag = product.size === "5 kg" ? "#f1f0ec" : "#e7e5df";
  let top = "M108 94";
  for (let x = 108; x < 292; x += 8) top += ` L${x + 4} 87 L${x + 8} 94`;
  const d = `${top} Q306 210 300 336 Q200 352 100 336 Q94 210 108 94Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-bag`} x1="0" x2="1">
          <stop offset="0" stopColor={shade(bag, -0.16)} />
          <stop offset=".22" stopColor={bag} />
          <stop offset=".65" stopColor={shade(bag, 0.05)} />
          <stop offset="1" stopColor={shade(bag, -0.2)} />
        </linearGradient>
        <clipPath id={`${uid}-sack`}><path d={d} /></clipPath>
        <Shadow id={`${uid}-sh`} />
      </defs>
      <Floor id={`${uid}-fl`} rx={120} />
      <g filter={`url(#${uid}-sh)`}>
        <path d={d} fill={`url(#${uid}-bag)`} />
      </g>
      <g clipPath={`url(#${uid}-sack)`}>
        <rect x={90} y={94} width={220} height={18} fill={shade(bag, -0.1)} />
        <BrandMark x={126} y={128} />
        <text x={151} y={162} fontSize={8} fill="#6f6f6e" letterSpacing={0.4}>todo para tu obra.</text>
        <rect x={90} y={178} width={220} height={62} fill="#303030" />
        <text x={200} y={217} textAnchor="middle" fontSize={22} fontWeight={800} fill="#ffffff" letterSpacing={1}>{product.label}</text>
        <rect x={90} y={240} width={220} height={12} fill={variant.hex} />
        <rect x={126} y={268} width={86} height={5} rx={2} fill="#c8c8c8" />
        <rect x={126} y={278} width={64} height={5} rx={2} fill="#c8c8c8" />
        <rect x={126} y={288} width={76} height={5} rx={2} fill="#c8c8c8" />
        <path d="M110 300 Q160 312 210 304" stroke={shade(bag, -0.12)} strokeWidth={1.5} fill="none" />
        <path d="M250 120 Q262 150 256 170" stroke={shade(bag, -0.1)} strokeWidth={1.5} fill="none" />
      </g>
      <circle cx={258} cy={292} r={27} fill="#ffffff" stroke="#303030" strokeWidth={2} />
      <text x={258} y={297} textAnchor="middle" fontSize={13} fontWeight={800} fill="#303030">{product.size}</text>
    </g>
  );
}

function Bucket({ uid, product, variant }: { uid: string; product: Product; variant: Variant }) {
  const body = "M122 130 L278 130 L268 330 Q200 344 132 330 Z";
  const onColor = luminance(variant.hex) > 0.6 ? "#303030" : "#ffffff";
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-pl`} x1="0" x2="1">
          <stop offset="0" stopColor="#cbcbc7" />
          <stop offset=".25" stopColor="#f6f6f4" />
          <stop offset=".6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c2c2be" />
        </linearGradient>
        <clipPath id={`${uid}-bk`}><path d={body} /></clipPath>
        <Shadow id={`${uid}-sh`} />
        <Shadow id={`${uid}-sh2`} dy={6} blur={6} opacity={0.18} />
      </defs>
      <Floor id={`${uid}-fl`} rx={120} />
      <path d="M128 146 C120 58 280 58 272 146" stroke="#6f6f6e" strokeWidth={3} fill="none" />
      <rect x={178} y={66} width={44} height={11} rx={5.5} fill="#303030" />
      <g filter={`url(#${uid}-sh)`}>
        <path d={body} fill={`url(#${uid}-pl)`} />
      </g>
      <g clipPath={`url(#${uid}-bk)`}>
        <rect x={100} y={172} width={200} height={62} fill="#ffffff" />
        <BrandMark x={150} y={180} size={0.85} />
        <text x={200} y={224} textAnchor="middle" fontSize={product.label && product.label.length > 9 ? 14 : 17} fontWeight={800} fill="#303030" letterSpacing={0.6}>{product.label}</text>
        <rect x={100} y={234} width={200} height={70} fill={variant.hex} />
        <rect x={100} y={234} width={200} height={2} fill="#303030" />
        <text x={146} y={262} fontSize={10} fontWeight={700} fill={onColor} opacity={0.9}>{variant.name.toUpperCase()}</text>
        <text x={252} y={292} textAnchor="end" fontSize={12} fontWeight={800} fill={onColor}>{product.size}</text>
        <path d="M120 150 Q200 162 280 150" stroke="#c3c3be" strokeWidth={2} fill="none" />
        <path d="M120 160 Q200 172 280 160" stroke="#d6d6d2" strokeWidth={1.5} fill="none" />
      </g>
      <path d="M118 128 L118 140 Q200 158 282 140 L282 128 Z" fill="#1d1d1b" />
      <ellipse cx={200} cy={128} rx={82} ry={15} fill="#303030" />
      <ellipse cx={200} cy={126} rx={66} ry={10} fill="#3d3d3c" />
      <g transform="translate(288 212) rotate(10)" filter={`url(#${uid}-sh2)`}>
        <rect width={62} height={92} rx={3} fill="#ffffff" />
        <rect x={6} y={6} width={50} height={52} rx={1} fill={variant.hex} stroke="#e6e6e6" />
        <rect x={6} y={66} width={34} height={5} rx={2} fill="#303030" />
        <rect x={6} y={76} width={24} height={4} rx={2} fill="#c8c8c8" />
      </g>
    </g>
  );
}

function Can({ uid, label, size, variant, transform }: { uid: string; label?: string; size?: string; variant: Variant; transform?: string }) {
  const onColor = luminance(variant.hex) > 0.6 ? "#303030" : "#ffffff";
  return (
    <g transform={transform}>
      <path d="M146 140 Q200 72 254 140" stroke="#6f6f6e" strokeWidth={2.5} fill="none" />
      <g filter={`url(#${uid}-sh)`}>
        <path d="M138 134 L262 134 L262 326 Q200 340 138 326 Z" fill={`url(#${uid}-mt)`} />
      </g>
      <rect x={138} y={170} width={124} height={56} fill="#ffffff" />
      <BrandMark x={152} y={176} size={0.72} />
      <text x={200} y={214} textAnchor="middle" fontSize={label && label.length > 8 ? 12 : 14} fontWeight={800} fill="#303030" letterSpacing={0.5}>{label}</text>
      <rect x={138} y={226} width={124} height={74} fill={variant.hex} />
      <rect x={138} y={226} width={124} height={2} fill="#303030" />
      <text x={250} y={290} textAnchor="end" fontSize={11} fontWeight={800} fill={onColor}>{size}</text>
      <rect x={138} y={170} width={124} height={130} fill={`url(#${uid}-gl)`} />
      <ellipse cx={200} cy={134} rx={62} ry={12} fill="#e3e4e5" stroke="#a9abad" strokeWidth={1.5} />
      <ellipse cx={200} cy={134} rx={46} ry={8} fill="#c3c5c7" />
    </g>
  );
}

function CanDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-mt`} x1="0" x2="1">
        <stop offset="0" stopColor="#9fa1a3" />
        <stop offset=".3" stopColor="#eef0f1" />
        <stop offset=".55" stopColor="#d7d9db" />
        <stop offset="1" stopColor="#8f9193" />
      </linearGradient>
      <linearGradient id={`${uid}-gl`} x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity=".18" />
        <stop offset=".3" stopColor="#fff" stopOpacity=".12" />
        <stop offset=".7" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".2" />
      </linearGradient>
      <Shadow id={`${uid}-sh`} />
    </defs>
  );
}

/* ---------- WPC ---------- */

function FlutedPanel({ uid, color }: { uid: string; color: string }) {
  const ribs = (x: number, y: number, dim: number) => (
    <g transform={`translate(${x} ${y})`}>
      <rect width={150} height={280} fill={shade(color, -0.35)} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={i * 25 + 1} y={0} width={23} height={280} rx={3} fill={`url(#${uid}-rib)`} />
      ))}
      {dim > 0 && <rect width={150} height={280} fill="#1d1d1b" opacity={dim} />}
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-rib`} x1="0" x2="1">
          <stop offset="0" stopColor={shade(color, -0.28)} />
          <stop offset=".3" stopColor={shade(color, 0.12)} />
          <stop offset=".6" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.32)} />
        </linearGradient>
        <Shadow id={`${uid}-sh`} />
      </defs>
      <Floor id={`${uid}-fl`} rx={140} />
      <g filter={`url(#${uid}-sh)`} transform="rotate(-4 200 200)">
        {ribs(158, 52, 0.14)}
        {ribs(98, 82, 0)}
      </g>
    </g>
  );
}

function Tubes({ uid, color, rand }: { uid: string; color: string; rand: Rand }) {
  const L = 236;
  const H = 42;
  const dx = 26;
  const dy = -16;
  return (
    <g>
      <defs><Shadow id={`${uid}-sh`} /></defs>
      <Floor id={`${uid}-fl`} cy={340} rx={150} />
      <g filter={`url(#${uid}-sh)`}>
        {[0, 1, 2].map((j) => {
          const ox = 58 + j * 22;
          const oy = 132 + j * 64;
          const pt = (u: number, v: number) => `${ox + L + u * dx},${oy + u * dy + v * H}`;
          const grains = Array.from({ length: 5 }).map((_, k) => {
            const y = oy + 4 + rand() * (H - 8);
            return <path key={k} d={`M${ox} ${y} Q${ox + L / 3} ${y + (rand() - 0.5) * 6} ${ox + L * 0.66} ${y} T${ox + L} ${y + (rand() - 0.5) * 4}`} stroke={shade(color, -0.3)} strokeOpacity={0.3} strokeWidth={1} fill="none" />;
          });
          return (
            <g key={j}>
              <polygon points={`${ox},${oy} ${ox + dx},${oy + dy} ${ox + L + dx},${oy + dy} ${ox + L},${oy}`} fill={shade(color, 0.14)} />
              <rect x={ox} y={oy} width={L} height={H} fill={color} />
              {grains}
              <polygon points={`${pt(0, 0)} ${pt(1, 0)} ${pt(1, 1)} ${pt(0, 1)}`} fill={shade(color, -0.2)} />
              <polygon points={`${pt(0.22, 0.14)} ${pt(0.78, 0.14)} ${pt(0.78, 0.44)} ${pt(0.22, 0.44)}`} fill={shade(color, -0.6)} />
              <polygon points={`${pt(0.22, 0.56)} ${pt(0.78, 0.56)} ${pt(0.78, 0.86)} ${pt(0.22, 0.86)}`} fill={shade(color, -0.6)} />
            </g>
          );
        })}
      </g>
    </g>
  );
}

function Clips({ uid }: { uid: string }) {
  const clip = "M-24 -7 H24 V7 H7 V20 H-7 V7 H-24 Z";
  const positions = [
    [120, 140, -8], [200, 132, 6], [280, 144, -4],
    [126, 214, 5], [206, 210, -6], [284, 220, 8],
  ];
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-st`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#eef0f1" />
          <stop offset=".5" stopColor="#b7babd" />
          <stop offset="1" stopColor="#8c8f92" />
        </linearGradient>
        <Shadow id={`${uid}-sh`} dy={6} blur={5} opacity={0.25} />
      </defs>
      <Floor id={`${uid}-fl`} cy={340} rx={140} />
      <g filter={`url(#${uid}-sh)`}>
        {positions.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(1.35)`}>
            <path d={clip} fill={`url(#${uid}-st)`} stroke="#7d8083" strokeWidth={0.8} />
            <circle cx={0} cy={0} r={3} fill="#6f7275" />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={`s${i}`} transform={`translate(${96 + i * 58} ${300 - (i % 2) * 14}) rotate(-28)`}>
            <rect x={6} y={-3.5} width={62} height={7} fill={`url(#${uid}-st)`} />
            {Array.from({ length: 11 }).map((_, k) => (
              <line key={k} x1={12 + k * 5} x2={15 + k * 5} y1={-3.5} y2={3.5} stroke="#7d8083" strokeWidth={1} />
            ))}
            <polygon points="68,-3.5 78,0 68,3.5" fill="#9c9fa2" />
            <circle r={10} fill={`url(#${uid}-st)`} stroke="#7d8083" strokeWidth={1} />
            <path d="M-5 0 H5 M0 -5 V5" stroke="#5c5f62" strokeWidth={2} />
          </g>
        ))}
      </g>
    </g>
  );
}

function Wave({ w, h, color }: { w: number; h: number; color: string }) {
  const rows: React.ReactNode[] = [];
  for (let k = -1; k < h / 16 + 1; k++) {
    const y = k * 16;
    let d = "";
    for (let x = -10; x <= w + 10; x += 10) d += `${x === -10 ? "M" : "L"}${x} ${(y + 7 * Math.sin((2 * Math.PI * x) / 90)).toFixed(1)} `;
    rows.push(
      <g key={k}>
        <path d={d} stroke={shade(color, 0.28)} strokeWidth={7} strokeOpacity={0.6} fill="none" />
        <path d={d} transform="translate(0 7)" stroke={shade(color, -0.3)} strokeWidth={4} strokeOpacity={0.35} fill="none" />
      </g>,
    );
  }
  return (
    <g>
      <rect width={w} height={h} fill={color} />
      {rows}
    </g>
  );
}

/* ---------- componente principal ---------- */

function Sample({ uid, w, h, children, x, y, rotate = -4 }: { uid: string; w: number; h: number; children: React.ReactNode; x: number; y: number; rotate?: number }) {
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-clip`}><rect width={w} height={h} rx={2} /></clipPath>
        <Shadow id={`${uid}-sh`} />
      </defs>
      <Floor id={`${uid}-fl`} cy={y + h + 26} rx={w * 0.55} />
      <g transform={`translate(${x} ${y}) rotate(${rotate} ${w / 2} ${h / 2})`}>
        <g filter={`url(#${uid}-sh)`}>
          <rect width={w} height={h} rx={2} fill="#000" opacity={0.01} />
          <g clipPath={`url(#${uid}-clip)`}>{children}</g>
        </g>
      </g>
    </g>
  );
}

export default function ProductVisual({ product, variant }: { product: Product; variant: Variant }) {
  const uid = `pv${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const rand = rng(`${product.id}-${variant.name}`);
  const c = variant.hex;
  const accent = variant.accent ?? shade(c, -0.3);
  let art: React.ReactNode;

  switch (product.visual) {
    case "deck":
      art = <Sample uid={uid} x={65} y={72} w={270} h={250} rotate={-7}><WoodBoards w={270} h={250} color={c} rand={rand} rows={5} gap={6} ridges /></Sample>;
      break;
    case "facade":
      art = <Sample uid={uid} x={65} y={66} w={270} h={262} rotate={-4}><WoodBoards w={270} h={262} color={c} rand={rand} rows={6} gap={2} /></Sample>;
      break;
    case "panel":
      art = <FlutedPanel uid={uid} color={c} />;
      break;
    case "tube":
      art = <Tubes uid={uid} color={c} rand={rand} />;
      break;
    case "clips":
      art = <Clips uid={uid} />;
      break;
    case "wave":
      art = <Sample uid={uid} x={80} y={56} w={240} h={290} rotate={-3}><Wave w={240} h={290} color={c} /></Sample>;
      break;
    case "tile-marble":
      art = (
        <Sample uid={uid} x={70} y={64} w={260} h={260}>
          <defs>
            <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".45" />
              <stop offset=".4" stopColor="#fff" stopOpacity="0" />
              <stop offset=".8" stopColor="#fff" stopOpacity=".08" />
            </linearGradient>
          </defs>
          <MarbleVeins w={260} h={260} base={c} accent={accent} rand={rand} blurId={`${uid}-blur`} />
          <Grout w={260} h={260} cols={2} rows={1} color={groutFor(c)} />
          <rect width={260} height={260} fill={`url(#${uid}-gloss)`} />
        </Sample>
      );
      break;
    case "tile-cement":
      art = (
        <Sample uid={uid} x={70} y={64} w={260} h={260}>
          <Mottle w={260} h={260} base={c} uid={uid} strength={0.7} />
          <Grout w={260} h={260} cols={2} rows={2} color={groutFor(c)} />
        </Sample>
      );
      break;
    case "tile-stone":
      art = (
        <Sample uid={uid} x={70} y={64} w={260} h={260}>
          <Mottle w={260} h={260} base={c} uid={uid} coarse={0.03} fine={0.6} strength={1.4} />
          <Grout w={260} h={260} cols={2} rows={2} color={groutFor(c)} />
        </Sample>
      );
      break;
    case "tile-terrazzo":
      art = (
        <Sample uid={uid} x={70} y={64} w={260} h={260}>
          <Terrazzo w={260} h={260} base={c} accent={accent} rand={rand} />
          <Grout w={260} h={260} cols={2} rows={2} color={groutFor(c)} />
        </Sample>
      );
      break;
    case "tile-wood":
      art = (
        <Sample uid={uid} x={70} y={64} w={260} h={260} rotate={-5}>
          <WoodBoards w={260} h={260} color={c} rand={rand} rows={6} gap={2} stagger gapColor={shade(c, 0.35)} />
        </Sample>
      );
      break;
    case "sack":
      art = <Sack uid={uid} product={product} variant={variant} />;
      break;
    case "bucket":
      art = <Bucket uid={uid} product={product} variant={variant} />;
      break;
    case "gallon":
      art = (
        <g>
          <CanDefs uid={uid} />
          <Floor id={`${uid}-fl`} rx={110} />
          <Can uid={uid} label={product.label} size={product.size} variant={variant} />
        </g>
      );
      break;
    case "kit":
      art = (
        <g>
          <CanDefs uid={uid} />
          <Floor id={`${uid}-fl`} rx={150} />
          <Can uid={uid} label={product.label} size={product.size} variant={variant} transform="translate(160 338) scale(.95) translate(-200 -330)" />
          <Can uid={uid} label="PARTE B" size="B" variant={{ name: "Catalizador", hex: "#c8c8c8" }} transform="translate(282 340) scale(.68) translate(-200 -330)" />
        </g>
      );
      break;
  }

  return (
    <svg className="pv" viewBox="0 0 400 400" role="img" aria-label={`${product.name} — ${variant.name}`}>
      {art}
    </svg>
  );
}

/* Tablero de materiales del hero: cuatro muestras sobre retícula de plano. */
export function MaterialBoard() {
  const uid = `mb${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const rand = rng("material-board");
  const swatches: { x: number; y: number; r: number; label: string; node: React.ReactNode }[] = [
    { x: 34, y: 40, r: -6, label: "WPC · TECA", node: <WoodBoards w={200} h={200} color="#8a5a3b" rand={rand} rows={5} gap={5} ridges /> },
    {
      x: 250, y: 22, r: 4, label: "PORCELÁNICO · CALACATTA",
      node: <><MarbleVeins w={200} h={200} base="#f2efe9" accent="#b59b72" rand={rand} blurId={`${uid}-blur`} /><Grout w={200} h={200} cols={1} rows={1} color="#ddd8cf" /></>,
    },
    { x: 46, y: 262, r: 3, label: "MORTERO · GRIS", node: <Mottle w={200} h={200} base="#9b9a96" uid={uid} strength={0.7} /> },
    { x: 262, y: 246, r: -3, label: "PINTURA · SALVIA", node: <PaintSurface w={200} h={200} color="#8f9d84" rand={rand} /> },
  ];
  return (
    <svg className="material-board" viewBox="0 0 500 500" role="img" aria-label="Muestras de WPC, porcelánico, mortero y pintura">
      <defs>
        <Shadow id={`${uid}-sh`} dy={18} blur={16} opacity={0.5} />
        {swatches.map((_, i) => (
          <clipPath id={`${uid}-c${i}`} key={i}><rect width={200} height={200} rx={2} /></clipPath>
        ))}
      </defs>
      {swatches.map((s, i) => (
        <g key={s.label} transform={`translate(${s.x} ${s.y}) rotate(${s.r} 100 100)`}>
          <g filter={`url(#${uid}-sh)`}>
            <rect width={200} height={200} fill="#000" opacity={0.01} />
            <g clipPath={`url(#${uid}-c${i})`}>{s.node}</g>
          </g>
          <g transform="translate(10 172)">
            <rect width={s.label.length * 6.6 + 16} height={20} rx={3} fill="#ffffff" />
            <text x={8} y={14} fontSize={9} fontWeight={700} letterSpacing={1.2} fill="#303030">{s.label}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}
