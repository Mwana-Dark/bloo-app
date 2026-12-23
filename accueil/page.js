const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const vu = (el, f, marge = '0px 0px -25% 0px') => new IntersectionObserver((l, o) => l.forEach(e => { if (e.isIntersecting) { f(); o.disconnect(); } }), { rootMargin: marge }).observe(el);

/* ---------- 1. La machine ---------- */
const MESSAGES = [
  ['« Où est mon colis ? »', 'Suivi envoyé'], ['« Vous avez une table pour 6 ? »', 'Table réservée'], ['« Je peux avoir ma facture ? »', 'Facture envoyée'],
  ['« Vous êtes ouverts lundi ? »', 'Horaires donnés'], ['« C’est combien, un devis ? »', 'Devis préparé'], ['« Comment je renvoie l’article ? »', 'Retour lancé'], ['« Mon rendez-vous, c’est quand ? »', 'Rappel envoyé']];
const scene = $('#scene'), recit = $('#recit'), etapes = $$('.etape'), toile = $('#toile');
const vue = $('.vue'), ciel = $('.ciel'), atelier = $('#atelier'), chute = $('#chute'), point = $('h1 .pt b'); let m3d, haut = 0, course = 1, seuil = 1, vol = null;
const surEtape = i => { etapes.forEach((e, k) => e.classList.toggle('la', k === i)); document.body.classList.toggle('matin', i === 4); };
function mesurer() {
  const r = recit.getBoundingClientRect(), visible = r.bottom > 0 && ciel.getBoundingClientRect().bottom < haut * 1.3;
  m3d?.defile(clamp((scrollY - seuil) / haut), clamp(-r.top / course), tomber(), Math.max(0, (seuil - scrollY) / haut));
  m3d?.marche(visible); vue.style.visibility = r.bottom > 0 ? '' : 'hidden';
}
// Le point final du titre est une bille : il tombe avec le défilement et se pose sur le rail de la machine.
function tomber() {
  if (!vol || calme) return 1;
  const t = clamp(scrollY / seuil), enLair = t > .002 && t < 1; document.body.classList.toggle('tombee', t > .002);
  chute.style.visibility = enLair ? 'visible' : ''; if (!enLair) return t;
  const e = t * t * (3 - 2 * t), x = vol.x0 + (vol.x1 - vol.x0) * e, y = vol.y0 + (vol.y1 - vol.y0) * Math.pow(t, 1.35) + Math.sin(t * Math.PI) * haut * .09;
  chute.style.transform = `translate(${x - vol.r1}px,${y - vol.r1}px) scale(${(vol.r0 + (vol.r1 - vol.r0) * e) / vol.r1})`; return t;
}
// Hauteur stable (la barre d'adresse du téléphone la fait varier) et bas de chaque texte, pour que la bille passe dessous.
function mesures() {
  haut = vue.clientHeight; course = recit.offsetHeight - haut; seuil = atelier.getBoundingClientRect().top + scrollY;
  const titre = document.createRange(); titre.selectNodeContents($('h2', atelier));
  m3d?.zones({ gauche: titre.getBoundingClientRect().right + 16, accueil: ($('div', atelier).getBoundingClientRect().bottom + scrollY - seuil) / haut, etapes: etapes.map(e => (e.offsetTop + e.offsetHeight) / haut) });
  if (m3d) {
    // offset* ignore l'animation d'arrivée du titre : c'est toujours la position au repos.
    let x = point.offsetWidth / 2, y = point.offsetHeight / 2; for (let e = point; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    const a = m3d.arrivee(); vol = { x0: x, y0: y, r0: point.offsetWidth / 2, x1: a.x, y1: a.y, r1: a.r }; chute.style.width = chute.style.height = a.r * 2 + 'px';
  }
  mesurer();
}
const charger = src => new Promise((ok, non) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = non; document.head.append(s); });
(async () => {
  // Le texte et l'image d'attente s'affichent d'abord, la 3D arrive ensuite.
  await new Promise(f => requestAnimationFrame(() => setTimeout(f, 0)));
  const police = document.fonts.load('650 40px Titre').catch(() => {});
  try { await Promise.all([charger('/accueil/machine.js'), police]); m3d = await machineBLOO({ toile, bulles: $$('.bulle'), messages: MESSAGES, calme, surEtape }); } catch (e) { console.warn('3D indisponible', e); document.body.classList.add('sans3d'); surEtape(0); return; }
  document.body.classList.add('prete'); mesures(); document.fonts.ready.then(mesures); addEventListener('scroll', mesurer, { passive: true }); addEventListener('resize', mesures);
  (window.requestIdleCallback || setTimeout)(meubler);
})();

// Les petits objets 3D arrivent quand la machine est prête. Sans 3D, le bocal reste dessiné à plat.
let bocal3d, bouton3d;
function meubler() {
  try {
    const o = objetsBLOO({ calme, surRail: (nom, n) => $$('.ok', $(`[data-machine=${nom}]`).parentElement).forEach(e => e.classList.toggle('la', +e.dataset.n <= n)) });
    const plate = $('#bocal'), neuve = plate.cloneNode(); plate.replaceWith(neuve); bocal3d = o.bocal(neuve); bocal3d.nombre(choix.size);
    $$('[data-machine]').forEach(c => o.machine(c, c.dataset.machine, !!c.closest('.phare')));
    bouton3d = o.bouton($('#arret canvas')); bouton3d.etat($('#arret').getAttribute('aria-checked') === 'true'); o.chauffer();
  } catch (e) { console.warn('Objets 3D indisponibles', e); $$('.vitrine .ok').forEach(x => x.classList.add('la')); }
}
// Ce qui se redresse au défilement : --p va de 0 (l'objet entre dans l'écran) à 1 (il est en place).
{
  const suivis = $$('[data-suit]').map(el => ({ el, vu: false }));
  const redresser = () => suivis.forEach(s => { if (s.vu && !calme) s.el.style.setProperty('--p', clamp((innerHeight * 1.02 - s.el.getBoundingClientRect().top) / (innerHeight * .74)).toFixed(3)); });
  const io = new IntersectionObserver(l => { l.forEach(e => { suivis.find(s => s.el === e.target).vu = e.isIntersecting; }); redresser(); }, { rootMargin: '20% 0px' });
  suivis.forEach(s => io.observe(s.el)); addEventListener('scroll', redresser, { passive: true });
}
// Les objets de la file sautent quand on les touche.
$$('.defile img').forEach(o => { o.onpointerenter = () => { if (!calme) o.classList.add('saute'); }; o.onanimationend = () => o.classList.remove('saute'); });

/* ---------- 2. Le bocal ---------- */
const METIERS = {
  'Restaurant': [['Répondre aux demandes de réservation', 1], ['Rappeler la réservation la veille'], ['Répondre aux mêmes questions', 1], ['Demander un avis après le repas'], ['Faire le point des ventes du jour'], ['Préparer les commandes fournisseurs']],
  'Boutique': [['Répondre à « où est mon colis ? »'], ['Traiter les demandes de retour'], ['Envoyer les factures'], ['Tenir le stock à jour'], ['Demander un avis après la livraison'], ['Répondre aux clients, même le soir', 1]],
  'Artisan et services': [['Préparer les devis'], ['Relancer les devis sans réponse'], ['Relancer les factures impayées'], ['Confirmer et rappeler les rendez-vous'], ['Répondre quand vous êtes sur un chantier', 1], ['Ranger les e-mails et les pièces jointes']]
};
let prixBocal = 0; const choix = new Map(), onglets = $('#metiers'), liste = $('#taches');
const noms = Object.keys(METIERS);
onglets.innerHTML = noms.map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('');
$$('button', onglets).forEach((b, i) => b.onclick = () => { $$('button', onglets).forEach(x => x.setAttribute('aria-pressed', x === b)); lister(noms[i]); });
function lister(n) {
  liste.innerHTML = METIERS[n].map(([t, a]) => `<label><input type="checkbox" value="${t}" ${choix.has(t) ? 'checked' : ''}><span>${t}</span></label>`).join('');
  $$('input', liste).forEach((c, i) => c.onchange = () => { if (c.checked) { choix.set(c.value, METIERS[n][i][1]); envoler(c.parentElement); } else choix.delete(c.value); bocal(); });
}
// La bille quitte l'étiquette et file dans le bocal.
let enVol = 0;
function envoler(etiquette) {
  const but = $('#bocal').getBoundingClientRect(); if (calme || !bocal3d || but.bottom < 0 || but.top > innerHeight) return;
  const d = etiquette.getBoundingClientRect(), bille = document.createElement('i'), x0 = d.left + 17, y0 = d.top + d.height / 2 - 15, x1 = but.left + but.width / 2 - 15, y1 = but.top + but.height * .03;
  bille.className = 'volante'; document.body.append(bille);
  const images = [...Array(13)].map((_, i) => { const k = i / 12; return { transform: `translate(${x0 + (x1 - x0) * k}px,${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 120}px) scale(${1 + k * but.width / 520 * .9})` }; });
  enVol++; bille.animate(images, { duration: 520, easing: 'cubic-bezier(.35,.1,.6,1)' }).onfinish = () => { bille.parentNode?.removeChild(bille); enVol--; bocal3d.nombre(Math.max(0, choix.size - enVol)); };
}
const toile2 = $('#bocal'), g2 = toile2.getContext('2d'); let billes = [], actif = false, repos = 0;
const L = 420, H = 460, r0 = 41;
{ const d = Math.min(devicePixelRatio, 2); toile2.width = L * d; toile2.height = H * d; g2.scale(d, d); }
function plat(n) {
  while (billes.length > n) billes.splice(billes.length - 1, 1);
  while (billes.length < n) { const k = billes.length; billes.push({ x: L / 2 + ((k * 53) % 90) - 45, y: -40 - (k % 3) * 60, px: 0, py: 0, a: k }); const b = billes[k]; b.px = b.x - ((k % 2) * 2 - 1); b.py = b.y; }
  repos = 0; if (calme) { for (let i = 0; i < 400; i++) physique(); peindre(); } else if (!actif) { actif = true; requestAnimationFrame(boucle); }
}
function bocal() {
  const n = choix.size; if (bocal3d) bocal3d.nombre(Math.max(0, n - enVol)); else plat(n);
  $$('button', onglets).forEach((b, i) => { const k = METIERS[noms[i]].filter(([t]) => choix.has(t)).length; b.innerHTML = noms[i] + (k ? ` <b>${k}</b>` : ''); });
  const agent = [...choix.values()].some(Boolean), p = !n ? 0 : agent || n > 3 ? 990 : n > 1 ? 490 : 190;
  prixBocal = p; $('#px').textContent = p === 990 ? 'dès 990 €' : p ? p + ' €' : 'dès 190 €';
  $('#pq').textContent = !n ? 'Touchez une tâche, elle tombe dans le bocal.' : p === 190 ? 'La plus pénible en moins.' : p === 490 ? (n === 2 ? 'Deux tâches reliées. Il vous en reste une à choisir, au même prix.' : 'Trois tâches reliées entre elles, soit 163 € la tâche.') : agent ? 'Un agent IA qui répond à vos clients, avec vos règles.' : `${n} tâches dans un seul système.`;
  $('#versform').textContent = n ? 'Recevoir mon plan gratuit' : 'Décrire une autre tâche';
}
function physique() {
  const g = .5, bas = H - 26, ga = 38, dr = L - 38;
  for (const b of billes) { const vx = (b.x - b.px) * .985, vy = (b.y - b.py) * .985; b.px = b.x; b.py = b.y; b.x += vx; b.y += vy + g; b.a += vx / r0; }
  for (let t = 0; t < 6; t++) {
    for (let i = 0; i < billes.length; i++) for (let j = i + 1; j < billes.length; j++) { const a = billes[i], b = billes[j], dx = b.x - a.x || .01, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, e = 2 * r0 - d; if (e > 0) { const x = dx / d * e / 2, y = dy / d * e / 2; a.x -= x; a.y -= y; b.x += x; b.y += y; } }
    for (const b of billes) { if (b.y > bas - r0) { b.y = bas - r0; b.px += (b.x - b.px) * .04; } if (b.x < ga + r0) b.x = ga + r0; if (b.x > dr - r0) b.x = dr - r0; }
  }
}
function bord(c) { c.beginPath(); c.moveTo(24, 26); c.lineTo(24, H - 74); c.quadraticCurveTo(24, H - 14, 84, H - 14); c.lineTo(L - 84, H - 14); c.quadraticCurveTo(L - 24, H - 14, L - 24, H - 74); c.lineTo(L - 24, 26); }
function peindre() {
  const c = g2; c.clearRect(0, 0, L, H); bord(c); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill();
  for (const b of billes) {
    const d = c.createRadialGradient(b.x - 13, b.y - 16, 3, b.x, b.y, r0); d.addColorStop(0, '#FFF1C9'); d.addColorStop(.34, '#F3C865'); d.addColorStop(1, '#C98B1E');
    c.fillStyle = d; c.beginPath(); c.arc(b.x, b.y, r0 - .5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(b.x - 14, b.y - 19, 8, 5, -.6, 0, 7); c.fill();
  }
  bord(c); c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke();
}
function boucle() { physique(); peindre(); const v = billes.reduce((s, b) => s + Math.abs(b.x - b.px) + Math.abs(b.y - b.py), 0); repos = v < .4 ? repos + 1 : 0; if (repos > 40) { actif = false; return; } requestAnimationFrame(boucle); }
lister(noms[0]); peindre(); bocal();
$('#versform').onclick = () => { if (choix.size) { formule = prixBocal === 990 ? 'systeme' : prixBocal === 490 ? 'trois' : 'une'; montrerChoix(); $('#tache').value = 'Je ne veux plus : ' + [...choix.keys()].map(t => t.toLowerCase()).join(', ') + '. '; } versFormulaire(() => $('#tache').focus({ preventScroll: true })); };

// Sur un écran étroit le formulaire est sous le texte : on y va directement, pour voir la formule et la tâche déjà remplies.
function versFormulaire(ensuite) {
  if (ensuite) { let fait = false; const fin = () => { if (!fait) { fait = true; ensuite(); } }; addEventListener('scrollend', fin, { once: true }); setTimeout(fin, calme ? 50 : 3000); }
  (matchMedia('(max-width:999px)').matches ? $('form') : $('#plan')).scrollIntoView({ behavior: calme ? 'auto' : 'smooth' });
}

/* ---------- 3. Le reste ---------- */
// Titres : la bille du point se pose quand on les voit.
$$('.jour h2,.soiree h2').forEach(h => vu(h, () => h.classList.add('vu'), '0px 0px -18% 0px'));
// Le calcul du temps rendu.
const cMin = $('#cMin'), cTaux = $('#cTaux'), semaines = n => n < 1.5 ? 'une semaine' : n < 9 ? Math.round(n) + ' semaines' : Math.round(n / 4.33) + ' mois';
function calcul() {
  const m = +cMin.value, e = +cTaux.value, h = m * 21 / 60, parSemaine = h * e / 4.33;
  for (const c of [cMin, cTaux]) c.style.setProperty('--v', (c.value - c.min) / (c.max - c.min) * 100 + '%');
  $('#oMin').textContent = m + ' min'; $('#oTaux').textContent = e + ' €';
  const hr = h < 10 ? Math.round(h * 10) / 10 : Math.round(h);
  $('#verdict').textContent = `${String(hr).replace('.', ',')} h par mois, soit ${String(Math.round(hr * e)).replace(/(?=\d{3}$)/, h * e >= 1000 ? '\u00a0' : '')} € de votre temps.`;
  $('#am1').textContent = `À ${m} min par jour et ${e} € de l’heure, remboursée en ${semaines(190 / parSemaine)} environ.`;
  $('#am3').textContent = `À ${m} min par jour chacune, remboursées en ${semaines(490 / 3 / parSemaine)} environ.`;
}
cMin.oninput = cTaux.oninput = calcul; calcul();
// La formule choisie suit jusqu'au formulaire.
const FORMULES = { une: 'Une tâche, 190 €', trois: 'Trois tâches reliées, 490 €', systeme: 'Un système complet, dès 990 €' }; let formule = '';
const avec = $('#avec'), choixF = $('#choix');
function montrerChoix() { choixF.hidden = !formule; $('span', choixF).textContent = formule ? `Votre formule : ${FORMULES[formule]}${avec.getAttribute('aria-checked') === 'true' ? ', puis 99 € par mois de suivi' : ''}.` : ''; }
avec.onclick = () => { const o = avec.getAttribute('aria-checked') !== 'true'; avec.setAttribute('aria-checked', o); $('span', avec).textContent = o ? 'Suivi ajouté' : 'Ajouter le suivi'; $('.offres').classList.toggle('avec99', o); montrerChoix(); };
$$('.offre').forEach(o => $('.bouton', o).addEventListener('click', e => { e.preventDefault(); formule = o.dataset.offre; montrerChoix(); versFormulaire(); }));
$('button', choixF).onclick = () => { formule = ''; montrerChoix(); $('#tache').focus(); };
// Entre vos mains : quatre billes roulent ensemble dans le rail, chacune s'arrête à sa décision.
{
  const z = $('.mains'), svg = $('svg', z), blocs = $$(':scope>div', z), n = blocs.length;
  let chemin, long = 0, arrets = [], table = [], r = 0, tete = 0, but = 0, court = false, ronds = [];
  const marche = $('#arret');
  const aLaHauteur = y => { const i = table.findIndex(v => v >= y - .01); if (i < 0) return long; if (!i) return 0; return long * (i - 1 + (y - table[i - 1]) / ((table[i] - table[i - 1]) || 1)) / 400; };
  function tracer() {
    const petit = parseFloat(getComputedStyle(z).getPropertyValue('--large')) < 100; r = petit ? 13 : 21;
    const xa = petit ? 17 : 30, xb = petit ? 45 : 116, haut = z.getBoundingClientRect().top, y1 = matchMedia('(max-width:999px)').matches ? -8 : -70;
    const pts = blocs.map((b, i) => { const q = b.getBoundingClientRect(); return [i % 2 ? xb : xa, q.top - haut + (petit ? 38 : q.height / 2)]; });
    let d = `M${xb} ${y1}`, x0 = xb, y0 = y1;
    for (const [x, y] of pts) { const m = (y0 + y) / 2; d += `C${x0} ${m} ${x} ${m} ${x} ${y}`; x0 = x; y0 = y; }
    const T = (c, w, p = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${p}/>`;
    svg.innerHTML = T('#C3CEEB', r * 2 + 12) + T('#E4EAF8', r * 2 + 6) + T('#fff', petit ? 3 : 4, `opacity=".75" transform="translate(${-r * .62} 0)"`)
      + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="#C3CEEB"/><circle cx="${x}" cy="${y}" r="${r + 3}" fill="#AEBCE2"/>`).join('')
      + pts.map(() => `<g><ellipse cx="3" cy="${r * .5}" rx="${r}" ry="${r * .8}" fill="#14205a" opacity=".2"/><circle r="${r}" fill="url(#gPerle)"/></g>`).join('');
    chemin = $('path', svg); long = chemin.getTotalLength(); ronds = $$('g', svg);
    table = []; for (let i = 0; i <= 400; i++) table.push(chemin.getPointAtLength(long * i / 400).y);
    arrets = pts.map(([, y]) => aLaHauteur(y)); placer(); suivre();
  }
  function placer() {
    ronds.forEach((g, k) => { const s = Math.max(0, Math.min(arrets[k], tete - (n - 1 - k) * (r * 2 + 1))), p = chemin.getPointAtLength(s); g.setAttribute('transform', `translate(${p.x} ${p.y})`); blocs[k].classList.toggle('la', s >= arrets[k] - r); });
  }
  // La bille k arrive à sa place quand son bloc passe aux deux tiers de l'écran.
  function suivre() {
    if (!chemin) return;
    const y = innerHeight * .66 - z.getBoundingClientRect().top, file = (n - 1) * (r * 2 + 1);
    but = calme || y > table[400] ? long + file : y <= table[0] ? 0 : aLaHauteur(y) + file * Math.min(1, Math.max(0, 1 - (aLaHauteur(y) - arrets[0]) / (long - arrets[0] || 1)));
    if (!court) { court = true; requestAnimationFrame(pas); }
  }
  function pas() { const e = but - tete; tete += calme ? e : e * .16; if (Math.abs(e) < .4) tete = but; placer(); if (tete !== but) requestAnimationFrame(pas); else court = false; }
  document.fonts.ready.then(tracer); new ResizeObserver(tracer).observe(z); addEventListener('scroll', suivre, { passive: true });
  $$('#rembourse button').forEach(b => b.onclick = () => { $$('#rembourse button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#rembourse [role=status]').textContent = b.dataset.r; });
  marche.onclick = () => { const o = marche.getAttribute('aria-checked') !== 'true'; marche.setAttribute('aria-checked', o); $('b', marche).textContent = o ? 'En marche' : 'En pause'; $('small', marche).textContent = o ? 'Appuyez, tout s’arrête. Ce bouton est à vous.' : 'Plus rien ne part. Appuyez pour relancer.'; document.body.classList.toggle('pause', !o); bouton3d?.etat(o); };
  marche.onpointerdown = () => bouton3d?.appuie(true); for (const e of ['pointerup', 'pointerleave', 'pointercancel']) marche.addEventListener(e, () => bouton3d?.appuie(false));
}
// L'affiche de chaque démo n'est téléchargée qu'à l'approche : elle ne ralentit pas l'ouverture de la page.
$$('.demo').forEach(d => { const v = $('video', d); vu(d, () => { v.poster = v.dataset.poster; }, '900px 0px'); $('button', d).onclick = () => { d.classList.add('joue'); v.controls = true; v.play(); }; v.onplay = () => $$('video').forEach(o => o !== v && o.pause()); });
// Le formulaire part vers /api/plan. Si l'envoi échoue, on le dit et on donne l'adresse e-mail : aucune demande perdue en silence.
const ouvert = Date.now(), formulaire = $('form'), envoyer = $('.bouton', formulaire), recu = $('#recu');
formulaire.onsubmit = async e => {
  e.preventDefault(); const ok = { tache: $('#tache').value.trim().length > 9, mail: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test($('#mail').value.trim()), accord: $('#accord').checked }; let premier;
  for (const k in ok) { const c = $('#' + k); c.setAttribute('aria-invalid', !ok[k]); $('.erreur', c.closest('label')).hidden = ok[k]; if (!ok[k]) premier ??= c; }
  recu.textContent = ''; if (premier) return premier.focus();
  envoyer.disabled = true; envoyer.textContent = 'Envoi…';
  try {
    const r = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tache: $('#tache').value, outils: $('#outils').value, email: $('#mail').value, accord: true, formule, suivi: avec.getAttribute('aria-checked') === 'true', site: $('#site').value, duree: Date.now() - ouvert }) });
    if (!r.ok) throw new Error(r.status);
    formulaire.classList.add('parti'); recu.textContent = 'Bien reçu. Je vous réponds avec votre plan et son prix.';
  } catch { 
    // Secours : la même demande, déjà rédigée dans la messagerie du visiteur.
    recu.innerHTML = 'L’envoi n’a pas abouti. <a>Ouvrez votre demande dans un e-mail</a>, elle est déjà rédigée : il ne reste qu’à l’envoyer à contact@getbloo.fr.';
    const outils = $('#outils').value.trim(), texte = [$('#tache').value.trim(), outils && 'Mes outils : ' + outils, formule && 'Formule : ' + FORMULES[formule]].filter(Boolean).join('\n\n');
    $('a', recu).href = 'mailto:contact@getbloo.fr?subject=' + encodeURIComponent('Mon plan gratuit') + '&body=' + encodeURIComponent(texte.slice(0, 1500));
  }
  // La page raccourcit ou le message naît sous l'écran : on le ramène au milieu.
  recu.focus({ preventScroll: true }); recu.scrollIntoView({ block: 'center', behavior: 'instant' });
  envoyer.disabled = false; envoyer.textContent = 'Recevoir mon plan gratuit';
};
vu($('.enseigne'), () => $('.enseigne').classList.add('tombe'), '0px 0px -30% 0px');
