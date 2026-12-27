// Corte del muro de tierra: el lago sube de madrugada a tarde, la malla está tapada y el agua acaba pasando por encima.
const hora = t => { const m = Math.round((6.5 + t * 8.5) * 60 / 10) * 10, h = m / 60 | 0; return `${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
export default { n: 'An earth dam with a clogged fish screen across its spillway', de: '6:30 a.m.', a: 'Around 3 p.m.', d: 'and the screen is still clogged', v: hora, cam: { yaw: -.62, alto: .62, dist: 16.5, y: .9 },
  crea(k) {
    const { T, std, caja, cil, grupo, lp, sm } = k; let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const f = new T.Shape(); f.moveTo(-2.4, 0); f.lineTo(-.45, 2.1); f.lineTo(.45, 2.1); f.lineTo(2.6, 0); f.closePath();
    const muro = new T.Mesh(new T.ExtrudeGeometry(f, { depth: 3.6, bevelEnabled: false }), std('#7E6B4B', .95, 0)); muro.position.z = -2.6; muro.castShadow = muro.receiveShadow = true; k.pon ? grupo(0, 0, 0).add(muro) : 0;
    caja(9, .3, 5.6, std('#5F5A48', .95, 0), .1, -.15, 0, .05); caja(.9, .06, 3.6, std('#B59A6B', .9, 0), 0, 2.13, -.8, .02);
    const pi = std('#8C8A82', .9, 0); caja(3.4, 1.35, .3, pi, 0, .68, 1.15, .04); caja(3.4, 2.1, .3, pi, 0, 1.05, 2.6, .04); caja(3.4, 1.2, 1.2, pi, 0, .6, 1.88, .03);
    const m = std('#2E3033', .5, .6), g = grupo(-.9, 1.2, 1.88); for (let i = 0; i < 10; i++) cil(.028, .028, 1, m, 0, .5, -.54 + i * .12, g); for (const y of [.1, .5, .95]) caja(.05, .05, 1.2, m, 0, y, 0, .01, g);
    const h = ['#5E7A35', '#8A6A2C', '#6B4A26', '#4C6A3A'].map(c => std(c, .8, 0)); for (let i = 0; i < 46; i++) { const o = caja(.03, .05 + r() * .09, .1 + r() * .24, h[i % 4], -.06 - r() * .1, .06 + r() * .8, (r() - .5) * 1.1, .01, g); o.rotation.x = r() * 3; }
    const agua = new T.MeshStandardMaterial({ color: '#3E7FB5', roughness: .12, metalness: .1, transparent: true, opacity: .82 }), L = new T.Mesh(new T.BoxGeometry(3.4, 1, 5.4), agua); const G = grupo(0, 0, 0); G.add(L);
    const x = new T.Mesh(new T.BoxGeometry(1.1, .07, 3.4), agua), y = new T.Mesh(new T.BoxGeometry(.07, 3, 3.2), agua); x.position.set(0, 2.2, -.8); y.position.set(1.55, 1.12, -.8); y.rotation.z = .8; G.add(x, y);
    return t => { const a = lp(1.3, 2.2, Math.min(1, t / .62)), q = sm(.6, .72, t); L.scale.y = a; L.position.set(-2.75, a / 2, 0); x.visible = y.visible = q > .02; y.scale.y = Math.max(.02, q); };
  } };
