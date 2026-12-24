// Le premier écran et la suite : 22 petites tâches en vrac sur une table, que le défilement range, règle, puis réduit à une seule décision.
const ok = '<svg class="ico"><use href="#i-ok"/></svg>';
const msg = t => ['c-msg', t, 0], app = t => ['c-app', `<svg class="ico"><use href="#i-tel"/></svg>${t}`, 0];
const fac = (t, p) => ['c-fac', `<b><span>${t}</span><span>${p}</span></b><hr><hr>`, 1], mail = (l, t, s) => ['c-mail', `<i>${l}</i><b>${t}</b><span>${s}</span>`, 1], stk = (t, s) => ['c-stk', `${t}<u>${s}</u>`, 1];
const rdv = (j, n, t) => ['c-rdv', `<b><small>${j}</small>${n}</b><span>${t}</span>`, 2];
const CARTES = [
  msg('Vous êtes ouverts lundi ?'), fac('Facture 0147', '312 €'), rdv('sam.', 14, '20 h, 6 personnes'), msg('Où est mon colis ?'), mail('G', 'Devis Girard', 'Toujours sans réponse'), rdv('mar.', 17, 'Mme Costa, 9 h 30'),
  app('Appel manqué, 12 h 40'), stk('Bougie figuier', 'Il en reste 2'), rdv('jeu.', 19, 'Chantier à Istres'), msg('Vous livrez à Nice ?'), fac('Facture 0148', '89 €'), rdv('ven.', 20, 'Confirmer la veille'),
  msg('Je peux avoir ma facture ?'), mail('F', 'Fournisseur', 'Commande à passer'), rdv('lun.', 23, 'Rappeler M. Petit'), msg('C’est combien, un devis ?'), fac('Relance 0139', '640 €'), rdv('mer.', 25, 'Déplacer à 15 h'),
  msg('Vous avez une table pour 6 ?'), mail('A', 'Avis client', 'À demander'), rdv('sam.', 28, 'Table 8, 21 h'),
  ['c-dec', '<b>Rembourser Mme Morel ?</b><p>34 €, colis arrivé cassé.</p><span>Oui</span><span>Non</span>', 3]
];
export function table({ gsap, ScrollTrigger, calme }) {
  const $ = s => document.querySelector(s), scene = $('#scene'), boite = $('.cartes'), n = CARTES.length;
  boite.innerHTML = CARTES.map(([c, h, g], i) => `<div class="carte" style="--i:${i}"><div class="${c}">${h}${g < 3 ? `<span class="fait">${ok}</span>` : ''}</div></div>`).join('');
  const cartes = [...boite.children], faits = cartes.map(c => c.querySelector('.fait')).filter(Boolean), rangs = [...document.querySelectorAll('.rangs span')], pas = [...document.querySelectorAll('.pas')], chiffre = $('.compte span');
  // Hasard toujours identique : la même table à chaque visite.
  const h = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const rangDe = CARTES.map(([, , g], i) => CARTES.slice(0, i).filter(c => c[2] === g).length), der = n - 1;
  let m; // mesures de l'écran
  const mesurer = () => {
    const W = boite.clientWidth, H = boite.clientHeight, petit = W < 900, L = 230;
    const z = petit ? { g: 14, h: H * .47, l: W - 28, b: H - 18 } : { g: W * .42, h: H * .17, l: W * .54, b: H * .95 };
    const col = z.l / 3, e = Math.min(petit ? .62 : 1.12, col / (L * (petit ? 1.06 : 1.1)));
    m = { W, H, petit, z, col, e, libre: $('.pied-accroche').getBoundingClientRect().bottom - scene.getBoundingClientRect().top };
  };
  mesurer();
  const X = x => x - m.W / 2, Y = y => y - m.H / 2;
  // En vrac sur la table, en bas du premier écran. Les plus proches sont plus grandes.
  const vrac = k => {
    const i = (k * 13 + 5) % n;
    const lignes = m.petit ? 4 : 3, l = i % lignes, parLigne = Math.ceil(n / lignes), c = Math.floor(i / lignes), haut = Math.min(m.libre + (m.petit ? 88 : 118), m.H * .9), p = l / (lignes - 1);
    return { x: X((c + .5 + (h(i, 1) - .5) * .5 + (l % 2 ? .3 : -.1)) / parLigne * m.W * (1.02 + p * .16)), y: Y(haut + (m.H * 1.02 - haut) * p + (h(i, 10) - .5) * (m.petit ? 34 : 70)), rotationX: 50, rotationZ: (h(i, 2) - .5) * 46, scale: (m.petit ? .5 : .74) + p * (m.petit ? .16 : .34) };
  };
  // La table se redresse : tout nous arrive dessus.
  const bazar = i => { const cols = m.petit ? 4 : 5, c = i % cols, l = Math.floor(i / cols), nl = Math.ceil(n / cols); return { x: X(m.z.g + (c + .5 + (h(i, 3) - .5) * .55) / cols * m.z.l), y: Y(m.z.h + (l + .4 + (h(i, 4) - .5) * .5) / nl * (m.z.b - m.z.h)), rotationX: 0, rotationZ: (h(i, 5) - .5) * 40, scale: m.e * (.88 + h(i, 6) * .2) }; };
  const pasV = () => (m.z.b - m.z.h - 40) / 7.6;
  const range = i => { const g = CARTES[i][2]; if (g === 3) return { x: X(m.z.g + m.z.l / 2), y: Y(m.H * 1.25), rotationZ: 0, scale: m.e }; return { x: X(m.z.g + (g + .5) * m.col), y: Y(m.z.h + 40 + (rangDe[i] + .55) * pasV()), rotationZ: 0, scale: m.e }; };
  const tas = i => ({ x: X(m.z.g + m.z.l * (m.petit ? .5 : .84)) + (h(i, 7) - .5) * 10, y: Y(m.petit ? m.z.b - 34 : m.z.b - 110) + (h(i, 8) - .5) * 14, rotationZ: (h(i, 9) - .5) * 16, scale: m.e * (m.petit ? .55 : .85) });
  const f = fn => { const cles = ['x', 'y', 'rotationX', 'rotationZ', 'scale'], o = {}; for (const c of cles) if (fn(0)[c] !== undefined) o[c] = i => fn(i)[c]; return o; };

  gsap.set(cartes, { transformPerspective: 1100, ...f(vrac), zIndex: i => i === der ? 40 : i % 3 + 1 });
  if (calme) { document.documentElement.classList.add('prete'); return; }
  gsap.set(faits, { opacity: 0, scale: 0 });
  gsap.set('.recit', { autoAlpha: 0 }); gsap.set(rangs, { xPercent: -50 });

  const compte = { v: n };
  const t = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: .5, invalidateOnRefresh: true, onRefreshInit: mesurer } });
  const texte = (k, d, a) => { t.fromTo(pas[k], { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 4, ease: 'power2.out' }, d); if (a) t.to(pas[k], { autoAlpha: 0, y: -26, duration: 3, ease: 'power2.in', immediateRender: false }, a); };
  t.to('.accroche', { y: () => -m.H * .55, duration: 14, ease: 'power1.in' }, 0).to('.accroche', { autoAlpha: 0, duration: 7 }, 4)
    .fromTo(cartes, f(vrac), { ...f(bazar), duration: 14, ease: 'power2.inOut', stagger: { amount: 4, from: 'random' }, immediateRender: false }, 0)
    .to('.recit', { autoAlpha: 1, duration: 2 }, 13);
  texte(0, 14, 29); texte(1, 33, 48); texte(2, 52, 69); texte(3, 73);
  t.to(cartes, { ...f(range), duration: 9, ease: 'power3.inOut', stagger: { amount: 7 } }, 31)
    .set(cartes, { zIndex: i => i === der ? 40 : rangDe[i] + 1 }, 36)
    .fromTo(rangs.slice(0, 3), { x: i => m.z.g + (i + .5) * m.col, y: () => m.z.h - 6, opacity: 0 }, { opacity: 1, duration: 4 }, 42)
    .to(faits, { opacity: 1, scale: 1, duration: 1.4, ease: 'back.out(3)', stagger: { amount: 14 } }, 51)
    .to(compte, { v: 1, duration: 15.4, snap: { v: 1 }, onUpdate: () => { const v = Math.round(compte.v); if (chiffre.textContent !== '' + v) { chiffre.textContent = v; $('.compte small').textContent = v > 1 ? 'choses à faire' : 'chose à décider'; } } }, 51)
    .to(rangs.slice(0, 3), { opacity: 0, duration: 3 }, 69)
    .to(cartes.slice(0, der), { ...f(tas), duration: 9, ease: 'power3.inOut', stagger: { amount: 4 } }, 69)
    .to(cartes[der], { x: () => X(m.petit ? m.W / 2 : m.z.g + m.z.l * .42), y: () => Y(m.petit ? m.z.h + (m.z.b - m.z.h) * .36 : m.H * .5), rotationZ: -3, scale: () => m.petit ? 1.18 : 1.75, duration: 11, ease: 'back.out(1.2)' }, 74)
    .fromTo(rangs[3], { x: () => m.z.g + m.z.l * (m.petit ? .5 : .84), y: () => m.z.b - (m.petit ? 2 : 22), opacity: 0 }, { opacity: 1, duration: 4 }, 82)
    .to({}, { duration: 8 }, 92);
  document.documentElement.classList.add('prete');
  document.fonts.ready.then(() => ScrollTrigger.refresh());

  // La table suit un peu la souris, seulement sur ordinateur.
  if (matchMedia('(hover:hover) and (min-width:900px)').matches) {
    const x = gsap.quickTo(boite, 'x', { duration: .9, ease: 'power3' }), y = gsap.quickTo(boite, 'y', { duration: .9, ease: 'power3' });
    $('.table').addEventListener('pointermove', e => { x((e.clientX / innerWidth - .5) * -26); y((e.clientY / innerHeight - .5) * -14); }, { passive: true });
  }
}
