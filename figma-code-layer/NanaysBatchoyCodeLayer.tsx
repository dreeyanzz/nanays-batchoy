import React, { useEffect, useState } from 'react';

const ASSET_BASE = 'https://nanays-batchoy.vercel.app/assets';

type Category = 'all' | 'batchoy' | 'canton' | 'addons';

interface Dish {
  code: string;
  name: string;
  price: number;
  category: Exclude<Category, 'all'>;
  subtitle: string;
  desc: string;
  img?: string;
}

const DISHES: Dish[] = [
  {
    code: 'B1',
    name: 'Special Batchoy',
    price: 95,
    category: 'batchoy',
    subtitle: 'Hot Broth · Best Seller',
    desc: 'Miki noodles, rich pork broth, sliced pork, liver, crushed chicharon, toasted garlic, and egg.',
    img: `${ASSET_BASE}/batchoy-bowl.jpg`,
  },
  {
    code: 'C1',
    name: 'Bulalo Canton Toppings',
    price: 115,
    category: 'canton',
    subtitle: 'Signature · Mandaue Icon',
    desc: 'Savory canton piled high with shredded bulalo beef, ground chicharon, house coleslaw, and egg.',
    img: `${ASSET_BASE}/canton-egg.jpg`,
  },
  {
    code: 'B2',
    name: 'Super Batchoy',
    price: 125,
    category: 'batchoy',
    subtitle: 'Hot Broth · Heavy',
    desc: 'Extra-large bowl with double pork, double crushed chicharon, extra noodles, and egg.',
    img: `${ASSET_BASE}/barkada-spread.jpg`,
  },
  {
    code: 'C2',
    name: 'Double Canton + Bulalo',
    price: 145,
    category: 'canton',
    subtitle: 'Canton · Loaded',
    desc: 'Two servings of canton noodles buried under generous shredded bulalo, chicharon, and coleslaw.',
    img: `${ASSET_BASE}/canton-pair.jpg`,
  },
  {
    code: 'B4',
    name: 'Batchoy + Puso Combo',
    price: 110,
    category: 'batchoy',
    subtitle: 'Hot Broth · 2AM Favorite',
    desc: 'Special Batchoy served with fresh hanging puso to soak up every last drop of broth.',
    img: `${ASSET_BASE}/hanging-puso.jpg`,
  },
  {
    code: 'C4',
    name: 'Spicy Chili-Garlic Canton',
    price: 120,
    category: 'canton',
    subtitle: 'Canton · Spicy',
    desc: 'Bulalo Canton tossed with house chili-garlic oil and cabbage for extra late-night heat.',
    img: `${ASSET_BASE}/canton-soda.jpg`,
  },
  {
    code: 'A1',
    name: 'Extra Crushed Chicharon',
    price: 25,
    category: 'addons',
    subtitle: 'Add-On',
    desc: 'A generous scoop of crisp golden pork cracklings.',
  },
  {
    code: 'A2',
    name: 'Steamed Puto (2 pcs)',
    price: 20,
    category: 'addons',
    subtitle: 'Add-On',
    desc: 'Soft, slightly sweet rice cakes — the classic batchoy sidekick.',
  },
  {
    code: 'D1',
    name: 'Ice-Cold Softdrink / Iced Tea',
    price: 30,
    category: 'addons',
    subtitle: 'Drink',
    desc: 'Coke, Sprite, Royal, Mountain Dew, or bottled iced tea.',
  },
];

const TRAY_ITEMS = [
  { code: 'B1', sub: 'Hot Pork Broth · ₱95', name: 'Special Batchoy with Egg & Chicharon', img: `${ASSET_BASE}/batchoy-bowl.jpg` },
  { code: 'C1', sub: 'Mandaue Icon · ₱115', name: 'Bulalo Canton Toppings + Egg', img: `${ASSET_BASE}/canton-egg.jpg` },
  { code: 'B4', sub: '2AM Favorite · ₱110', name: 'Special Batchoy + Puso / Siomai', img: `${ASSET_BASE}/barkada-spread.jpg` },
  { code: 'C2', sub: 'Heavy Meal · ₱145', name: 'Double Canton Loaded with Bulalo', img: `${ASSET_BASE}/canton-overhead.jpg` },
];

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=Space+Mono:wght@400;700&display=swap');

.nb-root {
  --cream: #F1EEE3;
  --white: #FFFFFF;
  --black: #000000;
  --charcoal: #1D1C1A;
  --red: #CC1118;
  --red-dark: #8E0E13;
  --yellow: #F8CA1B;
  --yellow-hover: #E5B70E;
  --border: #C7C1B2;
  --muted: #4A4640;
  --font-display: 'Chakra Petch', system-ui, sans-serif;
  --font-body: 'Open Sans', system-ui, sans-serif;
  --font-mono: 'Space Mono', ui-monospace, monospace;

  background: var(--cream);
  color: var(--black);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.55;
  width: 100%;
  overflow-x: hidden;
  position: relative;
}
.nb-root *, .nb-root *::before, .nb-root *::after { box-sizing: border-box; }
.nb-root img { display: block; max-width: 100%; height: auto; }
.nb-root a { color: inherit; text-decoration: none; }
.nb-container { width: min(100% - 2.5rem, 1220px); margin-inline: auto; }

.nb-ticker {
  background: var(--black); color: var(--cream);
  font-family: var(--font-mono); font-size: 11px; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase;
  overflow: hidden; padding: 10px 16px;
}
.nb-ticker-marquee {
  display: flex; width: max-content;
  animation: nb-marquee 26s linear infinite;
}
.nb-ticker:hover .nb-ticker-marquee { animation-play-state: paused; }
.nb-ticker-track { display: flex; align-items: center; gap: 24px; padding-right: 24px; white-space: nowrap; }
.nb-sep { opacity: 0.45; }
@keyframes nb-marquee { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }

.nb-header { background: var(--cream); padding: 18px 0; }
.nb-header-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.nb-brand { display: inline-flex; align-items: center; gap: 10px; }
.nb-seal {
  width: 56px; height: 56px; border: 2.5px solid var(--black);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-family: var(--font-display); font-weight: 700; font-size: 17px; line-height: 0.95;
  background: var(--cream); transition: transform 0.25s ease, background-color 0.2s ease;
}
.nb-brand:hover .nb-seal { transform: rotate(-6deg) scale(1.05); background: var(--yellow); }
.nb-stack { display: flex; flex-direction: column; font-family: var(--font-display); font-weight: 700; font-size: 17px; line-height: 1.02; letter-spacing: 0.04em; }
.nb-nav { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.nb-nav a { font-family: var(--font-display); font-weight: 700; font-size: 15px; transition: color 0.15s ease; }
.nb-nav a:hover, .nb-nav .nb-accent { color: var(--red); }

.nb-btn-yellow {
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--yellow); color: var(--black); border: 2px solid var(--black);
  border-radius: 6px; font-family: var(--font-display); font-weight: 700; font-size: 16px;
  padding: 11px 22px; cursor: pointer; box-shadow: 0 2px 0 var(--black);
  transition: transform 0.15s ease, background-color 0.15s ease;
}
.nb-btn-yellow:hover { background: var(--yellow-hover); transform: translateY(-2px); }
.nb-tilt-l { transform: rotate(-3deg); }
.nb-tilt-r { transform: rotate(3deg); }

.nb-btn-outline {
  display: inline-flex; align-items: center; justify-content: center;
  background: transparent; color: var(--white); border: 2px solid var(--white);
  border-radius: 5px; font-family: var(--font-display); font-weight: 700; font-size: 15px;
  padding: 9px 20px; cursor: pointer; transition: all 0.15s ease;
}
.nb-btn-outline:hover { background: var(--white); color: var(--red); }

.nb-code {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 44px; height: 44px; padding: 0 6px;
  background: var(--red-dark); color: var(--white);
  font-family: var(--font-display); font-weight: 700; font-size: 18px;
}
.nb-code-sm { min-width: 34px; height: 30px; font-size: 14px; }

.nb-wave { height: 16px; width: 100%; background-repeat: repeat-x; background-size: 48px 16px; }
.nb-wave-top-red { background-color: var(--cream); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='16' viewBox='0 0 48 16'%3E%3Cpath d='M0 16 L0 8 Q12 0 24 8 T48 8 L48 16 Z' fill='%23CC1118'/%3E%3C/svg%3E"); }
.nb-wave-bot-red { background-color: var(--cream); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='16' viewBox='0 0 48 16'%3E%3Cpath d='M0 0 L0 8 Q12 16 24 8 T48 8 L48 0 Z' fill='%23CC1118'/%3E%3C/svg%3E"); }
.nb-wave-top-dark { background-color: var(--cream); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='16' viewBox='0 0 48 16'%3E%3Cpath d='M0 16 L0 8 Q12 0 24 8 T48 8 L48 16 Z' fill='%231D1C1A'/%3E%3C/svg%3E"); }
.nb-wave-bot-dark { background-color: var(--cream); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='16' viewBox='0 0 48 16'%3E%3Cpath d='M0 0 L0 8 Q12 16 24 8 T48 8 L48 0 Z' fill='%231D1C1A'/%3E%3C/svg%3E"); }
.nb-wave-top-black { background-color: var(--cream); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='16' viewBox='0 0 48 16'%3E%3Cpath d='M0 16 L0 8 Q12 0 24 8 T48 8 L48 16 Z' fill='%23000000'/%3E%3C/svg%3E"); }

.nb-hero { padding: 24px 0 56px; }
.nb-hero-grid { display: grid; grid-template-columns: 0.92fr 1.05fr 1.45fr; gap: 28px; align-items: center; }
.nb-taped { position: relative; background: var(--white); padding: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.14); transition: transform 0.3s ease; }
.nb-taped-tall { transform: rotate(-1.5deg); }
.nb-taped-tall:hover, .nb-taped-wide:hover { transform: rotate(0deg) translateY(-4px); }
.nb-taped-tall img { width: 100%; aspect-ratio: 3 / 4.4; object-fit: cover; }
.nb-taped-wide { margin-top: 28px; transform: rotate(1.5deg); }
.nb-taped-wide img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.nb-tape { position: absolute; top: -12px; left: 50%; transform: translateX(-50%) rotate(-2deg); width: 96px; height: 24px; background: rgba(226,211,146,0.85); z-index: 2; }
.nb-kicker { font-family: var(--font-display); font-weight: 700; font-size: 18px; color: var(--red-dark); margin: 0 0 6px; }
.nb-h1 { font-family: var(--font-display); font-weight: 700; font-size: clamp(44px, 4.4vw, 62px); line-height: 0.96; text-transform: uppercase; margin: 0 0 22px; }
.nb-hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }

.nb-tray {
  background: #D61A1F; border-radius: 36px; padding: 20px;
  box-shadow: inset 0 0 0 4px #B51015, inset 0 6px 14px rgba(0,0,0,0.2), 0 12px 28px rgba(0,0,0,0.18);
}
.nb-tray-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 14px; }
.nb-tray-card { background: var(--white); overflow: hidden; border: 1px solid rgba(0,0,0,0.12); display: flex; flex-direction: column; }
.nb-tray-media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; }
.nb-tray-media .nb-code { position: absolute; top: 0; left: 0; z-index: 2; }
.nb-tray-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.nb-tray-card:hover img { transform: scale(1.05); }
.nb-tray-info { padding: 11px 14px 14px; }
.nb-tray-sub { display: block; font-family: var(--font-display); font-weight: 700; font-size: 12px; color: var(--red-dark); margin-bottom: 3px; }
.nb-tray-name { display: block; font-family: var(--font-display); font-weight: 700; font-size: 15px; line-height: 1.2; }

.nb-band-red { background: var(--red); color: var(--white); }
.nb-press-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); padding: 56px 0; }
.nb-press-col { padding: 0 22px; text-align: center; border-right: 1px dashed rgba(255,255,255,0.45); }
.nb-press-col:last-child { border-right: none; }
.nb-press-col h3 { font-family: var(--font-display); font-weight: 700; font-size: 24px; line-height: 1.05; margin: 0 0 12px; }
.nb-press-col p { margin: 0; font-size: 14px; color: rgba(255,255,255,0.92); }

.nb-quote-sec { padding: 72px 0; }
.nb-quote-box { position: relative; max-width: 920px; margin: 0 auto; text-align: center; padding: 0 56px; }
.nb-qmark { position: absolute; top: -12px; font-family: Georgia, serif; font-size: 88px; line-height: 1; color: var(--red); font-weight: 700; }
.nb-qmark-l { left: 0; }
.nb-qmark-r { right: 0; }
.nb-quote-text { margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(26px, 3.2vw, 40px); line-height: 1.3; text-transform: uppercase; }
.nb-quote-auth { margin: 20px 0 0; color: var(--muted); }

.nb-band-dark { background: var(--charcoal); color: var(--cream); }
.nb-story-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; align-items: center; padding: 72px 0; }
.nb-h2 { font-family: var(--font-display); font-weight: 700; font-size: clamp(34px, 4vw, 50px); line-height: 1.02; text-transform: uppercase; margin: 0; }
.nb-h2-cream { color: var(--cream); }
.nb-story-p { color: #D8D2C7; margin: 16px 0; font-size: 15px; line-height: 1.65; }

.nb-menu-sec { padding: 72px 0; }
.nb-menu-head { text-align: center; max-width: 720px; margin: 0 auto 40px; }
.nb-menu-sub { font-family: var(--font-display); font-weight: 700; font-size: 20px; margin: 8px 0 12px; }
.nb-filters { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.nb-pill {
  font-family: var(--font-display); font-weight: 700; font-size: 14px; text-transform: uppercase;
  padding: 8px 16px; border: 2px solid var(--black); border-radius: 5px;
  background: var(--white); color: var(--black); cursor: pointer;
}
.nb-pill.active { background: var(--black); color: var(--cream); }

.nb-dish-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); border-top: 1.5px solid var(--border); border-left: 1.5px solid var(--border); }
.nb-dish { background: var(--white); border-right: 1.5px solid var(--border); border-bottom: 1.5px solid var(--border); display: flex; flex-direction: column; }
.nb-dish-top { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid #EAE5DA; }
.nb-dish-top .nb-code { position: absolute; top: 0; left: 0; z-index: 2; }
.nb-dish-top img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.nb-dish:hover .nb-dish-top img { transform: scale(1.05); }
.nb-dish-body { padding: 18px 20px 20px; display: flex; flex-direction: column; flex: 1; }
.nb-dish-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.nb-dish-cat { font-family: var(--font-display); font-weight: 700; font-size: 13px; color: var(--red-dark); }
.nb-dish-price { font-family: var(--font-mono); font-weight: 700; font-size: 16px; }
.nb-dish-title { font-family: var(--font-display); font-weight: 700; font-size: 22px; line-height: 1.15; margin: 0 0 8px; }
.nb-dish-desc { margin: 0 0 16px; font-size: 14px; color: var(--muted); flex: 1; }
.nb-note-btn {
  align-self: flex-start; font-family: var(--font-mono); font-size: 12px; font-weight: 700;
  padding: 6px 12px; border: 1.5px solid var(--black); border-radius: 4px;
  background: var(--cream); color: var(--black); cursor: pointer;
}
.nb-note-btn.added { background: var(--red-dark); border-color: var(--red-dark); color: var(--white); }

.nb-pairings { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 40px; padding: 48px 0 64px; }
.nb-pair-col { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nb-pair-frame { width: 82%; border: 4px solid var(--white); overflow: hidden; box-shadow: 0 10px 24px rgba(0,0,0,0.22); }
.nb-pair-frame img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.nb-pair-col h3 { font-family: var(--font-display); font-weight: 700; font-size: 26px; margin: 0; }
.nb-pair-col p { margin: 0; font-size: 14px; max-width: 30ch; color: rgba(255,255,255,0.92); }

.nb-visit { padding: 72px 0; }
.nb-visit-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 48px; align-items: stretch; }
.nb-info-list { border-top: 2px solid var(--black); margin: 24px 0 28px; }
.nb-info-row { display: grid; grid-template-columns: 110px 1fr; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--border); }
.nb-info-label { font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--muted); }
.nb-map { border: 2.5px solid var(--black); border-radius: 8px; overflow: hidden; min-height: 360px; box-shadow: 6px 6px 0 var(--black); }
.nb-map iframe { width: 100%; height: 100%; min-height: 360px; border: 0; display: block; }

.nb-order-bar {
  position: sticky; bottom: 0; z-index: 50;
  background: var(--black); color: var(--cream);
  border-top: 3px solid var(--yellow); padding: 12px 0;
}
.nb-order-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }

.nb-footer { background: var(--black); color: var(--cream); }
.nb-footer-banner { position: relative; height: 240px; overflow: hidden; }
.nb-footer-banner img { width: 100%; height: 100%; object-fit: cover; opacity: 0.55; }
.nb-footer-fade { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.25), #000 95%); }
.nb-footer-main { padding: 24px 0 44px; text-align: center; font-family: var(--font-mono); font-size: 12px; color: #9C968E; }
.nb-footer-bar { background: var(--cream); color: var(--black); padding: 16px 0; }

@media (max-width: 960px) {
  .nb-hero-grid, .nb-story-grid, .nb-visit-grid, .nb-pairings { grid-template-columns: 1fr; }
  .nb-hero-left { display: none; }
  .nb-press-grid, .nb-dish-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
  .nb-press-col { border-right: none; }
}
@media (max-width: 640px) {
  .nb-tray-grid, .nb-press-grid, .nb-dish-grid { grid-template-columns: 1fr; }
  .nb-nav { display: none; }
}
`;

export default function NanaysBatchoyCodeLayer() {
  const [filter, setFilter] = useState<Category>('all');
  const [order, setOrder] = useState<Record<string, number>>({});
  const [statusCopy, setStatusCopy] = useState('OPEN DAILY · 3PM – 5AM');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    const isOpen = hour >= 15 || hour < 5;
    setStatusCopy(isOpen ? 'OPEN NOW · SERVING UNTIL 5:00 AM' : 'OPENS AT 3:00 PM · DAILY UNTIL 5:00 AM');
  }, []);

  const visibleDishes = filter === 'all' ? DISHES : DISHES.filter((d) => d.category === filter);

  const addDish = (code: string) => {
    setOrder((prev) => ({ ...prev, [code]: (prev[code] || 0) + 1 }));
  };

  const orderEntries = Object.entries(order)
    .map(([code, qty]) => {
      const dish = DISHES.find((d) => d.code === code);
      return dish ? { dish, qty } : null;
    })
    .filter(Boolean) as { dish: Dish; qty: number }[];

  const totalItems = orderEntries.reduce((sum, e) => sum + e.qty, 0);
  const totalPrice = orderEntries.reduce((sum, e) => sum + e.qty * e.dish.price, 0);

  const copyOrder = async () => {
    const lines = [
      "Nanay's Batchoy & Canton Toppings — Order Note:",
      ...orderEntries.map((e) => `- ${e.qty}x [${e.dish.code}] ${e.dish.name} (₱${e.qty * e.dish.price})`),
      `Estimated Total: ₱${totalPrice}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore in restricted sandbox
    }
  };

  return (
    <div className="nb-root" id="nb-top">
      <style>{STYLES}</style>

      {/* Top Marquee Ticker */}
      <div className="nb-ticker">
        <div className="nb-ticker-marquee">
          {[0, 1].map((dup) => (
            <div className="nb-ticker-track" key={dup} aria-hidden={dup === 1}>
              <span>HOT BROTH ALL NIGHT</span>
              <span className="nb-sep">::</span>
              <span>{statusCopy}</span>
              <span className="nb-sep">::</span>
              <span>NO CHICHARON = NOT AS GOOD</span>
              <span className="nb-sep">::</span>
              <span>C.M. CABAHUG ST., MANDAUE CITY</span>
              <span className="nb-sep">::</span>
              <span>INIT PA, LAMI PA</span>
              <span className="nb-sep">::</span>
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="nb-header">
        <div className="nb-container nb-header-inner">
          <a href="#nb-top" className="nb-brand">
            <div className="nb-seal"><span>NA</span><span>NAY</span></div>
            <div className="nb-stack"><span>NANAY'S</span><span>BATCHOY &amp;</span><span>CANTON</span></div>
          </a>
          <nav className="nb-nav">
            <a href="#nb-menu">Menu</a>
            <a href="#nb-story">Our Story</a>
            <a href="#nb-pairings">Late-Night Combos</a>
            <a href="#nb-visit">Location</a>
            <a href="tel:+639214640645">Call Ahead</a>
            <a href="https://maps.app.goo.gl/7HSpYN5EAFhBVr2J7" target="_blank" rel="noreferrer" className="nb-accent">Get Directions!</a>
          </nav>
        </div>
      </header>

      {/* Hero Collage + Red Diner Tray */}
      <section className="nb-hero">
        <div className="nb-container nb-hero-grid">
          <div className="nb-hero-left">
            <div className="nb-taped nb-taped-tall">
              <span className="nb-tape" />
              <img src={`${ASSET_BASE}/counter-prep.jpg`} alt="Nanay's counter prep" />
            </div>
          </div>

          <div>
            <p className="nb-kicker">INIT PA, LAMI PA · MANDAUE</p>
            <h1 className="nb-h1">THE NANAY'S<br />CLASSICS</h1>
            <div className="nb-hero-btns">
              <a href="#nb-story" className="nb-btn-yellow nb-tilt-l">Our Story</a>
              <a href="#nb-menu" className="nb-btn-yellow nb-tilt-r">See Menu</a>
            </div>
            <div className="nb-taped nb-taped-wide">
              <span className="nb-tape" />
              <img src={`${ASSET_BASE}/canton-pair.jpg`} alt="Two bowls of Canton Toppings" />
            </div>
          </div>

          <div className="nb-tray">
            <div className="nb-tray-grid">
              {TRAY_ITEMS.map((item) => (
                <a href="#nb-menu" className="nb-tray-card" key={item.code}>
                  <div className="nb-tray-media">
                    <span className="nb-code">{item.code}</span>
                    <img src={item.img} alt={item.name} />
                  </div>
                  <div className="nb-tray-info">
                    <span className="nb-tray-sub">{item.sub}</span>
                    <strong className="nb-tray-name">{item.name}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Red Regulars Band */}
      <section className="nb-band-red">
        <div className="nb-wave nb-wave-top-red" />
        <div className="nb-container nb-press-grid">
          <div className="nb-press-col">
            <h3>IT PARK<br />NIGHT SHIFT</h3>
            <p>“When your shift ends at 2 AM and you need real hot soup—not fast food—everyone ends up at Nanay's.”</p>
          </div>
          <div className="nb-press-col">
            <h3>MANDAUE<br />REGULARS</h3>
            <p>“The Bulalo Canton with coleslaw sounds wild until your first bite. Instant comfort food legend on C.M. Cabahug.”</p>
          </div>
          <div className="nb-press-col">
            <h3>UCLM<br />STUDENTS</h3>
            <p>“Budget-friendly, super filling, and always steaming hot after late-night thesis sprints.”</p>
          </div>
          <div className="nb-press-col">
            <h3>CEBU<br />FOODIES</h3>
            <p>“No fancy decor, no gimmicks—just rich garlicky broth, crushed chicharon, and honest cooking until 5 AM.”</p>
          </div>
        </div>
        <div className="nb-wave nb-wave-bot-red" />
      </section>

      {/* Oversized Pull Quote */}
      <section className="nb-quote-sec">
        <div className="nb-container nb-quote-box">
          <span className="nb-qmark nb-qmark-l">“</span>
          <blockquote className="nb-quote-text">
            WOULD I PREFER TO EAT AT A FANCY HOTEL BUFFET OR THIS AT 2 IN THE MORNING?<br />
            YEAH, I'D PREFER TO EAT HERE.
          </blockquote>
          <span className="nb-qmark nb-qmark-r">”</span>
          <p className="nb-quote-auth">— Every Mandaue Night-Shift Regular</p>
        </div>
      </section>

      {/* Dark Story Section */}
      <section id="nb-story" className="nb-band-dark">
        <div className="nb-wave nb-wave-top-dark" />
        <div className="nb-container nb-story-grid">
          <div>
            <h2 className="nb-h2 nb-h2-cream">GET TO KNOW US</h2>
            <p className="nb-story-p">
              When most kitchens in Cebu turn off their stoves at 9 PM, Nanay's is just getting started. Right along C.M. Cabahug Street in Mandaue, we keep our broth pot rolling from 3 in the afternoon until 5 in the morning.
            </p>
            <p className="nb-story-p">
              <strong>The Batchoy:</strong> Slow-simmered pork broth, springy miki noodles, tender slices, toasted garlic, and a mountain of crunchy chicharon.
            </p>
            <p className="nb-story-p">
              <strong>The Canton Toppings:</strong> Our neighborhood claim to fame—savory canton loaded with shredded bulalo beef and cooled down with crisp house coleslaw.
            </p>
            <a href="#nb-visit" className="nb-btn-yellow" style={{ marginTop: 12 }}>Find us tonight →</a>
          </div>
          <div className="nb-taped" style={{ transform: 'rotate(2deg)' }}>
            <img src={`${ASSET_BASE}/storefront-night.jpg`} alt="Nanay Tessie's neon storefront at night" style={{ aspectRatio: '4 / 3', objectFit: 'cover', width: '100%' }} />
          </div>
        </div>
        <div className="nb-wave nb-wave-bot-dark" />
      </section>

      {/* Interactive Menu Grid */}
      <section id="nb-menu" className="nb-menu-sec">
        <div className="nb-container">
          <div className="nb-menu-head">
            <h2 className="nb-h2">OUR MOST POPULAR DISHES</h2>
            <p className="nb-menu-sub">MANDAUE RECIPES SO GOOD, THEY'RE FAMOUS</p>
            <p style={{ color: '#4A4640', margin: 0 }}>
              Tap <strong>+ Note</strong> on any dish to build a quick group order list for your barkada or pickup call.
            </p>
            <div className="nb-filters">
              {([
                ['all', 'All Dishes'],
                ['batchoy', 'Batchoy'],
                ['canton', 'Canton Toppings'],
                ['addons', 'Add-Ons & Drinks'],
              ] as [Category, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`nb-pill ${filter === key ? 'active' : ''}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="nb-dish-grid">
            {visibleDishes.map((dish) => {
              const qty = order[dish.code] || 0;
              return (
                <article className="nb-dish" key={dish.code}>
                  {dish.img && (
                    <div className="nb-dish-top">
                      <span className="nb-code">{dish.code}</span>
                      <img src={dish.img} alt={dish.name} />
                    </div>
                  )}
                  <div className="nb-dish-body">
                    <div className="nb-dish-meta">
                      {dish.img ? (
                        <span className="nb-dish-cat">{dish.subtitle}</span>
                      ) : (
                        <span className="nb-code nb-code-sm">{dish.code}</span>
                      )}
                      <span className="nb-dish-price">₱{dish.price}</span>
                    </div>
                    <h3 className="nb-dish-title">{dish.name}</h3>
                    <p className="nb-dish-desc">{dish.desc}</p>
                    <button
                      type="button"
                      className={`nb-note-btn ${qty > 0 ? 'added' : ''}`}
                      onClick={() => addDish(dish.code)}
                    >
                      {qty > 0 ? `Added (${qty})` : '+ Note'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Red Pairings Band */}
      <section id="nb-pairings" className="nb-band-red">
        <div className="nb-wave nb-wave-top-red" />
        <div className="nb-container" style={{ paddingTop: 48 }}>
          <h2 className="nb-h2 nb-h2-cream" style={{ textAlign: 'center' }}>HOW REGULARS ORDER AT NANAY'S</h2>
          <div className="nb-pairings">
            <div className="nb-pair-col">
              <div className="nb-pair-frame" style={{ transform: 'rotate(-2.5deg)' }}>
                <img src={`${ASSET_BASE}/hanging-puso.jpg`} alt="Hanging puso" />
              </div>
              <h3>CHICHARON + PUSO</h3>
              <p>Never order batchoy naked. Grab hanging puso straight from the counter and top up with extra crushed chicharon.</p>
              <button type="button" className="nb-btn-outline" onClick={() => addDish('B4')}>Add B4 to Note</button>
            </div>
            <div className="nb-pair-col">
              <h3>COLESLAW ON CANTON</h3>
              <p>Our signature move: hot savory bulalo canton paired with crisp shredded cabbage, hard-boiled egg, and a cold soda.</p>
              <button type="button" className="nb-btn-outline" onClick={() => addDish('C1')}>Add C1 to Note</button>
              <div className="nb-pair-frame" style={{ transform: 'rotate(2.5deg)' }}>
                <img src={`${ASSET_BASE}/canton-soda.jpg`} alt="Canton with soda" />
              </div>
            </div>
            <div className="nb-pair-col">
              <div className="nb-pair-frame" style={{ transform: 'rotate(-2.5deg)' }}>
                <img src={`${ASSET_BASE}/storefront-night.jpg`} alt="Late-night crowd" />
              </div>
              <h3>BARKADA TAKEOUT</h3>
              <p>Sending someone on a 2 AM food run for the office? Build your group note above, copy it, and call ahead so it's packed hot.</p>
              <a href="tel:+639214640645" className="nb-btn-outline">Call +63 921 464 0645</a>
            </div>
          </div>
        </div>
        <div className="nb-wave nb-wave-bot-red" />
      </section>

      {/* Find Us */}
      <section id="nb-visit" className="nb-visit">
        <div className="nb-container nb-visit-grid">
          <div>
            <h2 className="nb-h2">FIND US</h2>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#8E0E13', margin: '6px 0 0' }}>
              RIGHT ON C.M. CABAHUG STREET, MANDAUE CITY
            </p>
            <div className="nb-info-list">
              <div className="nb-info-row"><span className="nb-info-label">ADDRESS</span><strong>C.M. Cabahug Street, Mandaue City, 6014 Cebu (near UCLM)</strong></div>
              <div className="nb-info-row"><span className="nb-info-label">HOURS</span><strong>Daily · 3:00 PM – 5:00 AM</strong></div>
              <div className="nb-info-row"><span className="nb-info-label">PHONE</span><a href="tel:+639214640645" style={{ color: '#8E0E13', fontWeight: 700, textDecoration: 'underline' }}>+63 921 464 0645</a></div>
              <div className="nb-info-row"><span className="nb-info-label">DINING</span><strong>Walk-in &amp; takeout · Casual street-side seating · Peak rush 11 PM – 2 AM</strong></div>
            </div>
            <a href="https://maps.app.goo.gl/7HSpYN5EAFhBVr2J7" target="_blank" rel="noreferrer" className="nb-btn-yellow">
              Open in Google Maps
            </a>
          </div>
          <div className="nb-map">
            <iframe
              title="Nanay's Batchoy & Canton Toppings Map"
              src="https://www.google.com/maps?q=10.3251829,123.9509538&z=17&output=embed"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Sticky Order Note Bar */}
      {totalItems > 0 && (
        <aside className="nb-order-bar">
          <div className="nb-container nb-order-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="nb-code nb-code-sm">{totalItems}</span>
              <span>Order Note: {orderEntries.map((e) => `${e.qty}x ${e.dish.code}`).join(', ')}</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: '#F8CA1B' }}>₱{totalPrice}</strong>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="nb-btn-outline" onClick={() => setOrder({})}>Clear</button>
              <button type="button" className="nb-btn-yellow" onClick={copyOrder}>{copied ? 'Copied!' : 'Copy Order List'}</button>
            </div>
          </div>
        </aside>
      )}

      {/* Footer */}
      <footer className="nb-footer">
        <div className="nb-wave nb-wave-top-black" />
        <div className="nb-footer-banner">
          <img src={`${ASSET_BASE}/storefront-night.jpg`} alt="Nanay Tessie's at night" />
          <div className="nb-footer-fade" />
        </div>
        <div className="nb-container nb-footer-main">
          C.M. CABAHUG ST., MANDAUE CITY, CEBU · OPEN DAILY 3:00 PM – 5:00 AM<br />
          © NANAY'S BATCHOY &amp; CANTON TOPPINGS · CONCEPT LANDING PAGE
        </div>
        <div className="nb-footer-bar">
          <div className="nb-container nb-header-inner">
            <a href="#nb-top" className="nb-brand">
              <div className="nb-seal" style={{ width: 44, height: 44, fontSize: 14 }}><span>NA</span><span>NAY</span></div>
              <div className="nb-stack" style={{ fontSize: 14 }}><span>NANAY'S</span><span>BATCHOY &amp;</span><span>CANTON</span></div>
            </a>
            <div style={{ display: 'flex', gap: 20, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14 }}>
              <a href="#nb-menu">Menu</a>
              <a href="#nb-story">Our Story</a>
              <a href="#nb-pairings">Combos</a>
              <a href="#nb-visit">Location</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
