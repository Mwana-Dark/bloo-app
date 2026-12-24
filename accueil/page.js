// Page d'accueil de BLOO. L'ouverture est une scène 3D calculée en direct (scene.js) ; les démonstrations sont de vraies petites interfaces, sans vidéo.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { METIERS } from './metiers.js';
gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)], borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const calme = document.documentElement.classList.contains('calme'), M = '/accueil/medias/', eco = !!navigator.connection?.saveData;
const esp = s => s.replace(/(\d) h (\d)/g, '$1\u00a0h\u00a0$2').replace(/ ([?!:;»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const icone = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
// Hauteur stable d'un écran de téléphone, barre d'adresse comprise.
const sonde = Object.assign(document.createElement('i'), { ariaHidden: 'true' }); sonde.style.cssText = 'position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden'; document.body.append(sonde);
const ecran = () => sonde.offsetHeight || innerHeight;

/* ---------- Défilement : fluide à la souris, natif au doigt ---------- */
let lenis; if (!calme && matchMedia('(hover: hover) and (pointer: fine)').matches) { lenis = new Lenis({ lerp: .12 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
const poserA = y => lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' });
// Place réelle dans la page : offsetTop ignore les blocs encore décalés par leur entrée en scène.
const hautDe = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
function allerA(e) { const y = Math.max(0, hautDe(e) - (e.dataset.marge | 0)), loin = Math.abs(y - scrollY) > ecran() * 4; if (loin || calme) poserA(y); else if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const c = $(a.getAttribute('href')); if (!c) return; e.preventDefault(); fermerMenu(); allerA(c.id === 'plan' && innerWidth < 900 ? $('form') : c); history.replaceState(null, '', c.id === 'haut' ? location.pathname : '#' + c.id); });

/* ---------- Menu du téléphone : un rond qui s'ouvre ---------- */
const menu = $('#menu'), ouvrir = $('#ouvrir');
function fermerMenu() { if (!menu.classList.contains('ouvert')) return; menu.classList.remove('ouvert'); ouvrir.setAttribute('aria-expanded', false); $('span', ouvrir).textContent = 'Menu'; $('main').inert = false; document.documentElement.style.overflow = ''; }
ouvrir.onclick = () => { if (menu.classList.contains('ouvert')) return fermerMenu(); menu.classList.add('ouvert'); ouvrir.setAttribute('aria-expanded', true); $('span', ouvrir).textContent = 'Fermer'; $('main').inert = true; document.documentElement.style.overflow = 'hidden'; };
addEventListener('keydown', e => { if (e.key === 'Escape') { fermerMenu(); ouvrir.focus(); } });

/* ---------- Boucles vidéo : chargées à l'approche, lues seulement si on les voit ---------- */
const voulues = new Set();
function charger(v) { if (v.dataset.pret) return; v.dataset.pret = 1; const n = v.closest('[data-boucle]').dataset.boucle, f = 'boucles/' + n; v.poster = M + f + '.webp'; if (!calme && !eco) { v.preload = 'auto'; v.src = M + f + '.mp4'; } }
function lire(v) { if (voulues.has(v)) return; voulues.add(v); charger(v); if (v.src) v.play().catch(() => {}); }
function arreter(v) { if (!voulues.delete(v)) return; v.pause(); }
// Économie d'énergie de l'iPhone : la lecture attend un premier geste.
const relancer = () => { voulues.forEach(v => { if (v.paused && v.src) v.play().catch(() => {}); }); };
addEventListener('touchend', relancer, { passive: true }); document.addEventListener('visibilitychange', () => { if (!document.hidden) relancer(); });
const libres = $$('.bento video,.offre video,.extrait');
const pres = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { charger(e.target); pres.unobserve(e.target); } }), { rootMargin: '120% 0px' }), vus = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? lire(e.target) : arreter(e.target)), { threshold: .12 });
libres.forEach(v => { pres.observe(v); vus.observe(v); });

/* ---------- Couleur de la barre du téléphone : celle de l'écran en cours. Sur le jaune, le bouton du menu passe au bleu nuit. ---------- */
const barre = $('meta[name=theme-color]'); let fondActuel = ''; const teinter = c => { if (c === fondActuel) return; barre.content = fondActuel = c; document.documentElement.classList.toggle('sur-or', c === '#FFC629'); };

/* ---------- 1. L'ouverture : la 3D se charge après le titre, une image nette tient la place en attendant ---------- */
const hero = $('#haut'); if (calme) gsap.globalTimeline.timeScale(60);
const attendre = s => new Promise(ok => gsap.delayedCall(s, ok));
{
  let scene; const lancer = () => import('/accueil/scene.js').then(m => m.ouvrir({ toile: $('#toile'), hero, texte: $('.accroche'), bouton: $('#melanger'), fige: self.__fige, pret: () => { $('#toile').classList.add('vu'); hero.classList.add('pret3d'); } })).then(s => { scene = s; }).catch(() => {});
  if (!calme) document.readyState === 'complete' ? lancer() : addEventListener('load', lancer, { once: true });
  ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', onUpdate: s => scene?.defiler(s.progress) });
}
const enVue = (e, f, marge = '-30%') => new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); f(); } }, { rootMargin: `0px 0px ${marge} 0px` }).observe(e);

/* ---------- 2. Un seul fond, dont la couleur change avec la section qu'on lit ---------- */
{
  const bloc = $('.vivre'), S = $$(':scope>section', bloc); let ton = '';
  const maj = () => { const m = innerHeight * .56; let s = S[0]; for (const x of S) if (x.getBoundingClientRect().top < m) s = x; if (s.dataset.ton !== ton) bloc.dataset.ton = ton = s.dataset.ton; const b = bloc.getBoundingClientRect(); if (b.top < 60 && b.bottom > 60) teinter(s.dataset.fond); };
  ScrollTrigger.create({ trigger: bloc, start: 'top bottom', end: 'bottom top', onUpdate: maj, onRefresh: maj });
  $$('.corvees li').forEach(l => { if (calme) return l.style.setProperty('--s', 1); ScrollTrigger.create({ trigger: l, start: 'top 80%', end: 'top 40%', onUpdate: s => l.style.setProperty('--s', s.progress.toFixed(3)), onRefresh: s => l.style.setProperty('--s', s.progress.toFixed(3)) }); });
}
$$('#haut,.feuille').forEach(f => ScrollTrigger.create({ trigger: f, start: 'top 60px', end: 'bottom 60px', onToggle: s => s.isActive && teinter(f.dataset.fond) }));

/* ---------- 21 h 42 : la conversation ---------- */
{
  const Q = [[0, 'Livraison lue', 'Oui, en 48 h ! C’est 6,90 €, et offert dès 60 €.'], [1, 'Horaires lus', 'Oui, samedi de 10 h à 18 h. Je vous garde un créneau ?'], [2, 'Claire est prévenue', 'Désolé pour votre lampe. Je préviens Claire, elle vous répond demain à 9 h. Une photo du colis l’aidera.']];
  const pile = $('.pile'), choix = $$('.demander button'), sources = $$('.sources li'), file = []; let occupe = false, touche = false;
  function poser(classe, html) { const p = document.createElement('p'); p.className = classe; p.innerHTML = html; const h = pile.offsetHeight; pile.append(p); gsap.fromTo(pile, { y: (gsap.getProperty(pile, 'y') || 0) + pile.offsetHeight - h }, { y: 0, duration: .5, ease: 'power3.out', overwrite: true }); while (pile.children.length > 10) pile.firstChild.remove(); return p; }
  const surgir = (p, d = .5) => gsap.from(p, { scale: .3, opacity: 0, duration: d, ease: 'back.out(1.7)' });
  poser('lit', 'Aujourd’hui, 21:42'); poser('client', 'Bonsoir, vous êtes là ?'); poser('ia', 'Bonsoir ! Je suis l’assistant de l’atelier, une IA. Une question ?');
  async function repondre(i) {
    const [s, lu, texte] = Q[i], b = choix[i]; b.disabled = true;
    // La question s'envole vers la conversation
    const p = poser('client', esp(b.textContent)), de = b.getBoundingClientRect(); gsap.set(p, { opacity: 0 }); await attendre(.02); const a = p.getBoundingClientRect(), vol = b.cloneNode(true), y0 = gsap.getProperty(pile, 'y');
    vol.disabled = false; vol.setAttribute('aria-hidden', true); vol.tabIndex = -1; Object.assign(vol.style, { position: 'absolute', zIndex: 5, margin: 0, width: de.width + 'px', height: de.height + 'px', maxWidth: 'none', left: 0, top: 0, pointerEvents: 'none', transition: 'none' }); const boite = $('.demander'), c = boite.getBoundingClientRect(); boite.append(vol); if (getComputedStyle(boite).position === 'static') boite.style.position = 'relative';
    gsap.fromTo(vol, { x: de.left - c.left, y: de.top - c.top }, { x: a.left - c.left, duration: .62, ease: 'power2.inOut' }); gsap.to(vol, { y: a.top - y0 - c.top, duration: .62, ease: 'power3.in' }); gsap.to(vol, { width: a.width, height: a.height, fontSize: 16, padding: '10px 14px', backgroundColor: '#fff', borderRadius: '20px 20px 20px 6px', duration: .62, ease: 'power2.inOut' });
    await attendre(.62); vol.remove(); gsap.set(p, { opacity: 1 }); gsap.fromTo(p, { scale: 1.06 }, { scale: 1, duration: .4, ease: 'back.out(3)' });
    await attendre(.35); const d = poser('ia points', '<i></i><i></i><i></i>'); surgir(d, .4); sources[s].classList.add('lue'); await attendre(1.05);
    d.remove(); const l = poser('lit' + (i === 2 ? ' passe' : ''), icone(['m-shopify', 'm-googlecalendar', 'i-vous'][i]) + lu); surgir(l, .45); await attendre(.35);
    const r = poser('ia', esp(texte).split(' ').map(m => `<span>${m}</span>`).join(' ')); surgir(r); gsap.from($$('span', r), { opacity: 0, y: 7, duration: .3, stagger: .028, delay: .12, ease: 'power2.out' });
    await attendre(.9); sources[s].classList.remove('lue'); b.disabled = false;
  }
  async function suite() { if (occupe) return; occupe = true; while (file.length) await repondre(file.shift()); occupe = false; }
  choix.forEach((b, i) => b.onclick = () => { touche = true; if (!file.includes(i)) file.push(i); suite(); });
  enVue($('.mobile'), async () => { for (const i of [0, 2]) { if (touche) return; file.push(i); await suite(); await attendre(1.3); } }, '-42%');
}

/* ---------- La facture : on avance dans les jours ---------- */
{
  const curseur = $('#jour'), [titre, dit] = $('.moment').children, regle = $('.jours'), env = $('.envoye'), pay = $('.paye'), rap = $('.rappel'), rec = $('.recu'), papier = $('.papier'); let etat = -1, main = false, ne = false;
  const R = Array.from({ length: 21 }, (_, j) => { const i = document.createElement('i'); i.style.left = j * 5 + '%'; if ([0, 15, 18].includes(j)) i.className = 'cle'; regle.append(i); return i; });
  gsap.set(env, { rotation: 9 }); gsap.set(pay, { rotation: -8 });
  const tamponner = (e, oui, r) => oui ? gsap.fromTo(e, { opacity: 0, scale: 2.3, rotation: r - 14 }, { opacity: 1, scale: 1, rotation: r, duration: .34, ease: 'power4.in', overwrite: true, onComplete: () => gsap.fromTo(papier, { y: 5 }, { y: 0, duration: .5, ease: 'elastic.out(1.2,.4)' }) }) : gsap.to(e, { opacity: 0, duration: .2, overwrite: true });
  function jour(j) {
    titre.textContent = 'Jour ' + j; R.forEach((i, k) => i.classList.toggle('fait', k <= j)); const e = j < 15 ? j ? 1 : 0 : j < 18 ? 2 : 3; if (e === etat) return; const av = etat; etat = e;
    dit.textContent = ['La facture se crée et part.', 'Envoyée. Vous n’y pensez plus.', 'Un rappel poli part tout seul.', 'Payée, puis rangée dans Drive.'][e]; if (av >= 0) gsap.fromTo(dit, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: 'power3.out' });
    gsap.to(rap, e === 2 ? { opacity: 1, y: 0, x: 0, rotation: 2, duration: .7, ease: 'back.out(1.5)', overwrite: true } : { opacity: 0, y: e === 3 ? -40 : 70, rotation: 9, duration: .35, ease: 'power2.in', overwrite: true });
    if ((e === 3) !== (av === 3)) { papier.classList.toggle('reglee', e === 3); tamponner(pay, e === 3, -8); gsap.to(rec, e === 3 ? { opacity: 1, x: 0, rotation: -2, duration: .7, delay: .3, ease: 'back.out(1.6)', overwrite: true } : { opacity: 0, x: -60, rotation: -8, duration: .3, overwrite: true }); }
  }
  gsap.set(rap, { y: 70, rotation: 9 }); gsap.set(rec, { x: -60, rotation: -8 }); jour(0);
  const total = $('.total b'), compte = { v: 640 };
  function naitre() {
    if (ne) return; ne = true; const t = gsap.timeline(); t.from(papier, { y: 120, rotation: 7, opacity: 0, duration: .9, ease: 'back.out(1.3)' }).from('.papier dl>div', { clipPath: 'inset(0 100% 0 0)', duration: .5, stagger: .2, ease: 'power2.inOut' }, .45).fromTo(compte, { v: 0 }, { v: 640, duration: .8, ease: 'power2.out', onUpdate: () => { total.textContent = Math.round(compte.v) + '\u00a0€'; } }, .75).add(() => tamponner(env, true, 9), 1.5);
    const o = { j: 0 }; t.to(o, { j: 15, duration: 2.1, ease: 'power1.inOut', onUpdate: avance }, 2.6).to(o, { j: 18, duration: .8, ease: 'power1.inOut', onUpdate: avance }, 6.6); function avance() { if (main) return; curseur.value = o.j; jour(Math.round(o.j)); }
  }
  curseur.oninput = () => { main = true; jour(+curseur.value); }; enVue(papier, naitre);
}

/* ---------- L'agenda : une case libre devient un rendez-vous ---------- */
{
  const cases = $('.cases'), liste = $('.envois ul'), nombre = $('.nombre b'), J = [['Lundi', 11], ['Mardi', 12], ['Mercredi', 13], ['Jeudi', 14], ['Vendredi', 15]], H = ['9 h', '10 h 30', '14 h', '15 h 30', '17 h'];
  const GENS = [['Mme Ferrand', 'Devis cuisine'], ['M. Diallo', 'Entretien'], ['Léa Roux', 'Pose'], ['M. Petit', 'Dépannage'], ['Mme Costa', 'Visite'], ['Hugo Blin', 'Retouches'], ['Mme Nguyen', 'Contrôle'], ['Sarah Lévy', 'Essayage']], TONS = [['#FFC629'], ['#2138F5', '#fff'], ['#FF7A59'], ['#0B1145', '#fff'], ['#B9A7FF']], DEJA = { '0-0': ['Chez M. Morel', 'Vous travaillez'], '1-2': ['Chez M. Morel', 'Vous travaillez'], '2-1': ['Livraison', 'Vous travaillez'], '3-3': ['Chantier Roy', 'Vous travaillez'], '4-0': ['Chantier Roy', 'Vous travaillez'] }; let n = 0, main = false; const B = {};
  cases.innerHTML = '<span></span>' + J.map(([j, d]) => `<b>${j}<small>${d} janvier</small></b>`).join('') + H.map((h, l) => `<span>${esp(h)}</span>` + J.map(([j, d], c) => `<button type="button" data-c="${c}-${l}" aria-label="${j} ${d} janvier, ${h}, libre"></button>`).join('')).join('');
  const carte = (b, [qui, quoi], [c, t = '#0B1145']) => { b.classList.add('pris'); const x = document.createElement('span'); x.className = 'rdv'; x.style.cssText = `--c:${c};--t:${t}`; x.innerHTML = `<b>${qui}</b><i>${quoi}</i>`; b.append(x); return x; };
  $$('button', cases).forEach(b => { B[b.dataset.c] = b; const d = DEJA[b.dataset.c]; if (d) { carte(b, d, ['rgba(11,17,69,.13)']).style.boxShadow = 'none'; b.disabled = true; } });
  function annoncer(ic, t) { const l = document.createElement('li'); l.innerHTML = icone(ic) + `<span>${t}</span>`; liste.prepend(l); [...liste.children].forEach((x, i) => { if (i > 1) gsap.to(x, { y: 190, opacity: 0, scale: .9, duration: .4, overwrite: true, onComplete: () => x.remove() }); else if (i) gsap.to(x, { y: 76, duration: .55, ease: 'power3.out', overwrite: true }); }); gsap.fromTo(l, { x: 60, y: 0, opacity: 0 }, { x: 0, opacity: 1, duration: .6, ease: 'back.out(1.5)' }); }
  function prendre(b) {
    if (b.classList.contains('pris')) return; const [c, l] = b.dataset.c.split('-').map(Number), g = GENS[n % GENS.length], x = carte(b, g, TONS[n % TONS.length]); n++; b.setAttribute('aria-label', `${J[c][0]}, ${H[l]}, ${g[0]}`);
    gsap.from(x, { rotationX: -100, y: -34, z: 60, transformOrigin: '50% 0%', duration: .85, ease: 'back.out(1.6)' }); nombre.textContent = n; gsap.fromTo(nombre, { scale: 1.35 }, { scale: 1, duration: .5, ease: 'back.out(2)', transformOrigin: '20% 60%' });
    gsap.delayedCall(.45, annoncer, ['m-whatsapp', `Confirmation envoyée à ${g[0]}`]); gsap.delayedCall(1.15, annoncer, ['m-googlecalendar', c ? `Rappel prévu ${J[c - 1][0].toLowerCase()} à 18\u00a0h` : 'Rappel prévu dimanche à 18\u00a0h']);
  }
  cases.onclick = e => { const b = e.target.closest('button'); if (b) { main = true; prendre(b); } };
  enVue(cases, async () => { for (const k of ['1-0', '0-2', '2-3', '1-4']) { if (main) return; prendre(B[k]); await attendre(1.9); } }, '-38%');
}

/* ---------- La commande : quatre corvées partent en même temps ---------- */
{
  const chaine = $('.chaine'), svg = $('.cables'), payer = $('#payer'), image = $('.produit img'), sorties = $$('.sortie'), volets = $$('.volet i'), lignes = $('.lignes'), NS = 'http://www.w3.org/2000/svg', GENS = [['Marie', 'L.', '69003 Lyon'], ['Sami', 'B.', '13800 Istres'], ['Inès', 'R.', '44000 Nantes'], ['Paul', 'V.', '31000 Toulouse']]; let stock = 12, n = 0, fils = [], enCours = 0;
  const ligne = (no, t) => { const p = document.createElement('p'); p.innerHTML = `<span>N°\u00a0${no}</span><b>${t}\u00a0€</b>`; return p; }; [[1047, 38], [1046, 64], [1045, 112], [1044, 27], [1043, 64], [1042, 90]].forEach(x => lignes.append(ligne(...x)));
  function cabler() {
    const c = chaine.getBoundingClientRect(), p = payer.getBoundingClientRect(), dessous = sorties[0].getBoundingClientRect().top > p.bottom; svg.innerHTML = ''; fils = sorties.map((s, i) => {
      const r = s.getBoundingClientRect(); let d; if (dessous) { const x = p.left + p.width / 2 - c.left, y = p.bottom - c.top - 4, m = c.width / 2, X = r.left - c.left + r.width / 2, Y = r.top - c.top + 6; d = i < 2 ? `M${x} ${y}C${x} ${y + 44} ${X} ${Y - 48} ${X} ${Y}` : `M${x} ${y}C${x} ${y + 46} ${m} ${y + 10} ${m} ${y + 76}L${m} ${Y - 30}Q${m} ${Y - 4} ${m + (i === 2 ? -34 : 34)} ${Y}`; }
      else { const x = p.right - c.left - 6, y = p.top + p.height / 2 - c.top, X = r.left - c.left + 6, Y = r.top - c.top + r.height / 2, haut = i < 2, m = sorties[0].getBoundingClientRect().left - c.left - 26, yg = (sorties[0].getBoundingClientRect().bottom + sorties[2].getBoundingClientRect().top) / 2 - c.top, X2 = r.left - c.left - 11; d = i % 2 === 0 ? `M${x} ${y}C${m} ${y} ${m - 30} ${Y} ${X} ${Y}` : `M${x} ${y}C${m} ${y} ${m - 60} ${yg} ${m + 26} ${yg}L${X2 - 40} ${yg}Q${X2} ${yg} ${X2} ${yg + (haut ? -36 : 36)}T${X} ${haut ? Y : Y}`; }
      const t = document.createElementNS(NS, 'path'); t.setAttribute('d', d); svg.append(t); const g = document.createElementNS(NS, 'g'); g.innerHTML = '<circle r="17"/><path d="M-5-8.500V8.500L9 0z" style="stroke:var(--jaune);stroke-width:3;stroke-linejoin:round"/>'.replaceAll('8.500', '8.5'); g.style.opacity = 0; svg.append(g); return { t, g, L: t.getTotalLength() };
    });
  }
  const tourner = (v, c) => { if (v.textContent === c) return; gsap.timeline().to(v, { rotationX: -88, duration: .16, ease: 'power2.in' }).add(() => { v.textContent = c; }).fromTo(v, { rotationX: 88 }, { rotationX: 0, duration: .5, ease: 'back.out(2.2)' }); };
  const ACTES = [
    () => { stock = stock <= 1 ? 12 : stock - 1; const s = String(stock).padStart(2, '0'); volets.forEach((v, i) => tourner(v, s[i])); $('.stock p').textContent = stock === 12 ? 'pièces, réassort reçu' : stock < 4 ? 'pièces, réassort demandé' : 'pièces'; },
    ([p, i, v]) => { const e = $('.etiquette'); $('b', e).textContent = `${p} ${i}`; $('span', e).textContent = v; gsap.fromTo(e, { yPercent: -104 }, { yPercent: 0, duration: 1.05, ease: 'steps(9)' }); },
    ([p]) => { const l = $('.lettre'); $('b', l).textContent = `Merci ${p}\u00a0!`; gsap.fromTo(l, { y: 170, rotation: 10 }, { y: 0, rotation: -1.5, duration: .75, ease: 'back.out(1.5)' }); },
    () => { const l = ligne(1047 + n, 64); lignes.prepend(l); gsap.from(lignes.children, { y: -l.offsetHeight, duration: .5, ease: 'power3.out' }); gsap.fromTo(l, { backgroundColor: '#FFC629' }, { backgroundColor: '#fff', duration: 1.6, delay: .5 }); if (lignes.children.length > 9) lignes.lastChild.remove(); }];
  function acheter() {
    if (enCours) return; enCours = 4; const g = GENS[n % GENS.length]; n++; gsap.timeline().to(image, { scaleY: .9, scaleX: 1.05, duration: .13 }).to(image, { scaleY: 1, scaleX: 1, duration: .9, ease: 'elastic.out(1.2,.4)' });
    fils.forEach(({ t, g: jeton, L }, i) => { const o = { k: 0 }; gsap.set(jeton, { opacity: 1 }); gsap.to(o, { k: 1, duration: .75 + i * .12, delay: .08 + i * .07, ease: 'power2.inOut', onUpdate: () => { const p = t.getPointAtLength(o.k * L); jeton.setAttribute('transform', `translate(${p.x} ${p.y})`); }, onComplete: () => { gsap.set(jeton, { opacity: 0 }); gsap.fromTo(sorties[i], { scale: .94 }, { scale: 1, duration: .8, ease: 'elastic.out(1.2,.45)' }); ACTES[i](g); enCours--; } }); });
  }
  payer.onclick = acheter; cabler(); addEventListener('resize', cabler); image.addEventListener('load', cabler); document.fonts?.ready.then(cabler); gsap.set($('.etiquette'), { yPercent: -62 }); enVue(payer, acheter, '-34%');
}

/* ---------- Titres qui montent mot à mot, blocs qui se posent ---------- */
function mots(e, enveloppe) { let n = 0; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), t = []; while (w.nextNode()) t.push(w.currentNode); t.forEach(x => { const f = document.createDocumentFragment(); x.data.split(/([ \n]+)/).forEach(m => { if (!m.trim()) return f.append(m && ' '); f.append(enveloppe(m, n++)); }); x.replaceWith(f); }); return n; }
if (!calme) {
  const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -14% 0px' });
  $$('.feuille h2:not(.masque),.vivre h2').forEach(t => { mots(t, (m, i) => { const a = document.createElement('span'), b = document.createElement('span'); a.className = 'mot'; b.textContent = m; b.style.transitionDelay = i * .055 + 's'; a.append(b); return a; }); o.observe(t); });
  $$('.bento li,.caisse>*,.compris,.promesses,.ecrans figure,.annee,form').forEach(b => { b.classList.add('pose'); o.observe(b); });
}

/* ---------- 3. La machine ---------- */
{
  const flux = $('.flux'), bilan = $('.bilan'), boutons = $$('.metiers button'); let suite, metier = 'artisan', parti = false;
  const plusTard = (f, d) => { suite = setTimeout(f, calme ? 0 : d); };
  function monter(k) {
    clearTimeout(suite); metier = k; const { e } = METIERS[k]; bilan.textContent = ''; flux.classList.remove('fini');
    flux.innerHTML = e.map(([ic, petit, gros, choix], i) => `<li style="--i:${i}"${choix ? ' class="toi"' : ''}><u aria-hidden="true">${icone('i-play')}</u><span class="noeud">${icone(ic === 'vous' || ic === 'agent' ? 'i-' + ic : 'm-' + ic)}<i>${icone('i-ok')}</i></span><div class="dit"><small>${esp(petit)}</small><b>${esp(e[i - 1]?.[3] ? 'Selon votre réponse.' : gros)}</b>${choix ? `<div>${choix.map(c => `<button type="button">${c[0]}</button>`).join('')}</div>` : ''}</div></li>`).join('');
  }
  function lancer(k) {
    monter(k); parti = true; const { e, fin } = METIERS[k], L = [...flux.children];
    const etape = i => {
      if (i === L.length) { flux.classList.add('fini'); bilan.innerHTML = `${fin} <button type="button">Revoir</button>`; $('button', bilan).onclick = () => lancer(metier); return; }
      L[i].classList.add('ici'); const suivante = () => { L[i].classList.remove('ici'); L[i].classList.add('fait'); plusTard(() => etape(i + 1), 560); };
      if (!e[i][3]) return plusTard(suivante, 1150);
      $$('button', L[i]).forEach((b, n) => b.onclick = () => { const [, reponse, apres] = e[i][3][n]; $('b', L[i]).textContent = esp(reponse); $('b', L[i + 1]).textContent = esp(apres); suivante(); });
    };
    plusTard(() => etape(0), 350);
  }
  boutons.forEach(b => b.onclick = () => { boutons.forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calme ? 'auto' : 'smooth' }); lancer(b.dataset.metier); });
  monter('artisan'); new IntersectionObserver((l, o) => { if (l[0].isIntersecting && !parti) { o.disconnect(); lancer(metier); } }, { rootMargin: '0px 0px -38% 0px' }).observe(flux);
}

/* ---------- 4. Les démos filmées ---------- */
// L'extrait muet tourne tout seul ; la démo complète le remplace dès qu'elle joue vraiment.
$$('.ecrans figure').forEach(f => {
  const e = $('.ecran', f), v = $('video[id]', f), x = $('.extrait', f), b = $('.lire', f), etiq = $('span', b), nom = etiq.textContent;
  b.onclick = () => { if (!v.paused) return v.pause(); $$('.ecran video[id]').forEach(y => y !== v && y.pause()); if (!v.currentTime) { etiq.textContent = 'La démo arrive…'; } v.play().catch(() => { etiq.textContent = nom; }); if (e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'center', behavior: calme ? 'auto' : 'smooth' }); };
  e.onclick = () => { if (!e.classList.contains('lit')) b.click(); };
  v.onplaying = () => { etiq.textContent = nom; e.classList.add('lit'); v.controls = true; vus.unobserve(x); arreter(x); };
  v.onended = () => { v.controls = false; e.classList.remove('lit'); vus.observe(x); };
});

/* ---------- 5. Le compte, sur le vrai calendrier 2027 ---------- */
let minutesDites = 0;
{
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], FERIES = new Set(['0-1', '2-29', '4-1', '4-6', '4-8', '4-17', '6-14', '7-15', '10-1', '10-11', '11-25']), annee = $('.annee'), jours = [];
  MOIS.forEach((nom, m) => { const c = document.createElement('div'), g = document.createElement('div'); c.className = 'mois'; c.innerHTML = `<b>${nom[0].toUpperCase() + nom.slice(1)}</b>`; const n = new Date(2027, m + 1, 0).getDate(); for (let j = 1; j <= n; j++) { const s = document.createElement('span'), d = (new Date(2027, m, j).getDay() + 6) % 7; s.textContent = j; if (j === 1) s.style.gridColumnStart = d + 1; if (d > 4 || FERIES.has(m + '-' + j)) s.className = 'repos'; else jours.push([s, `${j === 1 ? '1er' : j} ${nom}`]); g.append(s); } c.append(g); annee.append(c); });
  const curseur = $('#minutes'), dit = $('#m-dit'); let avant = 0;
  function compter(min) {
    const n = borne(Math.round(min * 21 * 12 / 60 / 7), 1, jours.length); curseur.style.setProperty('--p', borne((min - 5) / 115) * 100 + '%');
    for (let i = Math.min(avant, n); i < Math.max(avant, n); i++) jours[i][0].classList.toggle('pris', i < n); avant = n;
    $('#jours').textContent = n; $('#mot').textContent = n > 1 ? 'journées' : 'journée'; $('#jusque').textContent = jours[n - 1][1]; const h = Math.floor(min / 60), r = Math.round(min % 60); dit.textContent = h ? `${h} h${r ? ' ' + String(r).padStart(2, '0') : ''}` : `${r} minutes`;
  }
  curseur.oninput = () => { gsap.killTweensOf(curseur); minutesDites = +curseur.value; compter(minutesDites); };
  if (calme) compter(20); else { compter(5); const o = { m: 5 }; new IntersectionObserver((l, ob) => { if (l[0].isIntersecting) { ob.disconnect(); if (!minutesDites) gsap.to(o, { m: 20, duration: 1.6, delay: .3, ease: 'power2.inOut', onUpdate: () => { if (!minutesDites) { curseur.value = o.m; compter(Math.round(o.m)); } } }); } }, { threshold: .4 }).observe($('.calcul')); }
  $('#recuperer').addEventListener('click', () => { const t = $('#tache'); if (!t.value.trim()) t.value = `Une tâche me prend ${dit.textContent} par jour : `; });
}

/* ---------- 6. Prix : la carte choisie remplit le bon de commande ---------- */
const FORMULES = { une: '1 tâche, 190 €', trois: '3 tâches qui s’enchaînent, 490 €', systeme: 'Un assistant complet, dès 990 €' }, choixF = $('#choix'), avec = $('#suivi'); let formule = '';
{
  const O = { une: ['1 tâche automatisée', 190], trois: ['3 tâches qui s’enchaînent', 490], systeme: ['Un assistant complet', 990] }, vu = { t: 190 }; let en = 'une'; const e = n => Math.round(n) + '\u00a0€';
  function ecrire(t) { const d = en === 'systeme' ? 'dès\u00a0' : ''; $('#b-prix').textContent = $('#b-total').textContent = d + e(t); $('#b-un').textContent = d + e(t * .4); $('#b-deux').textContent = d + e(t * .6); }
  $$('.offre input').forEach(r => r.onchange = () => { en = r.value; $('#b-nom').textContent = O[en][0]; gsap.to(vu, { t: O[en][1], duration: .55, ease: 'power3.out', overwrite: true, onUpdate: () => ecrire(vu.t) }); gsap.fromTo('#bon', { rotation: -.8, y: 6 }, { rotation: 0, y: 0, duration: .7, ease: 'elastic.out(1,.5)' }); if (formule) { formule = en; montrerChoix(); } });
  $('#commander').onclick = () => { formule = en; montrerChoix(); allerA(innerWidth < 900 ? choixF : $('#plan')); };
}
function montrerChoix() { choixF.hidden = !formule; $('span', choixF).textContent = formule ? `${FORMULES[formule]}${avec.getAttribute('aria-checked') === 'true' ? ', puis 99 € par mois de suivi' : ''}` : ''; }
avec.onclick = () => { const o = avec.getAttribute('aria-checked') !== 'true'; avec.setAttribute('aria-checked', o); $('#b-mois').hidden = !o; montrerChoix(); };
$('button', choixF).onclick = () => { formule = ''; montrerChoix(); $('#tache').focus(); };

/* ---------- 7. Le texte de Kylian s'allume en lisant ---------- */
if (!calme) { const m = $('.manifeste'), n = mots(m, t => { const s = document.createElement('span'); s.textContent = t; return s; }), S = $$('span', m); let lu = 0; ScrollTrigger.create({ trigger: m, start: 'top 86%', end: 'bottom 66%', onUpdate: s => { const k = Math.round(s.progress * n); for (let i = Math.min(k, lu); i < Math.max(k, lu); i++) S[i].classList.toggle('lu', i < k); lu = k; }, onRefresh: s => { const k = Math.round(s.progress * n); S.forEach((x, i) => x.classList.toggle('lu', i < k)); lu = k; } }); }

/* ---------- En-tête : s'efface quand on descend, revient dès qu'on remonte ---------- */
{ let y0 = 0, posees = 1e9; const racine = document.documentElement; ScrollTrigger.create({ start: 0, end: 'max', onRefresh: () => { posees = hero.offsetHeight * .7; }, onUpdate: () => { const y = scrollY; if (Math.abs(y - y0) < 6) return; racine.classList.toggle('descend', y > y0 && y > posees); y0 = y; } }); }

/* ---------- Le grand logo : les outils tombent dessus, se posent, et sautent quand on y touche ---------- */
{
  // Couleur, place sur la lettre (en % du logo : gauche, haut), angle au repos, angle de chute.
  const e = $('.enseigne'), T = [['whatsapp', '#8FE3BE', 15.8, 27.4, 4, -46], ['gmail', '#FF7A59', 34.8, .6, -5, 38], ['shopify', '#FFC629', 55.4, 27.2, -7, -34], ['stripe', '#B9A7FF', 71, 34, 2, 52], ['googlecalendar', '#BFD0FF', 86.6, 27.2, 8, -40]];
  const S = T.map(([n, c, x, y]) => { const s = document.createElement('span'); s.ariaHidden = 'true'; s.style.cssText = `left:${x}%;bottom:${100 - y}%;background:${c}`; s.innerHTML = icone('m-' + n); e.append(s); return s; });
  gsap.set(S, { rotation: i => T[i][4], transformOrigin: '50% 100%' });
  if (!calme) {
    let pose = false, visible = false; gsap.set(S, { opacity: 0 });
    const sauter = () => pose && !gsap.isTweening(S[4]) && gsap.to(S, { keyframes: [{ y: () => -Math.min(46, S[0].offsetWidth * .62), duration: .26, ease: 'power2.out' }, { y: 0, duration: .55, ease: 'bounce.out' }], stagger: .085 });
    const tomber = () => { gsap.set(S, { opacity: 1 }); gsap.fromTo(S, { y: () => -e.offsetWidth * .8, rotation: i => T[i][5] }, { y: 0, rotation: i => T[i][4], duration: 1.15, ease: 'bounce.out', stagger: .12, onComplete: () => { pose = true; } }); gsap.from(S, { opacity: 0, duration: .16, stagger: .12 }); };
    let tombe = false; new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible && !tombe) { tombe = true; tomber(); } }, { threshold: .7 }).observe(e);
    e.addEventListener('pointerenter', sauter); e.addEventListener('pointerdown', sauter); (function vague() { gsap.delayedCall(5.5, () => { if (visible) sauter(); vague(); }); })();
  }
}

/* ---------- Bouton du bas (téléphone) : seulement si on remonte, après les grands écrans ---------- */
{ const bas = $('#bas'); let apres = false, form = false, exemple = false; const maj = () => bas.classList.toggle('la', apres && !form && !exemple); new IntersectionObserver(l => { exemple = l[0].isIntersecting; maj(); }, { rootMargin: '-30% 0px' }).observe($('.flux')); ScrollTrigger.create({ trigger: '#taches', start: 'top 20%', end: 'max', onToggle: s => { apres = s.isActive; maj(); } }); new IntersectionObserver(l => { form = l[0].isIntersecting || l[0].boundingClientRect.top < 0; maj(); }, { threshold: 0 }).observe($('#plan')); maj(); }

/* ---------- 8. Le formulaire part vers /api/plan. S'il échoue, on le dit et on donne l'adresse e-mail. ---------- */
const ouvert = Date.now(), formulaire = $('form'), envoyer = $('#envoyer'), recu = $('#recu');
formulaire.onsubmit = async e => {
  e.preventDefault(); const bon = { tache: $('#tache').value.trim().length > 9, mail: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test($('#mail').value.trim()), accord: $('#accord').checked }; let premier;
  for (const k in bon) { const c = $('#' + k); c.setAttribute('aria-invalid', !bon[k]); $('.erreur', c.closest('label')).hidden = bon[k]; if (!bon[k]) premier ??= c; }
  recu.textContent = ''; if (premier) return premier.focus();
  envoyer.disabled = true; $('span', envoyer).textContent = 'Envoi…';
  try {
    const r = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tache: $('#tache').value, outils: $('#outils-c').value, email: $('#mail').value, accord: true, formule, suivi: avec.getAttribute('aria-checked') === 'true', site: $('#site').value, duree: Date.now() - ouvert }) });
    if (!r.ok) throw new Error(r.status);
    formulaire.classList.add('parti'); recu.textContent = 'Bien reçu. Je vous réponds avec votre plan et son prix.';
  } catch {
    recu.innerHTML = 'L’envoi n’a pas abouti. <a>Ouvrez votre demande dans un e-mail</a>, elle est déjà rédigée : il ne reste qu’à l’envoyer à contact@getbloo.fr.';
    const outils = $('#outils-c').value.trim(), texte = [$('#tache').value.trim(), outils && 'Mes outils : ' + outils, formule && 'Formule : ' + FORMULES[formule]].filter(Boolean).join('\n\n');
    $('a', recu).href = 'mailto:contact@getbloo.fr?subject=' + encodeURIComponent('Mon plan gratuit') + '&body=' + encodeURIComponent(texte.slice(0, 1500));
    envoyer.disabled = false; $('span', envoyer).textContent = 'Recevoir mon plan gratuit';
  }
  recu.focus();
};
document.fonts?.ready.then(() => ScrollTrigger.refresh());
