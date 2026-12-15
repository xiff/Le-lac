// Visuels prêts à publier pour Instagram et TikTok, générés depuis les vraies données du site (aucune image IA nouvelle).
// node scripts/social.mjs eau                → social/out/AAAA-MM-JJ-eau.png (story 1080×1920, eau du matin) + légende .txt
// node scripts/social.mjs carrousel <slug>  → social/out/<slug>-1..N.png (1080×1350, d'après un article du blog) + légende .txt
// Rendu par le Chromium de Playwright (préinstallé dans les sessions cloud ; ailleurs : npx playwright install chromium).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // require : trouve aussi le Playwright installé globalement

const RACINE = new URL('..', import.meta.url), OUT = new URL('social/out/', RACINE);
const BASE = RACINE.href; // pour que polices et illustrations se chargent en file://
const CSS = `@font-face{font-family:"Young Serif";src:url(fonts/young-serif-latin-400-normal.woff2)}@font-face{font-family:Onest;src:url(fonts/onest-latin-wght-normal.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}html,body{height:100%}body{background:#f5efe3;color:#10292f;font-family:Onest;overflow:hidden}
h1,h2,.chiffre{font-family:"Young Serif";font-weight:400}.pied{position:absolute;left:80px;right:80px;bottom:70px;display:flex;justify-content:space-between;font-size:34px;color:#0d4a5c}
.pied b{color:#10292f}.jaune{color:#f2b84b}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const texte = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

async function rendre(pages, l, h) {
  mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: l, height: h } });
  for (const [nom, corps] of pages) {
    writeFileSync(new URL('social/.rendu.html', RACINE), `<!doctype html><meta charset="utf-8"><base href="${BASE}"><style>${CSS}</style>${corps}`);
    await p.goto(new URL('social/.rendu.html', RACINE).href); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: new URL(nom, OUT).pathname });
  }
  await b.close();
}

// Plages connues sur plusieurs lacs ; valeur du modèle la plus proche de maintenant.
const VITRINE = ['bains-des-paquis', 'lausanne-vidy', 'vevey', 'neuchatel-jeunes-rives', 'bienne-plage', 'zurich-mythenquai', 'lucerne-lido', 'lido-di-lugano'];
export function eauDuJour(eau, spots, maintenant = Date.now()) {
  return VITRINE.map((id) => {
    const s = eau.spots[id], nom = spots.find((x) => x.id === id)?.nom;
    if (!s || !nom) return null;
    let i = 0; s.t.forEach((t, k) => { if (Math.abs(Date.parse(t) - maintenant) < Math.abs(Date.parse(s.t[i]) - maintenant)) i = k; });
    return s.v[i] == null ? null : { nom, t: Math.round(s.v[i] * 10) / 10 };
  }).filter(Boolean);
}

async function eau() {
  const { SPOTS } = await import(new URL('spots.js', RACINE)), data = JSON.parse(readFileSync(new URL('eau.json', RACINE)));
  const liste = eauDuJour(data, SPOTS), jour = new Date().toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Zurich' });
  const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });
  await rendre([[`${date}-eau.png`, `<div style="height:520px;background:url(blog/img/ia/bise.jpg) center/cover"></div>
<div style="padding:60px 80px"><p style="font-size:40px;color:#0f6b80">${esc(jour)}</p><h1 style="font-size:92px;line-height:1.05;margin:10px 0 24px">L’eau ce matin</h1>
${liste.map((x) => `<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #0d4a5c22;padding:12px 0"><span style="font-size:40px">${esc(x.nom)}</span><span class="chiffre" style="font-size:64px;color:#0d4a5c">${x.t.toFixed(1)}<span style="font-size:36px"> °C</span></span></div>`).join('')}
<p style="font-size:30px;margin-top:26px;color:#0d4a5c">Eau à 70 cm, modèle Alplakes (Eawag)</p></div>
<div class="pied"><span>Ta plage : <b>monlac.ch</b></span><span class="jaune">≈</span></div>`]], 1080, 1920);
  writeFileSync(new URL(`${date}-eau.txt`, OUT), `L’eau ce matin dans les lacs suisses 🌊\n\n${liste.map((x) => `${x.nom} : ${x.t.toFixed(1)} °C`).join('\n')}\n\nEau à 70 cm, modèle Alplakes de l’Eawag. 220 plages, mise à jour toutes les 3 h : lien en bio (monlac.ch).\n\n#lacleman #baignade #bainfroid #suisse #monlac`);
  console.log(`social/out/${date}-eau.png`, liste);
}

async function carrousel(slug) {
  const { ARTICLES } = await import(new URL('scripts/articles.mjs', RACINE)), a = ARTICLES.find((x) => x.slug === slug);
  if (!a) throw new Error(`article inconnu : ${slug}`);
  const f = a.fr, sections = [...f.html('fr').matchAll(/<h2>(.*?)<\/h2>\s*([\s\S]*?)(?=<h2>|$)/g)].map(([, h, c]) => [texte(h), texte(c).split(/(?<=[.!?])\s/)[0]]).slice(0, 4);
  const pages = [[`${slug}-1.png`, `<div style="height:820px;background:url(${a.image}) center/cover"></div><div style="padding:56px 80px"><h1 style="font-size:66px;line-height:1.1">${esc(f.titre)}</h1></div><div class="pied"><span><b>monlac.ch</b></span><span>glisse →</span></div>`],
    ...sections.map(([h, c], i) => [`${slug}-${i + 2}.png`, `<div style="padding:110px 80px"><p class="chiffre" style="font-size:120px;color:#f2b84b">${i + 1}</p><h2 style="font-size:64px;line-height:1.1;margin:20px 0 40px;color:#0d4a5c">${esc(h)}</h2><p style="font-size:44px;line-height:1.4">${esc(c)}</p></div><div class="pied"><span><b>monlac.ch</b></span><span>${i + 2}/${sections.length + 2}</span></div>`]),
    [`${slug}-${sections.length + 2}.png`, `<div style="height:100%;background:#0d4a5c;color:#f5efe3;padding:200px 80px"><h2 style="font-size:78px;line-height:1.1">Tout l’article, avec les sources</h2><p style="font-size:46px;margin-top:50px">monlac.ch/blog</p><p style="font-size:40px;margin-top:30px;color:#f2b84b">Et l’eau de ta plage, toutes les 3 h : lien en bio</p></div>`]];
  await rendre(pages, 1080, 1350);
  writeFileSync(new URL(`${slug}.txt`, OUT), `${f.titre}\n\n${texte(f.bref).split(/(?<=[.!?])\s/).slice(0, 2).join(' ')}\n\nTout l’article (et ses sources) : lien en bio → monlac.ch/blog\n\n#lacsuisse #baignade #monlac`);
  console.log(`${pages.length} images : social/out/${slug}-*.png`);
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'eau') await eau(); else if (cmd === 'carrousel') await carrousel(arg);
else if (cmd) console.log('usage : node scripts/social.mjs eau | carrousel <slug>');
