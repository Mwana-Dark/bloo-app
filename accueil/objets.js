// Petits objets 3D de la page : le bocal, les trois machines des prix, le bouton d'arrêt.
// Un seul moteur 3D dessine tout hors écran, puis recopie l'image dans la toile de chaque objet visible.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gouttiere } from './rail.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pas = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const OR = 0xe39a1c, PERLE = 0xf4f6ff;

export function objets({ calme, surRail }) {
  const rendu = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  rendu.setPixelRatio(1); rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFShadowMap; rendu.toneMapping = THREE.NoToneMapping; rendu.setScissorTest(true); rendu.setClearColor(0, 0);
  const reflet = new THREE.PMREMGenerator(rendu).fromScene(new RoomEnvironment(), .04).texture;
  const finesse = Math.min(devicePixelRatio, 2), vues = []; let LM = 0, HM = 0, tourne = false, avant = 0;
  const souris = { x: 0, y: 0 }; if (!calme) addEventListener('pointermove', e => { souris.x = e.clientX / innerWidth - .5; souris.y = e.clientY / innerHeight - .5; }, { passive: true });
  const matiere = (color, roughness = .25, envMapIntensity = .5, plus) => new THREE.MeshStandardMaterial({ color, roughness, envMapIntensity, envMap: reflet, ...plus });
  const gBille = new THREE.SphereGeometry(1, 40, 28);

  function scene(fov, portee) {
    const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, .5, 80), so = new THREE.DirectionalLight(0xffffff, 1.9);
    so.position.set(-5, 9, 8); so.castShadow = true; so.shadow.mapSize.setScalar(1024); so.shadow.radius = 4; so.shadow.bias = -.0006; so.shadow.normalBias = .03;
    Object.assign(so.shadow.camera, { left: -portee, right: portee, top: portee, bottom: -portee, near: 1, far: 40 });
    s.add(new THREE.HemisphereLight(0xffffff, 0xa9b9ee, 1.65), so, so.target); return { s, cam, so };
  }
  const pose = (g, m, p, ombre = true) => { const o = new THREE.Mesh(g, m); o.castShadow = ombre; o.receiveShadow = true; p.add(o); return o; };

  // Ombre douce de contact au sol.
  function halo(par, r, force) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 8, 64, 64, 64); d.addColorStop(0, 'rgba(30,44,120,1)'); d.addColorStop(.55, 'rgba(30,44,120,.42)'); d.addColorStop(1, 'rgba(30,44,120,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: force, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(.12, -.01, 0); par.add(o);
  }

  // f : { s, cam, maj(dt, vue) -> true s'il faut redessiner }
  function ajouter(toile, f) {
    const v = { toile, g: toile.getContext('2d'), ...f, visible: false, sale: true, l: 0, h: 0, sx: 0, sy: 0 };
    const mesure = () => { const l = Math.round(toile.clientWidth * finesse), h = Math.round(toile.clientHeight * finesse); if (!l || (l === v.l && h === v.h)) return; v.l = toile.width = l; v.h = toile.height = h; v.cam.aspect = l / h; f.cadre?.(l / h); v.cam.updateProjectionMatrix(); v.sale = true; reveiller(); };
    new ResizeObserver(mesure).observe(toile); mesure();
    new IntersectionObserver(l => { v.visible = l[l.length - 1].isIntersecting; if (v.visible) { v.sale = true; reveiller(); } }, { rootMargin: '80px' }).observe(toile);
    vues.push(v); return v;
  }
  function dessiner(v) {
    if (v.l > LM || v.h > HM) { LM = Math.max(LM, v.l); HM = Math.max(HM, v.h); rendu.setSize(LM, HM, false); }
    rendu.setViewport(0, 0, v.l, v.h); rendu.setScissor(0, 0, v.l, v.h); rendu.clear(); rendu.render(v.s, v.cam);
    v.g.clearRect(0, 0, v.l, v.h); v.g.drawImage(rendu.domElement, 0, HM - v.h, v.l, v.h, 0, 0, v.l, v.h);
  }
  function image(t) {
    const dt = Math.min(.05, (t - avant) / 1000 || .016); avant = t; let vivant = false;
    for (const v of vues) if (v.visible && v.l) {
      const k = 1 - Math.exp(-dt * 4), ex = souris.x - v.sx, ey = souris.y - v.sy; v.sx += ex * k; v.sy += ey * k;
      const bouge = v.maj(dt, v) || Math.abs(ex) + Math.abs(ey) > .003 || v.sale; if (bouge) { dessiner(v); v.sale = false; } vivant = true;
    }
    if (vivant) requestAnimationFrame(image); else tourne = false;
  }
  function reveiller() { if (!tourne) { tourne = true; requestAnimationFrame(t => { avant = t; image(t); }); } }

  /* ---------- Le bocal ---------- */
  function bocal(toile) {
    const { s, cam } = scene(24, 4), P = 1.5, H = 3.5, r = .47, g = new THREE.Group(); s.add(g);
    const prof = [[0, 0], [P - .5, 0], [P - .26, .04], [P - .08, .2], [P, .5], [P, H - .5], [P - .03, H - .28], [P - .1, H - .12], [P - .1, H]].map(([x, y]) => new THREE.Vector2(x, y));
    const verre = cote => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: cote,
      vertexShader: 'varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
      fragmentShader: `varying vec3 n, v; void main(){ vec3 m = normalize(n); float f = pow(1. - abs(dot(m, normalize(v))), 2.4);
        float trait = smoothstep(.16, 0., abs(m.x + .68)) * .7 + smoothstep(.09, 0., abs(m.x - .8)) * .4;
        vec3 c = mix(vec3(.3, .41, .8), vec3(1.), clamp(trait, 0., 1.)); gl_FragColor = vec4(c, clamp(.06 + .66 * f + trait * .85, 0., .94));\n#include <colorspace_fragment>\n}` });
    const gV = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(70), 72);
    const dos = pose(gV, verre(THREE.BackSide), g, false), face = pose(gV, verre(THREE.FrontSide), g, false); dos.renderOrder = 1; face.renderOrder = 3; dos.receiveShadow = face.receiveShadow = false;
    const levre = pose(new THREE.TorusGeometry(P - .04, .1, 18, 80), matiere(0xffffff, .12, .7, { transparent: true, opacity: .82 }), g); levre.rotation.x = Math.PI / 2; levre.position.y = H; levre.renderOrder = 4; levre.castShadow = false;
    halo(s, 2.25, .4);
    const sol = pose(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: 0x24357f, opacity: .17 }), s, false); sol.rotation.x = -Math.PI / 2; sol.position.y = -.02;
    const mOr = matiere(OR, .16, .75), billes = []; let repos = 99, secousse = 0;
    function physique() {
      for (const b of billes) for (const k of ['x', 'y', 'z']) { const q = (b.p[k] - b.a[k]) * .985; b.a[k] = b.p[k]; b.p[k] += q - (k === 'y' ? .0062 : 0); }
      for (let t = 0; t < 7; t++) {
        for (let i = 0; i < billes.length; i++) for (let j = i + 1; j < billes.length; j++) { const a = billes[i].p, b = billes[j].p, d = V(0, 0).subVectors(b, a), l = d.length() || .01, e = 2 * r - l; if (e > 0) { d.multiplyScalar(e / 2 / l); a.sub(d); b.add(d); } }
        for (const b of billes) { const p = b.p, bord = P - r - .07, h = Math.hypot(p.x, p.z); if (p.y < r + .06) { p.y = r + .06; b.a.x += (p.x - b.a.x) * .05; b.a.z += (p.z - b.a.z) * .05; } if (h > bord && p.y < H + .4) { p.x *= bord / h; p.z *= bord / h; } }
      }
    }
    const v = ajouter(toile, {
      s, cam, cadre(a) { const d = Math.max(12.2, 9.6 / a); cam.position.set(0, 3.5, d); cam.lookAt(0, 1.78, 0); cam.userData = { d }; },
      maj(dt, v) {
        g.rotation.z = -v.sx * .07; cam.position.set(v.sx * 1.8, 3.5 - v.sy * 1.2, cam.userData.d); cam.lookAt(0, 1.78, 0);
        if (repos > 50) return false; physique(); let m = 0; for (const b of billes) { b.o.position.copy(b.p); m += b.p.distanceToSquared(b.a); } repos = m < 2e-5 * Math.max(1, billes.length) ? repos + 1 : 0; return true;
      }
    });
    return {
      nombre(n) {
        while (billes.length > n) g.remove(billes.pop().o);
        while (billes.length < n) { const k = billes.length, o = pose(gBille, mOr, g); o.scale.setScalar(r); o.renderOrder = 2; const p = V(Math.sin(k * 2.4) * .5, H + .9 + (k % 3) * 1.1, Math.cos(k * 2.4) * .5); billes.push({ o, p, a: p.clone().add(V(Math.sin(k) * .008, .03, 0)) }); }
        repos = 0; if (calme) for (let i = 0; i < 500; i++) physique(); v.sale = true; reveiller();
      }
    };
  }

  /* ---------- Les machines des prix ---------- */
  // Un train de billes passe dans les anneaux : à chaque anneau, une bille de plus devient dorée.
  const MACHINES = {
    une: { pts: [[-13, 2.5], [-4.6, 1.7], [-1.6, .2], [1.6, -.5], [4.8, -1], [13, -2.4]], anneaux: [.49], train: 1, haut: 6.2, y: .1, dt: 4.2 },
    trois: { pts: [[-13, 3.5], [-3, 2.7], [2.6, 2.15], [4.5, 1], [2.4, -.1], [-2.4, -.35], [-4.4, -1.5], [-2.2, -2.7], [3, -3], [13, -4]], anneaux: [.32, .53, .73], train: 3, haut: 9.2, y: -.1, dt: 7.4 },
    systeme: { boucle: 1, anneaux: [.27], train: 5, haut: 6.8, y: .55, dt: 5.4 }
  };
  function machine(toile, nom, sombre) {
    const M = MACHINES[nom], { s, cam } = scene(26, 9), g = new THREE.Group(); s.add(g); let pts;
    if (M.boucle) {
      pts = [V(-13, 1.9), V(-5.6, .5), V(-2.6, -1), V(-.6, -1.35)];
      for (let a = 1; a < 8; a++) { const w = a / 8 * Math.PI * 2; pts.push(V(.3 + Math.sin(w) * 1.62 + (a / 8 - .5) * 1.3, .3 - Math.cos(w) * 1.62, 1.5 * Math.sin(a / 8 * Math.PI) * (a > 4 ? 1 : .55) + (a > 4 ? .25 : 0))); }
      pts.push(V(2, -1.45), V(5, -1.2), V(13, -2.6));
    } else pts = M.pts.map(([x, y]) => V(x, y));
    const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); c.arcLengthDivisions = 600;
    const mRail = matiere(sombre ? 0x4a5fc0 : 0xb4c4ef, .22, sombre ? .5 : .55, { side: THREE.DoubleSide }); pose(gouttiere(c, 260), mRail, g);
    const mur = pose(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ color: sombre ? 0x060d38 : 0x3b52a8, opacity: sombre ? .5 : .2 }), g, false); mur.position.z = -.9;
    const anneaux = M.anneaux.map(u => { const o = pose(new THREE.TorusGeometry(.88, .16, 20, 52), matiere(OR, .16, .75), g); o.position.copy(c.getPointAt(u)); o.quaternion.setFromUnitVectors(V(0, 0, 1), c.getTangentAt(u)); return { o, u }; });
    const L = c.getLength(), ecart = (nom === 'systeme' ? 2.7 : 1.02) / L, billes = [...Array(M.train)].map((_, i) => { const o = pose(gBille, matiere(PERLE, .16, .75), g); o.scale.setScalar(.44); return { o, i }; });
    const blanc = new THREE.Color(PERLE), or = new THREE.Color(OR); let t = 0, etape = -1;
    const course = 1 + ecart * (M.train - 1);
    const v = ajouter(toile, {
      s, cam, cadre(a) { const h = Math.max(M.haut, 11.4 / a), d = h / 2 / Math.tan(13 * Math.PI / 180); cam.userData = { d }; },
      maj(dt, v) {
        if (!calme) t = (t + dt / M.dt) % 1; else t = .62; const tete = t * course; let n = 0;
        for (const { o, i } of billes) {
          const u = tete - i * ecart; o.visible = u > 0 && u < 1; if (!o.visible) continue; o.position.copy(c.getPointAt(u)); o.position.z += .03;
          const porte = M.anneaux[nom === 'trois' ? M.train - 1 - i : 0]; o.material.color.copy(blanc).lerp(or, pas(porte - .006, porte + .014, u));
        }
        for (const q of anneaux) { let e = 0; for (const { o, i } of billes) e = Math.max(e, 1 - Math.abs(tete - i * ecart - q.u) / .03); q.o.scale.setScalar(1 + clamp(e) * .13); if (tete > q.u) n++; }
        if (n !== etape) { etape = n; surRail?.(nom, n); }
        const { d } = cam.userData; g.rotation.y = -.2 + v.sx * .3; g.rotation.x = .1 + v.sy * .16; cam.position.set(0, M.y, d); cam.lookAt(0, M.y, 0); return !calme;
      }
    });
    return v;
  }

  /* ---------- Le bouton d'arrêt ---------- */
  function bouton(toile) {
    const { s, cam } = scene(24, 4), g = new THREE.Group(); s.add(g);
    const tour = (p, m, y = 0, par = g) => { const o = pose(new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(80), 96), m, par); o.position.y = y; return o; };
    tour([[0, 0], [2.2, 0], [2.36, .05], [2.42, .2], [2.42, .5], [2.36, .66], [2.2, .74], [1.75, .78], [1.6, .72], [1.56, .5]], matiere(0x3550b8, .3, .5)); halo(s, 2.95, .55);
    const mAnneau = matiere(0xf6f8ff, .2, .6), a = pose(new THREE.TorusGeometry(1.64, .1, 18, 90), mAnneau, g); a.rotation.x = Math.PI / 2; a.position.y = .76;
    const mDome = matiere(OR, .2, .7), dome = new THREE.Group(); g.add(dome); tour([[1.43, -.6], [1.43, .1], [1.4, .38], [1.25, .66], [.95, .87], [.5, .99], [0, 1.02]], mDome, 0, dome);
    const sol = pose(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: 0x24357f, opacity: .18 }), s, false); sol.rotation.x = -Math.PI / 2;
    const or = new THREE.Color(OR), gris = new THREE.Color(0xa9b8e6); let y = .78, vy = 0, but = .78, force = 0, teint = 0, vers = 0;
    const v = ajouter(toile, {
      s, cam, cadre(r) { cam.userData = { d: Math.max(12.4, 11.6 / r) }; },
      maj(dt, v) {
        const { d } = cam.userData, n = 3; for (let i = 0; i < n; i++) { const h = dt / n; vy += ((but - force - y) * 420 - vy * 24) * h; y += vy * h; }
        teint += (vers - teint) * (1 - Math.exp(-dt * 8)); mDome.color.copy(or).lerp(gris, teint); dome.position.y = y;
        cam.position.set(v.sx * 3.2, d * .62 - v.sy * 1.6, d * .8); cam.lookAt(0, .55, 0);
        return Math.abs(vy) > .002 || Math.abs(but - force - y) > .002 || Math.abs(vers - teint) > .004;
      }
    });
    return { appuie(oui) { force = oui ? .52 : 0; v.sale = true; reveiller(); }, etat(marche) { but = marche ? .78 : .42; vers = marche ? 0 : 1; if (calme) { y = but; teint = vers; } v.sale = true; reveiller(); } };
  }
  // Un premier dessin à vide, objet par objet, pendant que le visiteur lit le haut de page : plus d'à-coup à l'arrivée.
  async function chauffer() { for (const v of vues) { await rendu.compileAsync(v.s, v.cam).catch(() => {}); if (v.l) { v.maj(.016, v); dessiner(v); v.sale = true; } await new Promise(f => setTimeout(f, 60)); } }
  return { bocal, machine, bouton, chauffer };
}
