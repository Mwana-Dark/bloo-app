import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), R = .52;

// Rail en gouttière, ouvert vers le visiteur.
export function gouttiere(courbe, n, u0 = 0, u1 = 1) {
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
