// L'ouverture : les tâches en 3D, calculées en direct à la définition de l'écran. Elles tourbillonnent, se rangent autour du bouton du logo, et reviennent à leur place quand on les bouscule.
import { WebGLRenderer, Scene, PerspectiveCamera, MeshStandardMaterial, MeshBasicMaterial, InstancedMesh, Mesh, Group, Object3D, Matrix4, Vector3, Quaternion, Euler, Color, DirectionalLight, HemisphereLight, PMREMGenerator, PlaneGeometry, TorusGeometry, SphereGeometry, BackSide, DoubleSide, NeutralToneMapping, PCFShadowMap, DynamicDrawUsage, Raycaster, Vector2 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), alea = (g => () => (g = (g * 16807) % 2147483647) / 2147483647)(20271), entre = (a, b) => a + (b - a) * alea();
const APPS = ['t-gmail', 't-whatsapp', 't-shopify', 't-googlesheets', 't-stripe', 't-googlecalendar'];
const ANNEAUX = {
  tel: [[1.92, .52, ['t-gmail', 'facture', 't-whatsapp', 'agenda', 't-shopify', 'enveloppe', 't-googlesheets']], [2.86, .62, ['bulle1', 'colis', 't-stripe', 'horloge', 'bulle2', 'devis', 'etoile', 't-googlecalendar', 'bulle5', 'dossier']], [3.86, .70, ['postit', 'cloche', 'bulle4', 'piece', 'ticket', 'enveloppe', 'bulle3', 'colis', 'postit2', 't-gmail', 'facture', 'etoile']]],
  bureau: [[2.0, .50, ['t-gmail', 'facture', 't-whatsapp', 'agenda', 't-shopify', 'enveloppe', 't-googlesheets', 'devis']], [3.06, .60, ['bulle1', 'colis', 't-stripe', 'horloge', 'bulle2', 'dossier', 'etoile', 't-googlecalendar', 'bulle5', 'devis', 'cloche', 'postit']], [4.25, .70, ['ticket', 'cloche', 'bulle4', 'piece', 'enveloppe', 'colis', 'bulle3', 't-gmail', 'postit2', 'facture', 'bulle1', 'agenda', 't-shopify', 'etoile', 'dossier', 'bulle5']]]
};

export async function ouvrir({ toile, hero, texte, bouton, pret, fige }) {
  const rendu = new WebGLRenderer({ canvas: toile, antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }); // sans vraie carte graphique : l'image fixe reste
  rendu.toneMapping = NeutralToneMapping; rendu.toneMappingExposure = 1.1; rendu.shadowMap.enabled = true; rendu.shadowMap.type = PCFShadowMap;
  const charge = new GLTFLoader(); charge.setMeshoptDecoder(MeshoptDecoder); const { scene: brut } = await charge.loadAsync('/accueil/medias/objets-v5.glb');
  const scene = new Scene(), cam = new PerspectiveCamera(40, 1, .1, 60), monde = new Group(); scene.add(monde);

  // ---------- Lumière : un studio photo, grande boîte blanche en haut à gauche, contre-jour froid, débouchage chaud ----------
  { const st = new Scene(), pano = (c, k, w, h, x, y, z) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
    st.add(new Mesh(new SphereGeometry(30, 32, 16), new MeshBasicMaterial({ color: new Color('#C3CDFF').multiplyScalar(.8), side: BackSide })));
    pano('#FFFFFF', 9, 9, 7, -9, 11, 7); pano('#DCE4FF', 5, 5, 9, 14, 5, 1); pano('#FFF1E2', 1.7, 14, 8, 3, -3, 15); pano('#FFFFFF', 2.6, 14, 1.4, 0, 14, -3); pano('#4D66FF', 1.4, 12, 8, 0, -13, 2);
    const g = new PMREMGenerator(rendu); scene.environment = g.fromScene(st, .035).texture; g.dispose(); }
  scene.environmentIntensity = 1; scene.add(new HemisphereLight('#FFFFFF', '#A9B7FF', .62));
  const soleil = new DirectionalLight('#FFF8EC', 2.1); soleil.position.set(-5, 8, 9); soleil.castShadow = true; soleil.shadow.mapSize.set(1024, 1024); soleil.shadow.radius = 6; soleil.shadow.normalBias = .03; soleil.shadow.intensity = .62; Object.assign(soleil.shadow.camera, { left: -6, right: 6, top: 6.5, bottom: -6.5, near: 1, far: 24 }); scene.add(soleil);

  // ---------- Matières : la couleur est dans les sommets, la rugosité dans un attribut ----------
  const uni = new MeshStandardMaterial({ vertexColors: true, roughness: 1 }); uni.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rv; varying vec2 vRV;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRV = rv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRV;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(mix(vRV.x, vRV.x * .72, vRV.y), .13, 1.);');
  };
  const papiers = new Map(), pieces = {};
  brut.updateMatrixWorld(true); brut.traverse(o => { if (!o.isMesh) return; let n = o; while (n.parent && n.parent !== brut) n = n.parent; const nom = (n.name || o.name).replace(/[._]?00\d$/, ''), g = o.geometry; let mat = uni;
    if (o.material.map) { const t = o.material.map; t.anisotropy = 8; if (!papiers.has(t.uuid)) papiers.set(t.uuid, new MeshStandardMaterial({ map: t, roughness: .6, side: DoubleSide })); mat = papiers.get(t.uuid); } else if (!g.attributes.rv) { if (!g.attributes.uv) throw new Error('uv ' + nom); g.setAttribute('rv', g.attributes.uv); g.deleteAttribute('uv'); }
    (pieces[nom] ??= []).push({ g, mat, m: o.matrixWorld.clone() }); });

  // ---------- Le grand bouton du logo ----------
  const grand = new Group(); monde.add(grand); const partie = nom => { const G = new Group(); for (const { g, mat, m } of pieces[nom]) { const x = new Mesh(g, mat); x.applyMatrix4(m); x.castShadow = x.receiveShadow = true; G.add(x); } grand.add(G); return G; };
  partie('anneau'); partie('cuvette'); partie('liseret'); const triangle = partie('triangle');

  // ---------- Les objets, regroupés par modèle ----------
  let L = [], lots = [], pistes = [], F = '', W = 0, H = 0, D = 13, px = 1, cx = 0, cy = 0, base = new Quaternion();
  const coches = [], tmp = new Object3D(), mm = new Matrix4(), v = new Vector3(), v2 = new Vector3(), q = new Quaternion(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
  function peupler() {
    [...lots.flatMap(l => l.im), ...coches, ...pistes].forEach(m => { monde.remove(m); m.dispose?.(); }); lots = []; coches.length = pistes.length = 0; L = [];
    ANNEAUX[F].forEach(([r, e, noms], ri) => { noms.forEach((nom, k) => L.push({ nom, ri, r, e, a: 2 * Math.PI * k / noms.length + ri * .7, p: new Vector3(), v: new Vector3(), o: new Vector3(), q: new Quaternion().setFromEuler(new Euler(entre(-.5, .5), entre(-.6, .6), entre(-.7, .7))), w: new Vector3(entre(-1, 1), entre(-1, 1), entre(-1, 1)), ph: entre(0, 6.28), libre: 0, range: false, mou: 0, c: 0, cv: 0, t0: 0 }));
      const t = new Mesh(new TorusGeometry(r, .011, 8, 220), new MeshBasicMaterial({ color: '#AFC0FF', transparent: true, opacity: 0 })); pistes.push(t); monde.add(t); });
    const par = {}; L.forEach(o => (par[o.nom] ??= []).push(o));
    for (const nom in par) lots.push({ items: par[nom], im: pieces[nom].map(({ g, mat, m }) => { const i = new InstancedMesh(g, mat, par[nom].length); i.userData.m = m; i.instanceMatrix.setUsage(DynamicDrawUsage); i.castShadow = i.receiveShadow = true; i.frustumCulled = false; monde.add(i); return i; }) });
    for (const { g, mat, m } of pieces.coche) { const i = new InstancedMesh(g, mat, L.length); i.userData.m = m; i.frustumCulled = false; i.instanceMatrix.setUsage(DynamicDrawUsage); coches.push(i); monde.add(i); }
    // Le coin où se pose la coche jaune
    const boite = {}; L.forEach(o => { boite[o.nom] ??= (() => { let x = 0, y = 0, z = 0; for (const { g, m } of pieces[o.nom]) { g.computeBoundingBox(); const b = g.boundingBox.clone().applyMatrix4(m); x = Math.max(x, b.max.x); y = Math.max(y, b.max.y); z = Math.max(z, b.max.z); } return new Vector3(x - .05, y - .05, z + .03); })(); o.coin = boite[o.nom]; o.ray = Math.max(boite[o.nom].x, boite[o.nom].y) * o.e; });
  }

  // ---------- Cadrage : le bouton occupe la place laissée libre par le titre ----------
  // Définition : au plus 3 millions de pixels calculés par image, quel que soit l'écran. `cran` la baisse encore si l'appareil peine.
  const PIXELS = 3e6, CRANS = [1, .8, .64]; let cran = 0, bord = -1e9, bas = 0, haut3 = 0;
  const definir = () => { rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 3, Math.max(1, Math.sqrt(PIXELS / (W * H)))) * CRANS[cran]); rendu.setSize(W, H, false); };
  rendu.shadowMap.autoUpdate = false; rendu.shadowMap.needsUpdate = true;
  function cadrer() {
    const b = hero.getBoundingClientRect(), t = texte.getBoundingClientRect(); W = toile.clientWidth; H = toile.clientHeight; if (!W || !H) return; const f = W / H < .8 ? 'tel' : 'bureau', change = f !== F; F = f;
    const haut = t.bottom - b.top, droite = t.right - b.left, vue = Math.min(H, hero.clientHeight); let diam;
    if (f === 'tel') { const libre = vue - haut - 34; diam = Math.min(W * .45, libre * .47); cx = W * .5; cy = haut + 22 + libre * .5; D = 13; }
    else { const libre = W - droite; diam = Math.min(libre * .5, vue * .45); cx = droite + libre * .52; cy = vue * .53; D = 14; }
    px = diam / 2.47; cam.fov = 2 * Math.atan(H / px / 2 / D) * 180 / Math.PI; cam.aspect = W / H; cam.position.set(0, 0, D); cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H); cam.updateProjectionMatrix();
    definir(); if (change) peupler();
    // Le titre, en unités de la scène : sur ordinateur, les objets s'en écartent.
    bord = f === 'tel' ? -1e9 : (droite + 18 - cx) / px; haut3 = (cy - (t.top - b.top) + 18) / px; bas = (cy - haut - 18) / px;
    // Inclinaison des anneaux : couchés sur téléphone, dressés sur ordinateur. Ils ne passent jamais sous le titre.
    const R = ANNEAUX[f].at(-1)[0] + .35; if (f === 'tel') { const dispo = (vue - haut) / 2 / px, i = Math.asin(borne(dispo / R * .86, .2, .62)); base.setFromEuler(new Euler(i, 0, -.13, 'ZXY')); } else { const dispo = (cx - droite) / px, i = Math.acos(borne(dispo / R * .88, .25, .66)); base.setFromEuler(new Euler(0, i, -.24, 'ZXY')); }
    pistes.forEach(p => { p.quaternion.copy(base); if (f === 'tel') p.quaternion.multiply(q.setFromAxisAngle(X, Math.PI / 2)); });
    bouton.style.cssText = `left:${cx - diam / 2}px;top:${cy - diam / 2}px;width:${diam}px;height:${diam}px`;
    if (change) disperser({ x0: t.left - b.left - 40, x1: droite + 40, y0: t.top - b.top - 44, y1: haut + (f === 'tel' ? 14 : 44) }, vue);
  }
  // Départ : un joyeux bazar, partout sauf sur le titre.
  function disperser(z, vue) {
    const pris = []; L.forEach(o => { let P, ok = false; for (let e = 0; e < 500 && !ok; e++) { const x = entre(-20, W + 20), y = entre(F === 'tel' ? z.y1 : 60, vue + 10), r = o.ray * px * .8, d = Math.hypot(x - cx, y - cy); if (x > z.x0 - r && x < z.x1 + r && y < z.y1 + r && y > (F === 'tel' ? 0 : z.y0 - r) || d < px * 1.32 + r) continue; if (pris.some(a => Math.hypot(a[0] - x, a[1] - y) < (a[2] + r) * (e < 300 ? .72 : .5))) continue; P = [x, y, r]; ok = true; }
      if (!ok) { const a = entre(0, 6.28); P = [cx + Math.cos(a) * W, cy + Math.sin(a) * H * .8, 1]; } else pris.push(P); const pr = entre(-1.6, 1.6), k = (D - pr) / D; o.o.set((P[0] - cx) / px * k, -(P[1] - cy) / px * k, pr); o.p.copy(o.o); });
  }

  // ---------- Le mouvement ----------
  let temps = 0, range = 0, appui = 0, appuiV = 0, defile = 0, dessin = 0;
  const orbite = (o, t, s) => { const a = o.a + t * (.115 - o.ri * .022) * (o.ri % 2 ? -1 : 1); F === 'tel' ? s.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r) : s.set(0, 0, 0).set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0); return s.applyQuaternion(base); };
  function ranger() { range = temps; appuiV = -9; L.forEach(o => { const a = (Math.atan2(o.p.y, o.p.x) + Math.PI) / (2 * Math.PI); o.t0 = temps + .12 + a * .75 + o.ri * .16; v.copy(o.p).setZ(0).normalize(); o.v.addScaledVector(v, 2.6); }); }
  function melanger() { if (!range) return; appuiV = -11; navigator.vibrate?.(12); L.forEach(o => { v.copy(o.p); v.z *= .4; v.normalize(); o.v.addScaledVector(v, entre(6, 11)).add(v2.set(-v.y, v.x, 0).multiplyScalar(entre(2, 5))); o.w.set(entre(-7, 7), entre(-7, 7), entre(-7, 7)); o.libre = temps + entre(.35, 1.05); }); }
  function pas(dt) {
    temps += dt; if (!range && temps > 1.5) ranger();
    appuiV += (-appui * 210 - appuiV * 15) * dt; appui += appuiV * dt; triangle.position.z = borne(appui, -.5, .16) * .62;
    for (const o of L) {
      const place = range && temps > o.t0;
      if (!place) { const s = range ? 0 : borne(temps / 1.5) ** 2 * 1.5; v.copy(o.o); v.x += Math.sin(temps * .9 + o.ph) * .09; v.y += Math.cos(temps * .8 + o.ph * 2) * .11; v2.set(-o.o.y, o.o.x, 0).multiplyScalar(-s * .16); v2.clampLength(0, F === 'tel' ? .4 : .32); v.add(v2); o.v.addScaledVector(v.sub(o.p), 26 * dt).multiplyScalar(Math.exp(-5 * dt)); }
      else {
        orbite(o, temps, v); if (o.p.x < bord - .4) v.y = o.p.y > (haut3 + bas) / 2 ? Math.max(v.y, haut3 + o.ray) : Math.min(v.y, bas - o.ray); // à gauche du titre : on passe au-dessus ou en dessous
        const libre = temps < o.libre, k = libre ? 1.5 : 30, c = libre ? 1.7 : 7.4; v.sub(o.p); const loin = v.length(); o.v.addScaledVector(v, k * dt).multiplyScalar(Math.exp(-c * dt)); if (loin > 1.2) o.v.clampLength(0, 16);
        o.range = !libre && loin < .16;
        // On contourne le bouton au lieu de le traverser
        const d = Math.hypot(o.p.x, o.p.y); if (d < 1.5 && Math.abs(o.p.z) < .8 && loin > .5) o.v.z += 26 * dt * (o.p.z >= 0 ? 1 : -1);
      }
      if (o.p.x - o.ray < bord && o.p.y - o.ray < haut3 && o.p.y + o.ray > bas) o.v.x += Math.min(1.2, bord - o.p.x + o.ray) * 240 * dt;
      o.p.addScaledVector(o.v, dt);
      const tourne = o.w.length(); if (tourne > .01) { o.q.premultiply(q.setFromAxisAngle(v.copy(o.w).divideScalar(tourne), tourne * dt)); o.w.multiplyScalar(Math.exp(-(place ? 2.6 : .25) * dt)); }
      if (place) { const s = Math.sin(temps * .7 + o.ph); tmp.rotation.set(.10 + s * .05, borne(o.p.x * .07, -.4, .4) + s * .10, borne(-o.v.x * .05, -.5, .5) + Math.cos(temps * .6 + o.ph) * .05); o.q.slerp(tmp.quaternion, 1 - Math.exp(-(temps < o.libre ? .4 : 5.5) * dt)); }
      const but = o.range ? 1 : 0; o.cv += ((but - o.c) * 260 - o.cv * 17) * dt; o.c = Math.max(0, o.c + o.cv * dt);
    }
  }
  function placer() {
    for (const l of lots) l.items.forEach((o, i) => { tmp.position.copy(o.p); tmp.quaternion.copy(o.q); tmp.scale.setScalar(o.e * o.taille); tmp.updateMatrix(); for (const im of l.im) { im.setMatrixAt(i, mm.multiplyMatrices(tmp.matrix, im.userData.m)); im.instanceMatrix.needsUpdate = true; } });
    L.forEach((o, i) => { tmp.position.copy(o.coin).multiplyScalar(o.e).applyQuaternion(o.q).add(o.p); tmp.quaternion.copy(o.q); tmp.scale.setScalar(Math.max(1e-4, o.c * .5 * o.taille)); tmp.updateMatrix(); for (const c of coches) { c.setMatrixAt(i, mm.multiplyMatrices(tmp.matrix, c.userData.m)); c.instanceMatrix.needsUpdate = true; } });
    pistes.forEach((p, i) => { const x = range ? borne((temps - range - .1 - i * .13) / .9) : 0, e = 1 - (1 - x) ** 4; p.scale.setScalar(Math.max(.001, e)); p.material.opacity = e * .5; });
    monde.rotation.set(defile * (F === 'tel' ? .55 : .25), defile * (F === 'tel' ? .1 : -.4), 0); monde.scale.setScalar(1 + defile * .22);
    if (souris) { monde.rotation.y += (vise.x) * .07; monde.rotation.x += -vise.y * .05; } grand.rotation.set(Math.sin(temps * .6) * .035, Math.sin(temps * .47) * .05 - (F === 'tel' ? 0 : .10), 0);
  }

  // ---------- Le doigt et la souris bousculent les objets ----------
  const ray = new Raycaster(), pt = new Vector2(), inv = new Matrix4(), souris = matchMedia('(hover: hover) and (pointer: fine)').matches, vise = new Vector2(), but = new Vector2(); let av = null;
  function bousculer(e, fort) {
    const b = toile.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; but.set(x / W * 2 - 1, y / H * 2 - 1); if (!range || temps - range < 1.4) return; pt.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(pt, cam); inv.copy(monde.matrixWorld).invert(); ray.ray.applyMatrix4(inv);
    const n = performance.now(), vx = av && n - av[2] < 90 ? (x - av[0]) / px : 0, vy = av && n - av[2] < 90 ? -(y - av[1]) / px : 0; av = [x, y, n]; const vite = Math.hypot(vx, vy); if (!fort && vite < .012) return; const rayon = fort ? 1.5 : .95;
    for (const o of L) { ray.ray.closestPointToPoint(o.p, v); v2.copy(o.p).sub(v); const d = v2.length(); if (d > rayon) continue; const f = 1 - d / rayon; v2.normalize(); o.v.addScaledVector(v2, f * (fort ? 9 : borne(vite * 26, .6, 5))); o.v.x += vx * f * 7; o.v.y += vy * f * 7; if (fort || vite > .05) { o.w.set(entre(-5, 5), entre(-5, 5), entre(-5, 5)).multiplyScalar(f); o.libre = temps + .35 + f * .45; } }
  }
  hero.addEventListener('pointermove', e => bousculer(e, false), { passive: true }); hero.addEventListener('pointerdown', e => { if (!e.target.closest('a,button')) { av = null; bousculer(e, true); } }, { passive: true }); bouton.addEventListener('click', melanger);

  // ---------- Boucle : seulement si l'ouverture est visible. Si l'appareil peine, la définition baisse ; si ça ne suffit pas, l'image fixe revient. ----------
  let actif = false, fini = false, id = 0, avant = 0, vues = 0, somme = 0;
  const renoncer = () => { fini = true; actif = false; toile.classList.remove('vu'); hero.classList.remove('pret3d'); };
  function image(t) {
    id = actif ? requestAnimationFrame(image) : 0; const brute = (t - avant) / 1000, d = Math.min(.05, brute > 0 ? brute : .016); avant = t; const n = Math.max(1, Math.round(d * 60)); for (let i = 0; i < n; i++) pas(d / n);
    vise.lerp(but, 1 - Math.exp(-4 * d)); L.forEach(o => { o.taille += (1 - o.taille) * (1 - Math.exp(-9 * d)); }); placer();
    // Les ombres sont refaites une image sur deux : invisible à l'œil, et la moitié du travail en moins.
    if (dessin & 1) rendu.shadowMap.needsUpdate = true; rendu.render(scene, cam);
    // Moyenne par paquets de 30 images ; un blocage isolé (chargement, onglet) ne compte pas.
    if (brute < .15 && ++vues > 20) { somme += brute; if (vues === 50) { const m = somme / 30; vues = 0; somme = 0; if (m > .0205 && cran < CRANS.length - 1) { cran++; definir(); } else if (m > .05) renoncer(); } }
    if (++dessin === 2) pret();
  }
  cadrer(); L.forEach(o => o.taille = 1); await rendu.compileAsync(scene, cam);
  if (fige !== undefined) { for (let t = 0; t < fige; t += 1 / 60) pas(1 / 60); placer(); rendu.render(scene, cam); pret(); return { defiler() {} }; }
  const o = new IntersectionObserver(([e]) => { const a = !fini && e.intersectionRatio > .1 && !document.hidden; if (a === actif) return; actif = a; if (a && !id) { avant = performance.now(); vues = somme = 0; id = requestAnimationFrame(image); } }, { threshold: [0, .1] }); o.observe(hero);
  document.addEventListener('visibilitychange', () => { if (document.hidden) actif = false; else { o.unobserve(hero); o.observe(hero); } });
  let l = innerWidth, h = innerHeight; addEventListener('resize', () => { if (innerWidth === l && Math.abs(innerHeight - h) < 140) return; l = innerWidth; h = innerHeight; cadrer(); L.forEach(o => o.taille ??= 1); });
  toile.addEventListener('webglcontextlost', e => { e.preventDefault(); renoncer(); });
  return { defiler: x => { defile = x; } };
}
