// La machine à billes : un mur, un rail, des messages qui roulent. Blanc = à faire ou à vous, jaune = fait.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pas = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const G = 3, D = 8.2, R = .52, BILLE = .43;

// Rail en gouttière, ouvert vers le visiteur.
function gouttiere(courbe, n, u0 = 0, u1 = 1) {
  const A = 1.72, ep = .09, arc = 14, bandes = [];
  const tours = [];
  for (let i = 0; i <= n; i++) {
    const u = clamp(u0 + (u1 - u0) * i / n), p = courbe.getPointAt(u), t = courbe.getTangentAt(u);
    const nn = new THREE.Vector3(0, 0, 1).cross(t).normalize(), b = t.clone().cross(nn).normalize();
    tours.push({ p, nn, b });
  }
  const bande = profil => {
    const pos = [], idx = [], m = profil.length;
    for (const { p, nn, b } of tours) for (const [a, r] of profil) {
      const s = Math.sin(a) * r, c = -Math.cos(a) * r;
      pos.push(p.x + nn.x * s + b.x * c, p.y + nn.y * s + b.y * c, p.z + nn.z * s + b.z * c);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) {
      const k = i * m + j; idx.push(k, k + 1, k + m, k + 1, k + m + 1, k + m);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); bandes.push(g);
  };
  const angles = [...Array(arc + 1)].map((_, i) => -A + 2 * A * i / arc);
  bande(angles.map(a => [a, R])); bande(angles.map(a => [a, R + ep]));
  bande([[A, R], [A, R + ep]]); bande([[-A, R], [-A, R + ep]]);
  return mergeGeometries(bandes); // un seul objet à dessiner par rail
}

// Suite de rails en zigzag. boucle = looping sur ce rail.
function trace(rails, fin) {
  const pts = [];
  rails.forEach(({ y, d, boucle }, k) => {
    const x0 = d > 0 ? G : D, x1 = d > 0 ? D : G, L = t => V(x0 + (x1 - x0) * t, y + .45 - .9 * t);
    if (boucle) {
      const c = L(.5), r = 1.35;
      pts.push(L(0), L(.22));
      for (let a = 0; a <= 8; a++) {
        const w = a / 8 * Math.PI * 2;
        pts.push(V(c.x + d * (Math.sin(w) * r + (a / 8 - .5) * .7), c.y + r - Math.cos(w) * r, 1.25 * Math.sin(a / 8 * Math.PI) * (a > 4 ? 1 : .55) + (a > 4 ? .25 : 0)));
      }
      pts.push(L(.8), L(1));
    } else pts.push(L(0), L(.33), L(.66), L(1));
    const s = rails[k + 1];
    if (s) pts.push(V(x1 + d * 1.05, (y - .45 + s.y + .45) / 2));
  });
  if (fin) pts.push(...fin);
  const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); c.arcLengthDivisions = 1500; return c;
}

function texte(lignes, { w = 960, h = 330, fond, encre, taille = 96 }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = fond; g.fillRect(0, 0, w, h);
  g.fillStyle = encre; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `650 ${taille}px Titre, sans-serif`; if ('letterSpacing' in g) g.letterSpacing = '-3px';
  while (Math.max(...lignes.map(l => g.measureText(l).width)) > w - 90) { taille -= 4; g.font = `650 ${taille}px Titre, sans-serif`; }
  lignes.forEach((l, i) => g.fillText(l, w / 2, h / 2 + 6 + (i - (lignes.length - 1) / 2) * taille * 1.06));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

window.machineBLOO = async function ({ toile, bulles, messages, calme, surEtape }) {
  const rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'high-performance' });
  const petit = matchMedia('(max-width: 800px)').matches;
  let finesse = Math.min(devicePixelRatio, petit ? 1.75 : 1.5); rendu.setPixelRatio(finesse); // baisse toute seule si l'appareil peine
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFShadowMap;
  rendu.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 120);
  const pm = new THREE.PMREMGenerator(rendu); const reflet = pm.fromScene(new RoomEnvironment(), .04).texture; // envMap par matière : avec scene.environment, envMapIntensity est ignoré

  const ambiance = new THREE.HemisphereLight(0xffffff, 0x8fa4ff, 1), soleil = new THREE.DirectionalLight(0xffffff, 2.4);
  soleil.castShadow = true; soleil.shadow.mapSize.setScalar(1024); soleil.shadow.radius = 3; soleil.shadow.bias = -.0006; soleil.shadow.normalBias = .03;
  const lueur = new THREE.PointLight(0xf2c35b, 0, 9, 1.6);
  scene.add(ambiance, soleil, soleil.target, lueur);

  // Mur percé, comme un panneau d'atelier.
  const pc = document.createElement('canvas'); pc.width = pc.height = 128; const pg = pc.getContext('2d');
  pg.fillStyle = '#fff'; pg.fillRect(0, 0, 128, 128); pg.fillStyle = '#c9cfee'; pg.beginPath(); pg.arc(64, 64, 6.5, 0, 7); pg.fill();
  const trous = new THREE.CanvasTexture(pc); trous.wrapS = trous.wrapT = THREE.RepeatWrapping; trous.repeat.set(70, 90); trous.anisotropy = 8; trous.colorSpace = THREE.SRGBColorSpace;
  const mMur = new THREE.MeshLambertMaterial({ map: trous });
  const mur = new THREE.Mesh(new THREE.PlaneGeometry(84, 108), mMur); mur.position.set(3, -20, -.72); mur.receiveShadow = true; scene.add(mur);

  const mRail = new THREE.MeshStandardMaterial({ roughness: .24, side: THREE.DoubleSide, envMapIntensity: .42 });
  const mBlanc = new THREE.MeshStandardMaterial({ color: 0xf1f4ff, roughness: .25, envMapIntensity: .45 });
  const mJaune = new THREE.MeshStandardMaterial({ color: 0xe39a1c, roughness: .14, envMapIntensity: .7 });
  const ajoute = (g, m, ombre = true) => { const o = new THREE.Mesh(g, m); o.castShadow = ombre; o.receiveShadow = true; scene.add(o); return o; };

  const heros = trace([{ y: 3.9, d: -1 }, { y: .3, d: 1 }, { y: -3.3, d: -1 }, { y: -6.9, d: 1 }]);
  const pH = heros.points; pH.unshift(V(D + 5, 5.6)); heros.updateArcLengths();
  const fourche = V(5.6, -35.2);
  const recit = trace([{ y: -6.9, d: 1 }, { y: -11.3, d: -1 }, { y: -15.7, d: 1 }, { y: -21.6, d: -1, boucle: 1 }, { y: -26, d: 1 }, { y: -30.4, d: -1 }], [V(G - 1, -32.5), V(G + .2, -34.2), fourche, V(7.15, -36.3), V(7.5, -38.6)]);
  const branche = new THREE.CatmullRomCurve3([V(5.0, -35.05), V(5.0, -36), V(4.1, -36.9), V(3.8, -38.6)], false, 'centripetal');

  const pres = (c, p) => { let m = 9e9, u = 0; const cherche = (a, b, n) => { for (let i = 0; i <= n; i++) { const w = clamp(a + (b - a) * i / n), d = c.getPointAt(w).distanceToSquared(p); if (d < m) { m = d; u = w; } } }; cherche(0, 1, 240); cherche(u - .005, u + .005, 40); return u; };
  const anneau = (c, u, m, r = .86) => { const o = ajoute(new THREE.TorusGeometry(r, .17, 20, 56), m); o.position.copy(c.getPointAt(u)); o.quaternion.setFromUnitVectors(V(0, 0, 1), c.getTangentAt(u)); return o; };
  const uPorte = pres(heros, V(5.6, .3)), uFinH = pres(heros, V(5.6, -6.9)), porte = anneau(heros, uPorte, mJaune.clone());
  // Manchon où les billes d'accueil disparaissent et où celle du récit commence.
  const uDeb = pres(recit, V(5.6, -6.9));
  for (const [c, n, a, b] of [[heros, 300, 0, uFinH], [recit, petit ? 560 : 800, uDeb, 1], [branche, 60, 0, 1]]) ajoute(gouttiere(c, n, a, b), mRail);
  const man = ajoute(new THREE.CylinderGeometry(.74, .74, 1.7, 40), mBlanc); man.position.copy(recit.getPointAt(uDeb)); man.quaternion.setFromUnitVectors(V(0, 1, 0), recit.getTangentAt(uDeb));

  // Panneaux qui se retournent au passage de la bille.
  const panneaux = [
    [-11.3, ['Qui, quand ?'], ['6 personnes,', 'samedi 20 h']],
    [-15.7, ['Une table libre ?'], ['Oui, à 20 h 15']],
    [-26, ['Et la réponse ?'], ['Partie à 21 h 42']],
    [-30.4, ['Dans le planning ?'], ['Table 6 réservée']]
  ].map(([y, avant, apres]) => {
    const g = new THREE.Group(), corps = new THREE.Mesh(new RoundedBoxGeometry(5, 1.72, .22, 5, .11), mBlanc); corps.castShadow = true;
    const face = (l, fond, encre, dos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.72, 1.5), new THREE.MeshStandardMaterial({ map: texte(l, { fond, encre }), roughness: .5, envMapIntensity: .4, transparent: true })); m.position.z = dos ? -.116 : .116; if (dos) m.rotation.x = Math.PI; g.add(m); };
    g.add(corps); face(avant, '#ffffff', '#141D49'); face(apres, '#ffffff', '#2F48A8', 1);
    g.position.set(5.6, y + 1.95, .25); scene.add(g);
    return { g, u: pres(recit, V(5.6, y)), a: 0 };
  });

  // Les deux bacs d'arrivée.
  const mVerre = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .3, roughness: .05, side: THREE.DoubleSide, depthWrite: false });
  [[7.5, 'Fait'], [3.8, 'À vous']].forEach(([x, l], i) => {
    const v = ajoute(new THREE.CylinderGeometry(1.25, 1.1, 1.9, 48, 1, true), mVerre, false); v.position.set(x, -39.6, .75);
    const s = ajoute(new THREE.CylinderGeometry(1.14, 1.14, .16, 48), mBlanc); s.position.set(x, -40.55, .75);
    const e = new THREE.Mesh(new RoundedBoxGeometry(2.7, .98, .2, 4, .1), i ? mBlanc : mJaune); e.position.set(x, -41.4, .9); e.castShadow = true; scene.add(e);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.5, .82), new THREE.MeshStandardMaterial({ map: texte([l], { w: 640, h: 210, fond: i ? '#ffffff' : '#F2C35B', encre: '#141D49', taille: 120 }), roughness: .5, envMapIntensity: .3 })); f.position.set(x, -41.4, 1.005); scene.add(f);
  });
  const gB = new THREE.SphereGeometry(BILLE, 36, 24);
  for (const [x, y, z] of [[7.0, -40.05, .6], [7.95, -40.05, .7], [7.4, -40.05, 1.3]]) ajoute(gB, mJaune).position.set(x, y, z);

  const bille = () => ajoute(gB, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .14, envMapIntensity: .7, emissive: 0xd98a1a, emissiveIntensity: 0 }));
  const N = 5, file = [...Array(N)].map((_, i) => ({ o: bille(), i, m: i, u: 0, dom: bulles[i] }));
  const heroine = bille(), seconde = bille();
  const blanc = new THREE.Color(0xffffff), jaune = new THREE.Color(0xe39a1c);

  const teintes = { jour: new THREE.Color('#33499F'), nuit: new THREE.Color('#16205A'), matin: new THREE.Color('#DDE3F2'), railMatin: new THREE.Color('#93A5DA') }, teinte = new THREE.Color();
  // Descente de caméra lissée : jamais de remontée pendant le looping.
  const NC = 600, desc = []; { let m = 9e9; for (let i = 0; i <= NC; i++) { m = Math.min(m, recit.getPointAt(clamp(uDeb + (1 - uDeb) * i / NC)).y); desc.push(m); } }
  const lisse = desc.map((_, i) => { let s = 0, n = 0; for (let j = -34; j <= 34; j++) { s += desc[clamp(i + j, 0, NC)]; n++; } return s / n; });
  const yCam = p => { const f = clamp(p) * NC, i = Math.floor(f); return lisse[i] + ((lisse[Math.min(NC, i + 1)] - lisse[i]) * (f - i)); };
  const uFourche = pres(recit, V(5.0, -35.05)), pF = (uFourche - uDeb) / (1 - uDeb);

  const mats = new Map(); scene.traverse(o => { if (o.material?.isMeshStandardMaterial) { o.material.envMap = reflet; mats.set(o.material, o.material.envMapIntensity); } });

  // Voile du téléphone : le texte se lit, la machine roule derrière. Dessiné ici plutôt qu'en CSS, donc jamais repeint par la page.
  const voile = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { coul: { value: teinte }, bas: { value: .7 } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying float h; void main(){ h = .5 - position.y * .5; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'uniform vec3 coul; uniform float bas; varying float h; void main(){ gl_FragColor = vec4(coul, .86 * (1. - smoothstep(bas - .03, bas + .11, h)));\n#include <colorspace_fragment>\n}'
  })); voile.frustumCulled = false; voile.renderOrder = 99; scene.add(voile);

  let W = 0, H = 0, portrait, hAcc, hRec, zones = { accueil: .66, etapes: [.55, .4, .4, .55, .4] }, sale = true;
  const T30 = 2 * Math.tan(Math.PI / 12);
  function taille() {
    const w = innerWidth, h = toile.clientHeight || innerHeight; if (w === W && h === H) return; // la barre d'adresse du téléphone ne doit rien recalculer
    W = w; H = h; const a = W / H; portrait = a < 1; voile.visible = portrait;
    hAcc = portrait ? Math.max(8.1 / a, 13) : Math.max(11.8, 18 / a); hRec = portrait ? Math.max(7 / a, 11.5) : hAcc;
    const l = Math.max(hAcc * a / 2 + 3, 8), v = hAcc / 2 + 4; Object.assign(soleil.shadow.camera, { left: -l, right: l, top: v, bottom: -v, near: 1, far: 50 }); soleil.shadow.camera.updateProjectionMatrix();
    cam.aspect = a; cam.updateProjectionMatrix(); rendu.setSize(W, H, false); sale = true;
  }
  taille(); addEventListener('resize', taille);

  const souris = { x: 0, y: 0, sx: 0, sy: 0 };
  if (!calme) addEventListener('pointermove', e => { souris.x = e.clientX / W - .5; souris.y = e.clientY / H - .5; }, { passive: true });

  const cible = { h: 0, r: 0 }, etat = { h: 0, r: 0, bas: zones.accueil }; let etape = -1, temps = 6, avant = 0, tourne = false;
  const voir = (f, o) => { if (f.o2 !== o) f.dom.style.opacity = f.o2 = o; };
  const v3 = V(0, 0), poser = (o, c, u) => { o.position.copy(c.getPointAt(clamp(u))); o.position.z += .03; };

  function dessiner(dt, sec) {
    const but = etat.h < .5 || etape < 0 ? zones.accueil : zones.etapes[etape], ecartBas = but - etat.bas;
    // Rien ne bouge : on ne redessine pas.
    if (!sec && !sale && etat.h > .98 && Math.abs(cible.h - etat.h) + Math.abs(cible.r - etat.r) * 20 < 1e-3 && Math.abs(souris.x - souris.sx) + Math.abs(souris.y - souris.sy) < .002 && Math.abs(ecartBas) < .002 && panneaux.every(q => (q.t || 0) === q.but)) return false;
    sale = false;
    const k = sec ? 1 : 1 - Math.exp(-dt * 7);
    etat.h += (cible.h - etat.h) * k; etat.r += (cible.r - etat.r) * k;
    souris.sx += (souris.x - souris.sx) * Math.min(1, dt * 3); souris.sy += (souris.y - souris.sy) * Math.min(1, dt * 3);
    if (!calme) temps += dt;
    const p = clamp(etat.r / .9), u = uDeb + (1 - uDeb) * p;

    etat.bas += ecartBas * (sec ? 1 : 1 - Math.exp(-dt * 5)); voile.material.uniforms.bas.value = etat.bas;

    // Caméra. Au téléphone elle s'approche et suit la bille de gauche à droite ; la bille reste au milieu de la partie libre, sous le texte.
    poser(heroine, recit, u);
    const entree = pas(0, 1, etat.h), hVue = THREE.MathUtils.lerp(hAcc, hRec, entree), dist = hVue / T30, haut = portrait ? hVue * etat.bas / 2 : 1;
    const suit = portrait ? (heroine.position.x - 5.6) * entree * (1 - pas(pF - .02, 1, p)) : 0;
    let y = THREE.MathUtils.lerp(portrait ? 5.3 : 0, yCam(0) + haut, entree); if (etat.r > 0) y = Math.max(yCam(p) + haut, portrait ? -40.2 + haut : -37.6);
    const x = (portrait ? 5.6 : .95) + suit * .24; // au-delà, les panneaux sortent de l'écran
    cam.position.set(x + souris.sx * 1.6 + suit * .5, y - souris.sy * 1.1, dist); cam.lookAt(x, y, 0);
    const xs = Math.round(x), ys = Math.round(y / 2) * 2; soleil.position.set(xs - 8, ys + 11, 17); soleil.target.position.set(xs + 2, ys, 0); // par crans : les ombres ne scintillent pas

    // Lumière du récit : accueil bleu, 21 h 42 la nuit, 8 h 30 le matin.
    const matin = pas(pF - .045, pF + .015, p), nuit = pas(.35, 1, etat.h) * (1 - matin);
    teinte.copy(teintes.jour).lerp(teintes.nuit, nuit).lerp(teintes.matin, matin);
    mMur.color.copy(teinte); mRail.color.copy(teinte).lerp(blanc, .05 + .05 * nuit).lerp(teintes.railMatin, matin);
    soleil.intensity = 1.9 - .8 * nuit; ambiance.intensity = 1.65 - .35 * nuit; mats.forEach((b, m) => { m.envMapIntensity = b * (1 - .4 * nuit); });

    // Billes d'accueil
    const montre = etat.h < .98;
    file.forEach(f => {
      const t = temps * .052 + f.i / N, tour = Math.floor(t); f.u = (t - tour) * uFinH; f.o.visible = montre;
      f.m = (f.i + tour * N) % messages.length; if (!montre) { voir(f, 0); return; }
      poser(f.o, heros, f.u); const fait = pas(uPorte - .004, uPorte + .012, f.u);
      f.o.material.color.copy(blanc).lerp(jaune, fait);
      const [q, r] = messages[f.m], txt = fait > .5 ? r : q; if (f.txt !== txt) { f.dom.textContent = f.txt = txt; f.dom.classList.toggle('fait', fait > .5); f.l = f.dom.offsetWidth / 2 + 10; }
      v3.copy(f.o.position); v3.y += .62; v3.project(cam);
      const px = (v3.x + 1) / 2 * W, py = (1 - v3.y) / 2 * H, larg = f.l;
      const cache = px > W + 10 || etat.h > .3 || (portrait ? py - 40 < H * zones.accueil : py < 120); voir(f, cache ? 0 : 1);
      if (!cache) f.dom.style.transform = `translate(${clamp(px, larg + (portrait ? 0 : zones.gauche || 0), W - larg)}px,${py}px) translate(-50%,-100%)`;
    });
    const eclat = Math.max(...file.map(f => Math.max(0, 1 - Math.abs(f.u - uPorte) / .02))); porte.scale.setScalar(1 + eclat * .12);

    // Bille du récit
    heroine.visible = etat.h > .3;
    const lu = pas(panneaux[0].u - .012, panneaux[0].u + .01, u); heroine.material.color.copy(blanc).lerp(jaune, lu);
    heroine.material.emissiveIntensity = .22 * nuit * lu;
    lueur.position.copy(heroine.position); lueur.position.z += 1.4; lueur.color.copy(blanc).lerp(jaune, lu); lueur.intensity = 26 * nuit * pas(.6, 1, etat.h);
    if (u > .985) heroine.position.y -= pas(.985, 1, u) * 1.0, heroine.position.z += pas(.985, 1, u) * .7;
    // La décision qui vous revient se détache à la fourche.
    const w = clamp((u - uFourche) / (1 - uFourche)); seconde.visible = w > 0;
    if (w > 0) { poser(seconde, branche, w); seconde.position.y -= pas(.8, 1, w) * 1.45; seconde.position.z += pas(.8, 1, w) * .7; }
    panneaux.forEach(q => { const but = q.but = u > q.u - .012 ? 1 : 0, ecart = but - (q.t || 0); q.t = sec || calme ? but : (q.t || 0) + Math.sign(ecart) * Math.min(dt * 2.4, Math.abs(ecart)); q.a = pas(0, 1, q.t); q.g.rotation.x = -Math.PI * q.a; q.g.position.z = .25 + Math.sin(q.a * Math.PI) * .75;
      // Téléphone : le panneau se range avant de passer derrière le texte.
      const s = portrait ? pas(etat.bas - .04, etat.bas + .05, (y - q.g.position.y) / hVue + .5) : 1; q.g.visible = s > .01; q.g.scale.setScalar(Math.max(s, .01)); });

    const e = u < panneaux[0].u - .03 ? 0 : u < panneaux[1].u - .03 ? 1 : u < panneaux[2].u - .06 ? 2 : u < uFourche - .03 ? 3 : 4;
    if (e !== etape) { etape = e; surEtape(e); }
    rendu.render(scene, cam); return true;
  }
  // Mesure la cadence sur 45 images ; si l'appareil peine, l'image devient un peu moins fine plutôt que saccadée.
  let somme = 0, nb = 0;
  function image(t) {
    if (!tourne) return; const ms = t - avant, dt = Math.min(.05, ms / 1000 || .016); avant = t;
    if (dessiner(dt) && ms < 200) { somme += ms; if (++nb === 45) { if (somme / nb > 21 && finesse > 1) { finesse = Math.max(1, finesse - .25); rendu.setPixelRatio(finesse); } somme = nb = 0; } }
    requestAnimationFrame(image);
  }
  await rendu.compileAsync(scene, cam).catch(() => {}); dessiner(.016, true);
  return {
    defile(h, r) { cible.h = h; cible.r = r; },
    zones(z) { zones = z; sale = true; },
    marche(oui) { if (oui && !tourne) { tourne = true; requestAnimationFrame(t => { avant = t; image(t); }); } else if (!oui) tourne = false; },
    fige: () => dessiner(.016, true)
  };
};
