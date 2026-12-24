import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { table } from './table.js';
gsap.registerPlugin(ScrollTrigger);
// La barre d'adresse du téléphone change la hauteur de l'écran : on n'en tient pas compte, sinon la page saute.
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = document.documentElement.classList.contains('calme');
const vu = (el, f, marge = '0px 0px -18% 0px') => new IntersectionObserver((l, o) => l.forEach(e => { if (e.isIntersecting) { f(); o.disconnect(); } }), { rootMargin: marge }).observe(el);
const visible = (el, f) => new IntersectionObserver(l => f(l[l.length - 1].isIntersecting), { threshold: .2 }).observe(el);
const ok = '<svg class="ico" aria-hidden="true"><use href="#i-ok"/></svg>';

table({ gsap, ScrollTrigger, calme });

/* ---------- Liens internes : défilement doux, sans toucher au défilement de la page ---------- */
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const but = $(a.getAttribute('href')); if (!but) return; e.preventDefault();
  if (a.closest('.offre')) return;
  but.scrollIntoView({ behavior: calme ? 'auto' : 'smooth' }); history.replaceState(null, '', a.getAttribute('href'));
  if (a.classList.contains('saut')) { but.tabIndex = -1; but.focus({ preventScroll: true }); }
}));
$$('.monte,.contrat').forEach(h => vu(h, () => h.classList.add('vu')));

/* ---------- Trois métiers : chaque scène se joue une fois, quand on y arrive ---------- */
const JEUX = {
  resto: (t, p) => t.from($('.bulle', p), { scale: .6, opacity: 0, transformOrigin: '0 100%', duration: .5, ease: 'back.out(1.7)' })
    .from($$('.salle i:not(.libre)', p), { scale: 0, duration: .4, stagger: .06, ease: 'back.out(2)' }, '+=.5')
    .from($('.libre', p), { scale: 0, duration: .7, ease: 'elastic.out(1,.55)' }, '+=.35')
    .from($('.rep', p), { scale: .6, opacity: 0, transformOrigin: '100% 100%', duration: .5, ease: 'back.out(1.7)' }, '+=.25'),
  boutique: (t, p) => t.from($('.commande', p), { y: -60, opacity: 0, rotation: -5, duration: .6, ease: 'back.out(1.6)' })
    .from($('.stock', p), { opacity: 0, duration: .4 }, '+=.2')
    .fromTo($$('.stock span', p), { y: 0 }, { yPercent: -100, duration: .7, ease: 'back.inOut(1.6)' }, '+=.35')
    .from($('.fente>div', p), { yPercent: -101, duration: 1.5, ease: 'steps(14)' }, '+=.1')
    .from($('.colle', p), { opacity: 0, x: -12, duration: .4 }, '+=.15'),
  artisan: (t, p) => {
    const li = $$('li', p), j = $$('.jours i', p);
    t.from($('.devis', p), { y: 50, opacity: 0, rotation: 2, duration: .6, ease: 'power3.out' }).from(j, { scale: 0, duration: .35, stagger: .16, ease: 'back.out(2)' }, '+=.1');
    [2, 7, 8].forEach((k, i) => t.from(li[i], { opacity: 0, x: -18, duration: .4 }, `<${i ? (k - [2, 7, 8][i - 1]) * .16 : .4}`));
    t.from($('.paraphe path', p), { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.3, ease: 'power1.inOut' }, '+=.3');
  }
};
if (calme) $$('.stock').forEach(s => s.classList.add('plat'));
else $$('.plan').forEach(p => { const t = gsap.timeline({ paused: true }); JEUX[p.dataset.jeu](t, p); vu($('.jeu', p), () => t.play(), '0px 0px -30% 0px'); });

/* ---------- La phrase qui change ---------- */
{
  const l = $$('.phrases p'); let i = 0, minuterie;
  visible($('.phrases'), v => { clearInterval(minuterie); if (v && !calme) minuterie = setInterval(() => { l[i].classList.remove('la'); i = (i + 1) % l.length; l[i].classList.add('la'); }, 4200); });
}

/* ---------- Les démos : un écran, deux films ---------- */
{
  const ecran = $('.ecran'), films = $$('video', ecran), choix = $$('.films button'), lire = $('button', ecran); let n = 0;
  vu(ecran, () => films.forEach(v => { v.poster = v.dataset.poster; }), '900px 0px');
  const jouer = () => { ecran.classList.add('joue'); films[n].controls = true; films[n].play().catch(() => { ecran.classList.remove('joue'); }); };
  lire.onclick = jouer;
  choix.forEach((b, k) => b.onclick = () => {
    const enCours = ecran.classList.contains('joue'); films[n].pause(); films[n].classList.remove('la'); n = k; films[n].classList.add('la');
    choix.forEach(x => x.setAttribute('aria-pressed', x === b)); if (enCours) jouer();
  });
}

/* ---------- La liste et son ticket ---------- */
const METIERS = {
  'Restaurant': [['Répondre aux demandes de réservation', 1], ['Rappeler la réservation la veille'], ['Répondre aux mêmes questions', 1], ['Demander un avis après le repas'], ['Faire le point des ventes du jour'], ['Préparer les commandes fournisseurs']],
  'Boutique': [['Répondre à « où est mon colis ? »'], ['Traiter les demandes de retour'], ['Envoyer les factures'], ['Tenir le stock à jour'], ['Demander un avis après la livraison'], ['Répondre aux clients, même le soir', 1]],
  'Artisan et services': [['Préparer les devis'], ['Relancer les devis sans réponse'], ['Relancer les factures impayées'], ['Confirmer et rappeler les rendez-vous'], ['Répondre quand vous êtes sur un chantier', 1], ['Ranger les e-mails et les pièces jointes']]
};
let prixListe = 0; const choix = new Map(), onglets = $('#metiers'), liste = $('#taches'), lignes = $('#lignes'), noms = Object.keys(METIERS);
const cMin = $('#cMin'), cTaux = $('#cTaux'), semaines = n => n < 1.5 ? 'une semaine' : n < 9 ? Math.round(n) + ' semaines' : Math.round(n / 4.33) + ' mois';
onglets.innerHTML = noms.map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('');
$$('button', onglets).forEach((b, i) => b.onclick = () => { $$('button', onglets).forEach(x => x.setAttribute('aria-pressed', x === b)); lister(noms[i]); });
function lister(n) {
  liste.innerHTML = METIERS[n].map(([t]) => `<label><input type="checkbox" value="${t}" ${choix.has(t) ? 'checked' : ''}><span>${t}</span></label>`).join('');
  $$('input', liste).forEach((c, i) => c.onchange = () => {
    if (c.checked) { choix.set(c.value, METIERS[n][i][1]); const li = document.createElement('li'); li.className = 'neuf'; li.dataset.t = c.value; li.innerHTML = `<span>${ok}${c.value}</span>`; lignes.append(li); }
    else { choix.delete(c.value); $$('li', lignes).find(l => l.dataset.t === c.value)?.remove(); }
    estimer();
  });
}
function estimer() {
  const n = choix.size, agent = [...choix.values()].some(Boolean), p = !n ? 0 : agent || n > 3 ? 990 : n > 1 ? 490 : 190; prixListe = p;
  $('.vide', lignes)?.remove(); if (!n) lignes.innerHTML = '<li class="vide">Rien pour l’instant. Touchez une tâche, elle s’imprime ici.</li>';
  $$('button', onglets).forEach((b, i) => { const k = METIERS[noms[i]].filter(([t]) => choix.has(t)).length; b.innerHTML = noms[i] + (k ? ` <b>${k}</b>` : ''); });
  $('#px').textContent = p === 990 ? 'dès 990 €' : p ? p + ' €' : 'dès 190 €';
  $('#pq').textContent = !n ? 'Payé une fois.' : p === 190 ? 'Payé une fois. La plus pénible en moins.' : p === 490 ? (n === 2 ? 'Deux tâches reliées. Il vous en reste une à choisir, au même prix.' : 'Trois tâches reliées entre elles, soit 163 € la tâche.') : agent ? 'Un agent IA répond à vos clients, avec vos règles.' : `${n} tâches dans un seul système.`;
  const m = +cMin.value, e = +cTaux.value, h = m * 21 / 60, hr = h < 10 ? Math.round(h * 10) / 10 : Math.round(h), euros = Math.round(hr * e);
  for (const c of [cMin, cTaux]) c.style.setProperty('--v', (c.value - c.min) / (c.max - c.min) * 100 + '%');
  $('#oMin').textContent = m + ' min'; $('#oTaux').textContent = e + ' €';
  $('#verdict').textContent = `${String(hr).replace('.', ',')} h par mois, soit ${euros.toLocaleString('fr-FR')} € de votre temps`;
  $('#amorti').textContent = `Remboursé en ${semaines((p || 190) / (h * e / 4.33))} environ.`;
}
cMin.oninput = cTaux.oninput = estimer; lister(noms[0]); estimer();
$('#versform').onclick = () => { if (choix.size) { formule = prixListe === 990 ? 'systeme' : prixListe === 490 ? 'trois' : 'une'; montrerChoix(); $('#tache').value = 'Je ne veux plus : ' + [...choix.keys()].map(t => t[0].toLowerCase() + t.slice(1)).join(', ') + '. '; } versFormulaire(); };

/* ---------- Les prix ---------- */
{
  const s = $$('.suite span'); let k = 0, minuterie; const pas = () => { k = (k + 1) % 6; s.forEach((x, i) => x.classList.toggle('la', i < k)); };
  if (calme) s.forEach(x => x.classList.add('la')); else visible($('.suite'), v => { clearInterval(minuterie); if (v) minuterie = setInterval(pas, 700); });
}
const FORMULES = { une: 'Une tâche, 190 €', trois: 'Trois tâches reliées, 490 €', systeme: 'Un système complet, dès 990 €' }; let formule = '';
const avec = $('#avec'), choixF = $('#choix');
function montrerChoix() { choixF.hidden = !formule; $('span', choixF).textContent = formule ? `Votre formule : ${FORMULES[formule]}${avec.getAttribute('aria-checked') === 'true' ? ', puis 99 € par mois de suivi' : ''}.` : ''; }
avec.onclick = () => { const o = avec.getAttribute('aria-checked') !== 'true'; avec.setAttribute('aria-checked', o); $('span', avec).textContent = o ? 'Suivi ajouté' : 'Ajouter le suivi'; $('.offres').classList.toggle('avec99', o); montrerChoix(); };
$$('.offre').forEach(o => $('.bouton', o).addEventListener('click', () => { formule = o.dataset.offre; montrerChoix(); versFormulaire(); }));
$('button', choixF).onclick = () => { formule = ''; montrerChoix(); $('#tache').focus(); };
// Sur un écran étroit le formulaire est sous le texte : on y va directement.
function versFormulaire() { (matchMedia('(max-width:1099px)').matches ? $('form') : $('#plan')).scrollIntoView({ behavior: calme ? 'auto' : 'smooth' }); }

/* ---------- Vos décisions ---------- */
{
  const CAS = [
    ['Rembourser Mme Morel ?', '34 €. Le colis est arrivé cassé, la photo est jointe.', ['Oui', 'C’est remboursé, et Mme Morel est prévenue.'], ['Non', 'Rien ne part. Une réponse vous est proposée, à relire.']],
    ['Livrer en Corse ?', 'Un client le demande. Ce n’est pas dans vos tarifs, alors personne n’a inventé de prix.', ['Oui, à 19 €', 'Le client reçoit votre prix. Il est noté pour la prochaine fois.'], ['Non', 'Le client reçoit un refus poli, avec vos mots.']],
    ['Un client est mécontent.', '« Ça fait deux fois que je vous écris pour cette livraison. »', ['Je l’appelle', 'Son numéro et tout l’historique sont sous vos yeux.'], ['Voir un brouillon', 'Le brouillon est prêt. Il attend votre relecture.']]
  ];
  const pile = $('#pile'), dit = $('#tranche');
  const ranger = () => $$('article:not(.parti-d):not(.parti-g)', pile).forEach((a, i) => { a.dataset.n = i; a.style.setProperty('--n', i); a.style.zIndex = 9 - i; a.inert = i > 0; });
  function poser() {
    pile.innerHTML = CAS.map(([t, d, o, n]) => `<article><h3>${t}</h3><p>${d}</p><div><button type="button" class="bouton bleu">${o[0]}</button><button type="button" class="bouton non">${n[0]}</button></div></article>`).join('') + '<article class="fini"><h3>C’est tout pour aujourd’hui.</h3><p>Le reste s’est fait sans vous. Votre café est encore chaud.</p><div><button type="button" class="bouton bleu">Recommencer</button></div></article>';
    $$('article', pile).forEach((a, i) => $$('button', a).forEach((b, k) => b.onclick = () => {
      if (i === CAS.length) { dit.textContent = ''; poser(); $('button', pile).focus({ preventScroll: true }); return; }
      dit.textContent = CAS[i][2 + k][1]; a.classList.add(k ? 'parti-g' : 'parti-d'); a.inert = true; ranger(); $('article[data-n="0"]:not(.parti-d):not(.parti-g) button', pile)?.focus({ preventScroll: true });
    }));
    ranger();
  }
  poser();
  const arret = $('#arret');
  arret.onclick = () => { const o = arret.getAttribute('aria-checked') !== 'true'; arret.setAttribute('aria-checked', o); $('b', arret).textContent = o ? 'En marche' : 'En pause'; $('small', arret).textContent = o ? 'Un doute ? Appuyez, tout s’arrête.' : 'Plus rien ne part. Appuyez pour relancer.'; document.body.classList.toggle('pause', !o); pile.inert = !o; };
}

/* ---------- Le formulaire part vers /api/plan. S'il échoue, on le dit et on donne l'adresse e-mail. ---------- */
const ouvert = Date.now(), formulaire = $('form'), envoyer = $('.bouton', formulaire), recu = $('#recu');
formulaire.onsubmit = async e => {
  e.preventDefault(); const bon = { tache: $('#tache').value.trim().length > 9, mail: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test($('#mail').value.trim()), accord: $('#accord').checked }; let premier;
  for (const k in bon) { const c = $('#' + k); c.setAttribute('aria-invalid', !bon[k]); $('.erreur', c.closest('label')).hidden = bon[k]; if (!bon[k]) premier ??= c; }
  recu.textContent = ''; if (premier) return premier.focus();
  envoyer.disabled = true; envoyer.textContent = 'Envoi…';
  try {
    const r = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tache: $('#tache').value, outils: $('#outils-c').value, email: $('#mail').value, accord: true, formule, suivi: avec.getAttribute('aria-checked') === 'true', site: $('#site').value, duree: Date.now() - ouvert }) });
    if (!r.ok) throw new Error(r.status);
    formulaire.classList.add('parti'); recu.textContent = 'Bien reçu. Je vous réponds avec votre plan et son prix.';
  } catch {
    recu.innerHTML = 'L’envoi n’a pas abouti. <a>Ouvrez votre demande dans un e-mail</a>, elle est déjà rédigée : il ne reste qu’à l’envoyer à contact@getbloo.fr.';
    const outils = $('#outils-c').value.trim(), texte = [$('#tache').value.trim(), outils && 'Mes outils : ' + outils, formule && 'Formule : ' + FORMULES[formule]].filter(Boolean).join('\n\n');
    $('a', recu).href = 'mailto:contact@getbloo.fr?subject=' + encodeURIComponent('Mon plan gratuit') + '&body=' + encodeURIComponent(texte.slice(0, 1500));
  }
  recu.focus({ preventScroll: true }); recu.scrollIntoView({ block: 'center', behavior: 'instant' });
  envoyer.disabled = false; envoyer.textContent = 'Recevoir mon plan gratuit';
};
