// El osciloscopio del radar: una línea verde con un pico enorme que se acerca, y el teléfono de campaña al lado.
const mi = t => Math.max(20, 137 - 117 * t);
export default { n: 'A round green radar screen with one huge spike moving closer, next to a field telephone', de: '7:02 a.m.', a: '7:39 a.m.', d: 'from the island', v: t => `${Math.round(mi(t))} miles`, cam: { yaw: -.3, alto: .36, dist: 12.2, y: 1.7 },
  crea(k) {
    const { T, std, caja, cil, esf, toro, grupo } = k, ol = std('#5C6447', .75, .1), ne = std('#1B1E1A', .5, .1), me = std('#A9AEB1', .35, .6);
    caja(4.3, 3.7, 2.2, ol, -.95, 1.95, -.4, .12); for (const x of [-2.85, .95]) for (const y of [.35, 3.55]) { const c = cil(.07, .07, .06, me, x, y, .72); c.rotation.x = Math.PI / 2; }
    const D = grupo(-.95, 2.2, .72); D.add(toro(1.28, .1, ne, 0, 0, .04)); const f = cil(1.26, 1.26, .08, std('#0C1A12', .25, .1), 0, 0, 0, D); f.rotation.x = Math.PI / 2;
    const ve = new T.MeshStandardMaterial({ color: '#6CFF9C', emissive: '#35FF7C', emissiveIntensity: 1.1, roughness: .4 }), re = std('#2C5A3C', .6, 0);
    for (let i = -4; i <= 4; i++) caja(.012, 2 * Math.sqrt(1.2 * 1.2 - i * i * .0676) , .01, re, i * .26, 0, .05, 0, D);
    caja(2.3, .035, .02, ve, 0, -.42, .07, .005, D); caja(.09, 1.15, .02, ve, -.98, .02, .07, .005, D);
    const s = new T.Shape(); s.moveTo(-.17, 0); s.quadraticCurveTo(-.04, .1, 0, 1.22); s.quadraticCurveTo(.04, .1, .17, 0); const p = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .02, bevelEnabled: false }), ve); p.position.set(0, -.42, .065); D.add(p);
    [-2.3, -1.4, -.5, .4].forEach((x, i) => { const c = cil(.17, .2, .22, ne, x, .55, .8); c.rotation.x = Math.PI / 2; caja(.03, .14, .02, std('#EDEBE2', .6, 0), x, .59, .92, .005).rotation.z = i * .7 - 1; });
    const F = grupo(2.75, 0, .5); F.rotation.y = -.35; caja(1.5, .95, 1.1, std('#7A6A45', .85, 0), 0, .48, 0, .08, F); caja(1.56, .1, 1.16, std('#5B4E32', .85, 0), 0, .95, 0, .04, F); const mv = cil(.05, .05, .4, me, .92, .55, 0, F); mv.rotation.z = Math.PI / 2; caja(.06, .4, .06, me, 1.1, .4, 0, .02, F); esf(.09, ne, 1.1, .2, .06, F);
    const H = new T.Group(); H.position.set(0, 1.16, .1); H.rotation.y = .3; F.add(H); caja(1.25, .17, .2, ne, 0, .1, 0, .07, H); for (const x of [-.56, .56]) cil(.21, .24, .22, ne, x, -.02, 0, H);
    return (t, s = 0) => { const v = mi(t); p.position.x = -.98 + v / 150 * 2.1; p.scale.y = 1; ve.emissiveIntensity = 1.1; };
  } };
